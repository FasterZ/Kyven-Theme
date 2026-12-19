<?php

namespace Pterodactyl\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class KyvenSupportTicketReply extends Model
{
    protected $table = 'kyven_support_ticket_replies';

    protected $fillable = [
        'ticket_id',
        'user_id',
        'is_internal',
        'body',
    ];

    protected $casts = [
        'is_internal' => 'boolean',
    ];

    public function ticket(): BelongsTo
    {
        return $this->belongsTo(KyvenSupportTicket::class, 'ticket_id');
    }

    public function author(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function attachments(): HasMany
    {
        return $this->hasMany(KyvenSupportTicketAttachment::class, 'reply_id')->orderBy('id');
    }
}
