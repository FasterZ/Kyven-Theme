<?php

namespace Pterodactyl\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;

class KyvenSupportTicket extends Model
{
    public const CATEGORIES = [
        'technical' => 'Technical support',
        'billing' => 'Billing and payments',
        'account' => 'Account access',
        'server' => 'Game server',
        'other' => 'Other',
    ];

    public const PRIORITIES = [
        'low' => 'Low',
        'normal' => 'Normal',
        'high' => 'High',
        'urgent' => 'Urgent',
    ];

    public const STATUSES = [
        'open' => 'Open',
        'in_progress' => 'In progress',
        'waiting_customer' => 'Waiting for customer',
        'resolved' => 'Resolved',
        'closed' => 'Closed',
    ];

    protected $table = 'kyven_support_tickets';

    protected $fillable = [
        'user_id',
        'assigned_to',
        'last_public_reply_user_id',
        'subject',
        'category',
        'priority',
        'status',
        'last_activity_at',
        'last_public_reply_at',
    ];

    protected $casts = [
        'last_activity_at' => 'datetime',
        'last_public_reply_at' => 'datetime',
    ];

    public function requester(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function assignee(): BelongsTo
    {
        return $this->belongsTo(User::class, 'assigned_to');
    }

    public function lastPublicReplyAuthor(): BelongsTo
    {
        return $this->belongsTo(User::class, 'last_public_reply_user_id');
    }

    public function replies(): HasMany
    {
        return $this->hasMany(KyvenSupportTicketReply::class, 'ticket_id')->orderBy('id');
    }

    public function publicReplies(): HasMany
    {
        return $this->hasMany(KyvenSupportTicketReply::class, 'ticket_id')->where('is_internal', false)->orderBy('id');
    }

    public function latestPublicReply(): HasOne
    {
        return $this->hasOne(KyvenSupportTicketReply::class, 'ticket_id')
            ->where('is_internal', false)
            ->latestOfMany('id');
    }

    public function readStates(): HasMany
    {
        return $this->hasMany(KyvenSupportTicketRead::class, 'ticket_id');
    }

    public function getReferenceAttribute(): string
    {
        return 'KYS-' . str_pad((string) $this->id, 7, '0', STR_PAD_LEFT);
    }
}
