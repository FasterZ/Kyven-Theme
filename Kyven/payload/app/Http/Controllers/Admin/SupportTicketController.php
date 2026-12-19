<?php

namespace Pterodactyl\Http\Controllers\Admin;

use Illuminate\Contracts\View\View;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;
use Pterodactyl\Http\Controllers\Controller;
use Pterodactyl\Models\KyvenSupportTicket;
use Pterodactyl\Models\KyvenSupportTicketAttachment;
use Pterodactyl\Models\User;
use Pterodactyl\Services\Support\KyvenSupportTicketService;

class SupportTicketController extends Controller
{
    public function index(Request $request, KyvenSupportTicketService $tickets): View
    {
        $user = $request->user();
        $statusValue = $request->query('status', 'all');
        $categoryValue = $request->query('category', 'all');
        $priorityValue = $request->query('priority', 'all');
        $assignmentValue = $request->query('assigned', 'all');
        $searchValue = $request->query('q', '');
        $status = is_string($statusValue) ? $statusValue : 'all';
        $category = is_string($categoryValue) ? $categoryValue : 'all';
        $priority = is_string($priorityValue) ? $priorityValue : 'all';
        $assignment = is_string($assignmentValue) ? $assignmentValue : 'all';
        $search = is_string($searchValue) ? trim($searchValue) : '';

        $query = KyvenSupportTicket::query()->with([
            'requester',
            'assignee',
            'lastPublicReplyAuthor',
            'readStates' => static fn ($readQuery) => $readQuery->where('user_id', $user->id),
        ]);

        if ($status !== 'all' && array_key_exists($status, KyvenSupportTicket::STATUSES)) {
            $query->where('status', $status);
        }
        if ($category !== 'all' && array_key_exists($category, KyvenSupportTicket::CATEGORIES)) {
            $query->where('category', $category);
        }
        if ($priority !== 'all' && array_key_exists($priority, KyvenSupportTicket::PRIORITIES)) {
            $query->where('priority', $priority);
        }
        if ($assignment === 'mine') {
            $query->where('assigned_to', $user->id);
        } elseif ($assignment === 'unassigned') {
            $query->whereNull('assigned_to');
        } elseif ($assignment === 'assigned') {
            $query->whereNotNull('assigned_to');
        }
        if ($search !== '') {
            $digits = preg_replace('/\D+/', '', $search);
            $query->where(static function ($filter) use ($search, $digits): void {
                $filter->where('subject', 'like', '%' . $search . '%')
                    ->orWhereHas('requester', static function ($requester) use ($search): void {
                        $requester->where('username', 'like', '%' . $search . '%')
                            ->orWhere('email', 'like', '%' . $search . '%');
                    });
                if ($digits !== '') {
                    $filter->orWhere('id', (int) $digits);
                }
            });
        }

        $results = $query->orderByDesc('last_activity_at')->orderByDesc('id')->paginate(30)->withQueryString();
        $results->getCollection()->each(static function (KyvenSupportTicket $ticket) use ($tickets, $user): void {
            $ticket->setAttribute('has_unread', $tickets->isUnread($ticket, $user, true));
        });

        return view('admin.support.tickets.index', [
            'tickets' => $results,
            'statusFilter' => $status,
            'categoryFilter' => $category,
            'priorityFilter' => $priority,
            'assignmentFilter' => $assignment,
            'search' => $search,
            'statuses' => KyvenSupportTicket::STATUSES,
            'categories' => KyvenSupportTicket::CATEGORIES,
            'priorities' => KyvenSupportTicket::PRIORITIES,
            'unreadCount' => $tickets->unreadCount($user, true),
        ]);
    }

    public function show(Request $request, int $ticket, KyvenSupportTicketService $tickets): View
    {
        $record = KyvenSupportTicket::query()->findOrFail($ticket);
        $tickets->markRead($record, $request->user());
        $record->load([
            'requester',
            'assignee',
            'replies.author',
            'replies.attachments',
        ]);

        return view('admin.support.tickets.show', [
            'ticket' => $record,
            'admins' => User::query()->where('root_admin', true)->orderBy('username')->get(),
            'statuses' => KyvenSupportTicket::STATUSES,
            'categories' => KyvenSupportTicket::CATEGORIES,
            'priorities' => KyvenSupportTicket::PRIORITIES,
        ]);
    }

