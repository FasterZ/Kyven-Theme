<?php

namespace Pterodactyl\Models;

use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class KyvenBillingPlan extends Model
{
    protected $table = 'kyven_billing_plans';

    protected $guarded = ['id', 'created_at', 'updated_at'];

    protected $casts = [
        'amount' => 'decimal:2',
        'billing_interval' => 'integer',
        'memory_mb' => 'integer',
        'swap_mb' => 'integer',
        'disk_mb' => 'integer',
        'io_weight' => 'integer',
        'cpu_percent' => 'integer',
        'database_limit' => 'integer',
        'allocation_limit' => 'integer',
        'backup_limit' => 'integer',
        'environment' => 'array',
        'skip_install_script' => 'boolean',
        'is_active' => 'boolean',
        'sort_order' => 'integer',
    ];

    public function egg(): BelongsTo
    {
        return $this->belongsTo(Egg::class, 'egg_id');
    }

    public function location(): BelongsTo
    {
        return $this->belongsTo(Location::class, 'location_id');
    }

    public function orders(): HasMany
    {
        return $this->hasMany(KyvenBillingOrder::class, 'plan_id');
    }

    public function subscriptions(): HasMany
    {
        return $this->hasMany(KyvenBillingSubscription::class, 'plan_id');
    }

    public function getCycleLabelAttribute(): string
    {
        $unit = [
            'day' => 'day',
            'week' => 'week',
            'month' => 'month',
            'year' => 'year',
        ][$this->billing_unit] ?? 'month';

        return ($this->billing_interval > 1 ? $this->billing_interval . ' ' : '') . $unit
            . ($this->billing_interval > 1 ? 's' : '');
    }
}
