<?php

namespace Pterodactyl\Models;

use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class KyvenBillingWallet extends Model
{
    protected $table = 'kyven_billing_wallets';

    protected $guarded = ['id', 'created_at', 'updated_at'];

    protected $casts = ['balance' => 'decimal:2'];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function transactions(): HasMany
    {
        return $this->hasMany(KyvenBillingWalletTransaction::class, 'wallet_id');
    }
}
