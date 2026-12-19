<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('kyven_dns_domains', function (Blueprint $table): void {
            $table->increments('id');
            $table->string('domain', 253)->unique();
            $table->string('zone_id', 32);
            $table->string('record_type', 12)->default('auto');
            $table->boolean('enabled')->default(true);
            $table->timestamps();
            $table->index(['enabled', 'zone_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('kyven_dns_domains');
    }
};