    public function update(Request $request, int $ticket): RedirectResponse
    {
        $record = KyvenSupportTicket::query()->findOrFail($ticket);
        $values = $request->validate([
            'status' => ['required', 'string', Rule::in(array_keys(KyvenSupportTicket::STATUSES))],
            'category' => ['required', 'string', Rule::in(array_keys(KyvenSupportTicket::CATEGORIES))],
            'priority' => ['required', 'string', Rule::in(array_keys(KyvenSupportTicket::PRIORITIES))],
            'assigned_to' => ['nullable', 'integer', 'exists:users,id'],
        ]);

        if (!empty($values['assigned_to']) && !User::query()->where('root_admin', true)->whereKey($values['assigned_to'])->exists()) {
            throw ValidationException::withMessages(['assigned_to' => 'Tickets can only be assigned to a panel root administrator.']);
        }

        $record->forceFill([
            'status' => $values['status'],
            'category' => $values['category'],
            'priority' => $values['priority'],
            'assigned_to' => $values['assigned_to'] ?: null,
            'last_activity_at' => now(),
        ])->save();

        return redirect()->route('admin.support.tickets.show', ['ticket' => $record->id])->with('status', 'Ticket updated.');
    }

    public function reply(Request $request, int $ticket, KyvenSupportTicketService $tickets): RedirectResponse
    {
        $record = KyvenSupportTicket::query()->findOrFail($ticket);
        $values = $request->validate([
            'body' => ['required', 'string', 'min:1', 'max:12000'],
            'attachments' => ['sometimes', 'array', 'max:5'],
            'attachments.*' => ['file', 'mimes:jpg,jpeg,png,gif,pdf,txt,zip', 'max:5120'],
        ]);

        $values['body'] = trim($values['body']);
        if ($values['body'] === '') {
            throw ValidationException::withMessages(['body' => 'Please enter a reply.']);
        }

        $tickets->reply($record, $request->user(), $values['body'], $this->uploads($request), false, 'waiting_customer');

        return redirect()->route('admin.support.tickets.show', ['ticket' => $record->id])->with('status', 'Reply sent to the customer.');
    }

    public function note(Request $request, int $ticket, KyvenSupportTicketService $tickets): RedirectResponse
    {
        $record = KyvenSupportTicket::query()->findOrFail($ticket);
        $values = $request->validate([
            'body' => ['required', 'string', 'min:1', 'max:12000'],
            'attachments' => ['sometimes', 'array', 'max:5'],
            'attachments.*' => ['file', 'mimes:jpg,jpeg,png,gif,pdf,txt,zip', 'max:5120'],
        ]);

        $values['body'] = trim($values['body']);
        if ($values['body'] === '') {
            throw ValidationException::withMessages(['body' => 'Please enter an internal note.']);
        }

        $tickets->reply($record, $request->user(), $values['body'], $this->uploads($request), true);

        return redirect()->route('admin.support.tickets.show', ['ticket' => $record->id])->with('status', 'Internal note saved. Customers cannot see internal notes.');
    }

    public function unreadCount(Request $request, KyvenSupportTicketService $tickets): JsonResponse
    {
        return response()->json(['count' => $tickets->unreadCount($request->user(), true)]);
    }

    public function downloadAttachment(
        int $ticket,
        int $attachment,
        KyvenSupportTicketService $tickets
    ) {
        $record = KyvenSupportTicket::query()->findOrFail($ticket);
        $file = KyvenSupportTicketAttachment::query()
            ->whereKey($attachment)
            ->whereHas('reply', static fn ($replyQuery) => $replyQuery->where('ticket_id', $record->id))
            ->firstOrFail();

        return $tickets->download($file);
    }

    /** @return array<int, \Illuminate\Http\UploadedFile> */
    private function uploads(Request $request): array
    {
        $files = $request->file('attachments', []);
        if ($files instanceof \Illuminate\Http\UploadedFile) {
            return [$files];
        }

        return is_array($files) ? array_values(array_filter($files)) : [];
    }
}
