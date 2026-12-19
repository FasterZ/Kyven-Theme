<?php

namespace Pterodactyl\Models;

use Illuminate\Database\Eloquent\Relations\BelongsTo;

class KyvenBillingSubscription extends Model
{
    protected $table = 'kyven_billing_subscriptions';

    protected $guarded = ['id', 'created_at', 'updated_at'];

    protected $casts = [
        'metadata' => 'array',
        'current_period_start_at' => 'datetime',
        'current_period_end_at' => 'datetime',
        'next_billing_at' => 'datetime',
        'grace_until' => 'datetime',
        'billing_suspended_at' => 'datetime',
        'cancel_at_period_end' => 'boolean',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function server(): BelongsTo
    {
        return $this->belongsTo(Server::class, 'server_id');
    }

    public function plan(): BelongsTo
    {
        return $this->belongsTo(KyvenBillingPlan::class, 'plan_id');
    }

    public function initialOrder(): BelongsTo
    {
        return $this->belongsTo(KyvenBillingOrder::class, 'initial_order_id');
    }
}
