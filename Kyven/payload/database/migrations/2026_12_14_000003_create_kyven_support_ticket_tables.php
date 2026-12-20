<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('kyven_support_tickets', function (Blueprint $table): void {
            $table->bigIncrements('id');
            $table->unsignedInteger('user_id')->nullable();
            $table->unsignedInteger('assigned_to')->nullable();
            $table->unsignedInteger('last_public_reply_user_id')->nullable();
            $table->string('subject', 191);
            $table->string('category', 48)->default('other');
            $table->string('priority', 16)->default('normal');
            $table->string('status', 24)->default('open');
            $table->timestamp('last_activity_at')->nullable();
            $table->timestamp('last_public_reply_at')->nullable();
            $table->timestamps();

            $table->index(['user_id', 'status', 'last_activity_at'], 'kyven_support_tickets_user_status_activity_idx');
            $table->index(['status', 'priority', 'last_activity_at'], 'kyven_support_tickets_status_priority_activity_idx');
            $table->index(['assigned_to', 'status'], 'kyven_support_tickets_assignee_status_idx');
            $table->index(['last_public_reply_at', 'last_public_reply_user_id'], 'kyven_support_tickets_reply_unread_idx');
            $table->foreign('user_id', 'kyven_support_tickets_user_fk')->references('id')->on('users')->nullOnDelete();
            $table->foreign('assigned_to', 'kyven_support_tickets_assigned_fk')->references('id')->on('users')->nullOnDelete();
            $table->foreign('last_public_reply_user_id', 'kyven_support_tickets_last_reply_user_fk')->references('id')->on('users')->nullOnDelete();
        });

        Schema::create('kyven_support_ticket_replies', function (Blueprint $table): void {
            $table->bigIncrements('id');
            $table->unsignedBigInteger('ticket_id');
            $table->unsignedInteger('user_id')->nullable();
            $table->boolean('is_internal')->default(false);
            $table->longText('body');
            $table->timestamps();

            $table->index(['ticket_id', 'created_at'], 'kyven_support_ticket_replies_ticket_created_idx');
            $table->foreign('ticket_id', 'kyven_support_ticket_replies_ticket_fk')->references('id')->on('kyven_support_tickets')->cascadeOnDelete();
            $table->foreign('user_id', 'kyven_support_ticket_replies_user_fk')->references('id')->on('users')->nullOnDelete();
        });

        Schema::create('kyven_support_ticket_attachments', function (Blueprint $table): void {
            $table->bigIncrements('id');
            $table->unsignedBigInteger('reply_id');
            $table->unsignedInteger('uploaded_by')->nullable();
            $table->string('original_name', 255);
            $table->string('storage_path', 512);
            $table->string('mime_type', 128)->default('application/octet-stream');
            $table->unsignedBigInteger('size_bytes')->default(0);
            $table->timestamps();

            $table->index('reply_id', 'kyven_support_ticket_attachments_reply_idx');
            $table->foreign('reply_id', 'kyven_support_ticket_attachments_reply_fk')->references('id')->on('kyven_support_ticket_replies')->cascadeOnDelete();
            $table->foreign('uploaded_by', 'kyven_support_ticket_attachments_user_fk')->references('id')->on('users')->nullOnDelete();
        });

        Schema::create('kyven_support_ticket_reads', function (Blueprint $table): void {
            $table->bigIncrements('id');
            $table->unsignedBigInteger('ticket_id');
            $table->unsignedInteger('user_id');
            $table->timestamp('last_read_at');
            $table->timestamps();

            $table->unique(['ticket_id', 'user_id'], 'kyven_support_ticket_reads_ticket_user_unique');
            $table->foreign('ticket_id', 'kyven_support_ticket_reads_ticket_fk')->references('id')->on('kyven_support_tickets')->cascadeOnDelete();
            $table->foreign('user_id', 'kyven_support_ticket_reads_user_fk')->references('id')->on('users')->cascadeOnDelete();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('kyven_support_ticket_reads');
        Schema::dropIfExists('kyven_support_ticket_attachments');
        Schema::dropIfExists('kyven_support_ticket_replies');
        Schema::dropIfExists('kyven_support_tickets');
    }
};
