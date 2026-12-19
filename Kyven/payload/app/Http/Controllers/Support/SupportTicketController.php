<?php

namespace Pterodactyl\Http\Controllers\Support;

use Illuminate\Contracts\View\View;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;
use Pterodactyl\Http\Controllers\Controller;
use Pterodactyl\Models\KyvenSupportTicket;
use Pterodactyl\Models\KyvenSupportTicketAttachment;
use Pterodactyl\Models\KyvenSupportTicketReply;
use Pterodactyl\Services\Support\KyvenSupportTicketService;

class SupportTicketController extends Controller
{
    public function index(Request $request, KyvenSupportTicketService $tickets): View
    {
        $user = $request->user();
        $statusValue = $request->query('status', 'all');
        $categoryValue = $request->query('category', 'all');
        $searchValue = $request->query('q', '');
        $status = is_string($statusValue) ? $statusValue : 'all';
        $category = is_string($categoryValue) ? $categoryValue : 'all';
        $search = is_string($searchValue) ? trim($searchValue) : '';

        $query = KyvenSupportTicket::query()
            ->where('user_id', $user->id)
            ->with([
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
        if ($search !== '') {
            $digits = preg_replace('/\D+/', '', $search);
            $query->where(static function ($filter) use ($search, $digits): void {
                $filter->where('subject', 'like', '%' . $search . '%');
                if ($digits !== '') {
                    $filter->orWhere('id', (int) $digits);
                }
            });
        }

        $results = $query->orderByDesc('last_activity_at')->orderByDesc('id')->paginate(20)->withQueryString();
        $results->getCollection()->each(static function (KyvenSupportTicket $ticket) use ($tickets, $user): void {
            $ticket->setAttribute('has_unread', $tickets->isUnread($ticket, $user));
        });

        return view('support.tickets.index', [
            'tickets' => $results,
            'statusFilter' => $status,
            'categoryFilter' => $category,
            'search' => $search,
            'statuses' => KyvenSupportTicket::STATUSES,
            'categories' => KyvenSupportTicket::CATEGORIES,
            'priorities' => KyvenSupportTicket::PRIORITIES,
            'unreadCount' => $tickets->unreadCount($user, false),
        ]);
    }

    public function create(): View
    {
        return view('support.tickets.create', [
            'categories' => KyvenSupportTicket::CATEGORIES,
            'priorities' => KyvenSupportTicket::PRIORITIES,
        ]);
    }

    public function store(Request $request, KyvenSupportTicketService $tickets): RedirectResponse
    {
        $values = $request->validate([
            'subject' => ['required', 'string', 'min:4', 'max:191'],
            'category' => ['required', 'string', Rule::in(array_keys(KyvenSupportTicket::CATEGORIES))],
            'priority' => ['required', 'string', Rule::in(array_keys(KyvenSupportTicket::PRIORITIES))],
            'body' => ['required', 'string', 'min:5', 'max:12000'],
            'attachments' => ['sometimes', 'array', 'max:5'],
            'attachments.*' => ['file', 'mimes:jpg,jpeg,png,gif,pdf,txt,zip', 'max:5120'],
        ]);

        $values['subject'] = trim($values['subject']);
        $values['body'] = trim($values['body']);
        if (mb_strlen($values['subject']) < 4) {
            throw ValidationException::withMessages(['subject' => 'The subject must contain at least 4 characters.']);
        }
        if (mb_strlen($values['body']) < 5) {
            throw ValidationException::withMessages(['body' => 'Please add a message of at least 5 characters.']);
        }

        $ticket = $tickets->createTicket($request->user(), $values, $this->uploads($request));

        return redirect()->route('support.tickets.show', ['ticket' => $ticket->id])
            ->with('status', 'Ticket ' . $ticket->reference . ' was created.');
    }

    public function show(Request $request, int $ticket, KyvenSupportTicketService $tickets): View
    {
        $record = KyvenSupportTicket::query()
            ->where('user_id', $request->user()->id)
            ->findOrFail($ticket);

        $tickets->markRead($record, $request->user());
        $record->load([
            'assignee',
            'publicReplies.author',
            'publicReplies.attachments',
        ]);

        return view('support.tickets.show', [
            'ticket' => $record,
            'statuses' => KyvenSupportTicket::STATUSES,
        ]);
    }

    public function reply(Request $request, int $ticket, KyvenSupportTicketService $tickets): RedirectResponse
    {
        $record = KyvenSupportTicket::query()
            ->where('user_id', $request->user()->id)
            ->findOrFail($ticket);

        if (in_array($record->status, ['resolved', 'closed'], true)) {
            throw ValidationException::withMessages(['ticket' => 'Reopen this ticket before replying.']);
        }

        $values = $request->validate([
            'body' => ['required', 'string', 'min:1', 'max:12000'],
            'attachments' => ['sometimes', 'array', 'max:5'],
            'attachments.*' => ['file', 'mimes:jpg,jpeg,png,gif,pdf,txt,zip', 'max:5120'],
        ]);

        $values['body'] = trim($values['body']);
        if ($values['body'] === '') {
            throw ValidationException::withMessages(['body' => 'Please enter a reply.']);
        }

        $tickets->reply($record, $request->user(), $values['body'], $this->uploads($request), false, 'open');

        return redirect()->route('support.tickets.show', ['ticket' => $record->id])->with('status', 'Your reply was added.');
    }

    public function close(Request $request, int $ticket): RedirectResponse
    {
        $record = KyvenSupportTicket::query()->where('user_id', $request->user()->id)->findOrFail($ticket);
        $record->forceFill(['status' => 'closed', 'last_activity_at' => now()])->save();

        return redirect()->route('support.tickets.show', ['ticket' => $record->id])->with('status', 'Ticket closed. You can reopen it if you need more help.');
    }

    public function reopen(Request $request, int $ticket): RedirectResponse
    {
        $record = KyvenSupportTicket::query()->where('user_id', $request->user()->id)->findOrFail($ticket);
        $record->forceFill(['status' => 'open', 'last_activity_at' => now()])->save();

        return redirect()->route('support.tickets.show', ['ticket' => $record->id])->with('status', 'Ticket reopened for support.');
    }

    public function unreadCount(Request $request, KyvenSupportTicketService $tickets): JsonResponse
    {
        return response()->json(['count' => $tickets->unreadCount($request->user(), false)]);
    }

    public function downloadAttachment(
        Request $request,
        int $ticket,
        int $attachment,
        KyvenSupportTicketService $tickets
    ) {
        $record = KyvenSupportTicket::query()->where('user_id', $request->user()->id)->findOrFail($ticket);
        $file = KyvenSupportTicketAttachment::query()
            ->whereKey($attachment)
            ->whereHas('reply', static function ($replyQuery) use ($record): void {
                $replyQuery->where('ticket_id', $record->id)->where('is_internal', false);
            })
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
