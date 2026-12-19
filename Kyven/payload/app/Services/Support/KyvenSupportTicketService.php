<?php

namespace Pterodactyl\Services\Support;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Pterodactyl\Models\KyvenSupportTicket;
use Pterodactyl\Models\KyvenSupportTicketAttachment;
use Pterodactyl\Models\KyvenSupportTicketRead;
use Pterodactyl\Models\User;
use RuntimeException;
use Symfony\Component\HttpFoundation\StreamedResponse;
use Throwable;

class KyvenSupportTicketService
{
    /** @param array<int, UploadedFile> $uploads */
    public function createTicket(User $user, array $values, array $uploads = []): KyvenSupportTicket
    {
        $storedPaths = [];

        try {
            return DB::transaction(function () use ($user, $values, $uploads, &$storedPaths): KyvenSupportTicket {
                $ticket = KyvenSupportTicket::query()->create([
                    'user_id' => $user->id,
                    'subject' => trim($values['subject']),
                    'category' => $values['category'],
                    'priority' => $values['priority'],
                    'status' => 'open',
                    'last_activity_at' => now(),
                ]);

                $reply = $ticket->replies()->create([
                    'user_id' => $user->id,
                    'is_internal' => false,
                    'body' => trim($values['body']),
                ]);

                $this->storeAttachments($reply, $user, $uploads, $storedPaths);
                $ticket->forceFill([
                    'last_public_reply_user_id' => $user->id,
                    'last_public_reply_at' => $reply->created_at,
                    'last_activity_at' => $reply->created_at,
                ])->save();
                $this->markRead($ticket, $user);

                return $ticket;
            });
        } catch (Throwable $exception) {
            $this->deleteStoredFiles($storedPaths);
            throw $exception;
        }
    }

    /** @param array<int, UploadedFile> $uploads */
    public function reply(
        KyvenSupportTicket $ticket,
        User $user,
        string $body,
        array $uploads = [],
        bool $internal = false,
        ?string $statusAfter = null
    ): void {
        $storedPaths = [];

        try {
            DB::transaction(function () use ($ticket, $user, $body, $uploads, $internal, $statusAfter, &$storedPaths): void {
                $reply = $ticket->replies()->create([
                    'user_id' => $user->id,
                    'is_internal' => $internal,
                    'body' => trim($body),
                ]);

                $this->storeAttachments($reply, $user, $uploads, $storedPaths);
                $changes = ['last_activity_at' => $reply->created_at ?? now()];
                if (!$internal) {
                    $changes['last_public_reply_user_id'] = $user->id;
                    $changes['last_public_reply_at'] = $reply->created_at ?? now();
                    if ($statusAfter !== null) {
                        $changes['status'] = $statusAfter;
                    }
                }

                $ticket->forceFill($changes)->save();
                $this->markRead($ticket, $user);
            });
        } catch (Throwable $exception) {
            $this->deleteStoredFiles($storedPaths);
            throw $exception;
        }
    }

    public function markRead(KyvenSupportTicket $ticket, User $user): void
    {
        KyvenSupportTicketRead::query()->updateOrCreate(
            ['ticket_id' => $ticket->id, 'user_id' => $user->id],
            ['last_read_at' => now()]
        );
    }

    public function isUnread(KyvenSupportTicket $ticket, User $user, bool $staff = false): bool
    {
        $ticket->loadMissing([
            'lastPublicReplyAuthor',
            'readStates' => static fn ($query) => $query->where('user_id', $user->id),
        ]);

        $author = $ticket->lastPublicReplyAuthor;
        if (!$ticket->last_public_reply_at || !$author) {
            return false;
        }
        if ((int) $author->id === (int) $user->id) {
            return false;
        }
        if ($staff && (int) $ticket->user_id !== (int) $user->id && (bool) $author->root_admin) {
            return false;
        }

        $readState = $ticket->readStates->first();
        return !$readState || !$readState->last_read_at || $readState->last_read_at->lt($ticket->last_public_reply_at);
    }

    public function unreadCount(User $user, bool $staff): int
    {
        $readFilter = static function ($readQuery) use ($user): void {
            $readQuery->where('user_id', $user->id)
                ->whereColumn('last_read_at', '>=', 'kyven_support_tickets.last_public_reply_at');
        };

        $ownedUnread = KyvenSupportTicket::query()
            ->where('user_id', $user->id)
            ->whereNotNull('last_public_reply_at')
            ->whereNotNull('last_public_reply_user_id')
            ->where('last_public_reply_user_id', '!=', $user->id)
            ->whereDoesntHave('readStates', $readFilter)
            ->count();

        if (!$staff) {
            return $ownedUnread;
        }

        $staffUnread = KyvenSupportTicket::query()
            ->where(static function ($query) use ($user): void {
                $query->whereNull('user_id')->orWhere('user_id', '!=', $user->id);
            })
            ->whereNotNull('last_public_reply_at')
            ->whereHas('lastPublicReplyAuthor', static fn ($authorQuery) => $authorQuery->where('root_admin', false))
            ->whereDoesntHave('readStates', $readFilter)
            ->count();

        return $ownedUnread + $staffUnread;
    }

    public function download(KyvenSupportTicketAttachment $attachment): StreamedResponse
    {
        $path = (string) $attachment->storage_path;
        $reply = $attachment->reply;
        $expectedPrefix = $reply ? 'private/kyven/support/' . $reply->ticket_id . '/' : '';
        abort_unless($expectedPrefix !== '' && strpos($path, $expectedPrefix) === 0 && strpos($path, '..') === false && strpos($path, '\\') === false, 404);
        abort_unless(Storage::disk('local')->exists($path), 404);

        $name = str_replace(["\r", "\n", '"', '\\'], ['', '', '_', '_'], $attachment->original_name);
        return Storage::disk('local')->download($path, $name ?: 'attachment');
    }

    /** @param array<int, UploadedFile> $uploads */
    private function storeAttachments($reply, User $user, array $uploads, array &$storedPaths): void
    {
        foreach ($uploads as $upload) {
            if (!$upload instanceof UploadedFile || !$upload->isValid()) {
                throw new RuntimeException('One of the uploaded ticket attachments is invalid.');
            }

            $extension = preg_replace('/[^a-z0-9]/', '', strtolower((string) ($upload->guessExtension() ?: 'bin'))) ?: 'bin';
            $directory = 'private/kyven/support/' . $reply->ticket_id;
            $filename = Str::uuid()->toString() . '.' . $extension;
            $path = $directory . '/' . $filename;
            $stored = Storage::disk('local')->putFileAs($directory, $upload, $filename);
            if (!$stored) {
                throw new RuntimeException('A ticket attachment could not be saved. Please try again.');
            }
            $storedPaths[] = $path;

            $originalName = basename(str_replace('\\', '/', $upload->getClientOriginalName()));
            $originalName = preg_replace('/[\x00-\x1F\x7F]/u', '', $originalName) ?: 'attachment';
            $originalName = Str::limit($originalName, 255, '');

            $reply->attachments()->create([
                'uploaded_by' => $user->id,
                'original_name' => $originalName,
                'storage_path' => $path,
                'mime_type' => $upload->getMimeType() ?: 'application/octet-stream',
                'size_bytes' => (int) $upload->getSize(),
            ]);
        }
    }

    /** @param array<int, string> $paths */
    private function deleteStoredFiles(array $paths): void
    {
        foreach ($paths as $path) {
            Storage::disk('local')->delete($path);
        }
    }
}
