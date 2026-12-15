<?php

namespace Pterodactyl\Models;

use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;

class KyvenBillingOrder extends Model
{
    protected $table = 'kyven_billing_orders';

    protected $guarded = ['id', 'created_at', 'updated_at'];

    protected $casts = [
        'amount' => 'decimal:2',
        'metadata' => 'array',
        'paid_at' => 'datetime',
        'provisioned_at' => 'datetime',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function plan(): BelongsTo
    {
        return $this->belongsTo(KyvenBillingPlan::class, 'plan_id');
    }

    public function server(): BelongsTo
    {
        return $this->belongsTo(Server::class, 'server_id');
    }

    public function invoice(): HasOne
    {
        return $this->hasOne(KyvenBillingInvoice::class, 'order_id');
    }

    public function payments(): HasMany
    {
        return $this->hasMany(KyvenBillingPayment::class, 'order_id');
    }

    public function subscription(): HasOne
    {
        return $this->hasOne(KyvenBillingSubscription::class, 'initial_order_id');
    }
}
