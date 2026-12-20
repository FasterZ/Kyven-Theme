<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('kyven_subdomains', function (Blueprint $table): void {
            $table->id();
            // Pterodactyl 1.15.3 uses unsigned INT increments for both parent IDs.
            // Match those exact widths so MySQL/MariaDB can create the foreign keys.
            $table->unsignedInteger('server_id')->nullable();
            $table->foreign('server_id')->references('id')->on('servers')->nullOnDelete();
            $table->unsignedInteger('user_id')->nullable();
            $table->foreign('user_id')->references('id')->on('users')->nullOnDelete();
            $table->string('label', 63);
            $table->string('hostname', 253)->unique();
            $table->string('zone_id', 32);
            $table->string('dns_record_id', 64);
            $table->string('srv_record_id', 64)->nullable();
            $table->string('target', 255);
            $table->unsignedSmallInteger('port');
            $table->timestamps();
            $table->unique('server_id');
            $table->index('user_id');
        });

        Schema::create('kyven_addon_settings', function (Blueprint $table): void {
            $table->string('key', 100)->primary();
            // Values are application-encrypted before being written.
            $table->longText('value');
            $table->timestamp('updated_at')->nullable();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('kyven_addon_settings');
        Schema::dropIfExists('kyven_subdomains');
    }
};
