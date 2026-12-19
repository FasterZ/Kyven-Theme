<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('kyven_drive_connections', function (Blueprint $table): void {
            $table->bigIncrements('id');
            // Remove OAuth credentials with their owner; history rows keep nullable references below.
            $table->unsignedInteger('server_id');
            $table->foreign('server_id')->references('id')->on('servers')->cascadeOnDelete();
            $table->unsignedInteger('user_id');
            $table->foreign('user_id')->references('id')->on('users')->cascadeOnDelete();
            $table->string('google_email', 254)->nullable();
            // OAuth access and refresh tokens are Laravel-encrypted before storage.
            $table->longText('access_token')->nullable();
            $table->longText('refresh_token')->nullable();
            $table->timestamp('token_expires_at')->nullable();
            $table->string('folder_id', 255)->nullable();
            $table->boolean('auto_enabled')->default(false);
            $table->unsignedSmallInteger('interval_hours')->default(24);
            $table->unsignedSmallInteger('retention_count')->default(10);
            $table->longText('ignored_paths')->nullable();
            $table->timestamp('next_run_at')->nullable();
            $table->timestamps();
            $table->unique(['server_id', 'user_id'], 'kyven_drive_connection_owner_unique');
            $table->index(['auto_enabled', 'next_run_at'], 'kyven_drive_connection_schedule_index');
        });

        Schema::create('kyven_drive_backups', function (Blueprint $table): void {
            $table->bigIncrements('id');
            $table->unsignedInteger('server_id')->nullable();
            $table->foreign('server_id')->references('id')->on('servers')->nullOnDelete();
            $table->unsignedInteger('user_id')->nullable();
            $table->foreign('user_id')->references('id')->on('users')->nullOnDelete();
            $table->unsignedBigInteger('connection_id')->nullable();
            $table->foreign('connection_id')->references('id')->on('kyven_drive_connections')->nullOnDelete();
            // Preserve account identity in history if the user later links a different Google account.
            $table->string('google_email', 254)->nullable();
            // Pterodactyl's temporary backup row is removed after Drive upload.
            $table->uuid('panel_backup_uuid')->nullable();
            $table->string('drive_file_id', 255)->nullable();
            $table->text('drive_web_view_link')->nullable();
            $table->string('file_name', 255);
            $table->unsignedBigInteger('file_size')->default(0);
            $table->string('status', 24)->default('queued');
            $table->longText('ignored_paths')->nullable();
            $table->text('error_message')->nullable();
            $table->timestamp('completed_at')->nullable();
            $table->timestamps();
            $table->index(['server_id', 'status'], 'kyven_drive_backup_server_status_index');
            $table->index(['connection_id', 'status'], 'kyven_drive_backup_connection_status_index');
            $table->index(['user_id', 'created_at'], 'kyven_drive_backup_user_created_index');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('kyven_drive_backups');
        Schema::dropIfExists('kyven_drive_connections');
    }
};
