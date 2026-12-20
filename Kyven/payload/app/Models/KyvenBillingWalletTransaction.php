<?php

namespace Pterodactyl\Models;

use Illuminate\Database\Eloquent\Relations\BelongsTo;

class KyvenBillingWalletTransaction extends Model
{
    protected $table = 'kyven_billing_wallet_transactions';

    protected $guarded = ['id'];

    public $timestamps = false;

    protected $casts = [
        'amount' => 'decimal:2',
        'balance_after' => 'decimal:2',
        'metadata' => 'array',
        'created_at' => 'datetime',
    ];

    public function wallet(): BelongsTo
    {
        return $this->belongsTo(KyvenBillingWallet::class, 'wallet_id');
    }
}
