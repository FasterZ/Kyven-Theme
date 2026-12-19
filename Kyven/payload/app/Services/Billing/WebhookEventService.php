<?php

namespace Pterodactyl\Services\Billing;

use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Throwable;

class WebhookEventService
{
    /**
     * Claim, process and record one provider event. Returns false for an event that is
     * already complete or currently being processed by another worker.
     */
    public function process(string $provider, string $eventId, ?string $eventType, string $rawBody, callable $handler): bool
    {
        $eventId = substr(trim($eventId), 0, 191);
        if ($eventId === '') {
            throw new \InvalidArgumentException('A provider event identifier is required.');
        }

        $claimed = DB::transaction(function () use ($provider, $eventId, $eventType, $rawBody): bool {
            $now = now();
            DB::table('kyven_billing_webhook_events')->insertOrIgnore([
                'provider' => $provider,
                'provider_event_id' => $eventId,
                'event_type' => $eventType,
                'payload_hash' => hash('sha256', $rawBody),
                'status' => 'processing',
                'created_at' => $now,
                'updated_at' => $now,
            ]);

            $row = DB::table('kyven_billing_webhook_events')
                ->where('provider', $provider)
                ->where('provider_event_id', $eventId)
                ->lockForUpdate()
                ->first();
            if (!$row) {
                return false;
            }
            if ($row->status === 'processed') {
                return false;
            }

            $updatedAt = $row->updated_at ? \Illuminate\Support\Carbon::parse($row->updated_at) : null;
            if ($row->status === 'processing' && $updatedAt && $updatedAt->gt($now->copy()->subMinutes(10))) {
                return false;
            }

            DB::table('kyven_billing_webhook_events')
                ->where('id', $row->id)
                ->update([
                    'event_type' => $eventType,
                    'payload_hash' => hash('sha256', $rawBody),
                    'status' => 'processing',
                    'updated_at' => $now,
                ]);

            return true;
        }, 5);

        if (!$claimed) {
            return false;
        }

        try {
            $handler();
            DB::table('kyven_billing_webhook_events')
                ->where('provider', $provider)
                ->where('provider_event_id', $eventId)
                ->update(['status' => 'processed', 'processed_at' => now(), 'updated_at' => now()]);

            return true;
        } catch (Throwable $exception) {
            DB::table('kyven_billing_webhook_events')
                ->where('provider', $provider)
                ->where('provider_event_id', $eventId)
                ->update(['status' => 'failed', 'updated_at' => now()]);

            Log::warning('Kyven billing webhook processing failed.', [
                'provider' => $provider,
                'event_type' => $eventType,
                'event_id' => $eventId,
                'exception' => $exception::class,
            ]);
            throw $exception;
        }
    }
}
