<?php

namespace Pterodactyl\Services\Billing;

use Illuminate\Database\QueryException;
use Illuminate\Support\Facades\DB;
use Pterodactyl\Models\KyvenBillingWallet;
use Pterodactyl\Models\KyvenBillingWalletTransaction;
use Pterodactyl\Models\User;
use RuntimeException;

class WalletService
{
    public function getOrCreate(User $user): KyvenBillingWallet
    {
        try {
            return KyvenBillingWallet::query()->firstOrCreate(
                ['user_id' => $user->id],
                ['currency' => 'USD', 'balance' => '0.00'],
            );
        } catch (QueryException) {
            // A concurrent request may have created the unique user wallet first.
            return KyvenBillingWallet::query()->where('user_id', $user->id)->firstOrFail();
        }
    }

    public function credit(
        User $user,
        string|int|float $amount,
        string $source,
        string $idempotencyKey,
        ?string $reference = null,
        ?string $description = null,
        array $metadata = [],
    ): KyvenBillingWalletTransaction {
        return $this->change($user, $amount, 'credit', $source, $idempotencyKey, $reference, $description, $metadata);
    }

    public function debit(
        User $user,
        string|int|float $amount,
        string $source,
        string $idempotencyKey,
        ?string $reference = null,
        ?string $description = null,
        array $metadata = [],
    ): KyvenBillingWalletTransaction {
        return $this->change($user, $amount, 'debit', $source, $idempotencyKey, $reference, $description, $metadata);
    }

    private function change(
        User $user,
        string|int|float $amount,
        string $direction,
        string $source,
        string $idempotencyKey,
        ?string $reference,
        ?string $description,
        array $metadata,
    ): KyvenBillingWalletTransaction {
        $amountCents = self::toCents($amount);
        if ($amountCents <= 0) {
            throw new RuntimeException('Wallet transaction amount must be greater than zero.');
        }

        return DB::transaction(function () use ($user, $amountCents, $direction, $source, $idempotencyKey, $reference, $description, $metadata) {
            $existing = KyvenBillingWalletTransaction::query()->where('idempotency_key', $idempotencyKey)->first();
            if ($existing) {
                return $existing;
            }

            $wallet = $this->getOrCreate($user);
            $wallet = KyvenBillingWallet::query()->whereKey($wallet->id)->lockForUpdate()->firstOrFail();
            // A concurrent request with this key may have completed while this
            // transaction waited for the wallet-row lock.
            $existing = KyvenBillingWalletTransaction::query()->where('idempotency_key', $idempotencyKey)->first();
            if ($existing) {
                return $existing;
            }
            $balanceCents = self::toCents((string) $wallet->balance);

            if ($direction === 'debit' && $balanceCents < $amountCents) {
                throw new RuntimeException('The wallet balance is not sufficient for this payment.');
            }

            $updatedCents = $direction === 'credit'
                ? $balanceCents + $amountCents
                : $balanceCents - $amountCents;
            $wallet->balance = self::fromCents($updatedCents);
            $wallet->save();

            return KyvenBillingWalletTransaction::query()->create([
                'wallet_id' => $wallet->id,
                'direction' => $direction,
                'amount' => self::fromCents($amountCents),
                'balance_after' => self::fromCents($updatedCents),
                'currency' => 'USD',
                'source' => $source,
                'reference' => $reference,
                'idempotency_key' => $idempotencyKey,
                'description' => $description,
                'metadata' => $metadata ?: null,
                'created_at' => now(),
            ]);
        }, 5);
    }

    public static function toCents(string|int|float $amount): int
    {
        return (int) round(((float) $amount) * 100, 0, PHP_ROUND_HALF_UP);
    }

    public static function fromCents(int $cents): string
    {
        return number_format($cents / 100, 2, '.', '');
    }
}
