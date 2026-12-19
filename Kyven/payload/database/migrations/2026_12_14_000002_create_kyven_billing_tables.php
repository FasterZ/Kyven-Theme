<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('kyven_billing_plans', function (Blueprint $table): void {
            $table->bigIncrements('id');
            $table->string('slug', 120)->unique();
            $table->string('name', 120);
            $table->text('description')->nullable();
            $table->decimal('amount', 12, 2);
            $table->char('currency', 3)->default('USD');
            $table->string('billing_unit', 16)->default('month');
            $table->unsignedSmallInteger('billing_interval')->default(1);
            $table->string('renewal_mode', 24)->default('wallet');
            $table->string('gateway_provider', 24)->nullable();
            $table->string('gateway_plan_id', 191)->nullable();
            $table->unsignedInteger('egg_id');
            $table->unsignedInteger('location_id');
            $table->unsignedInteger('memory_mb')->default(1024);
            $table->integer('swap_mb')->default(0);
            $table->unsignedInteger('disk_mb')->default(10240);
            $table->unsignedSmallInteger('io_weight')->default(500);
            $table->unsignedInteger('cpu_percent')->default(100);
            $table->string('threads', 191)->nullable();
            $table->unsignedSmallInteger('database_limit')->default(0);
            $table->unsignedSmallInteger('allocation_limit')->default(0);
            $table->unsignedSmallInteger('backup_limit')->default(0);
            $table->json('environment')->nullable();
            $table->boolean('skip_install_script')->default(false);
            $table->boolean('is_active')->default(true);
            $table->unsignedSmallInteger('sort_order')->default(0);
            $table->timestamps();

            $table->index(['is_active', 'sort_order']);
            $table->foreign('egg_id')->references('id')->on('eggs')->onDelete('restrict');
            $table->foreign('location_id')->references('id')->on('locations')->onDelete('restrict');
        });

        Schema::create('kyven_billing_wallets', function (Blueprint $table): void {
            $table->bigIncrements('id');
            $table->unsignedInteger('user_id')->unique();
            $table->char('currency', 3)->default('USD');
            $table->decimal('balance', 14, 2)->default(0);
            $table->timestamps();
            $table->foreign('user_id')->references('id')->on('users')->onDelete('cascade');
        });

        Schema::create('kyven_billing_orders', function (Blueprint $table): void {
            $table->bigIncrements('id');
            $table->uuid('uuid')->unique();
            $table->unsignedInteger('user_id')->nullable();
            $table->unsignedBigInteger('plan_id')->nullable();
            $table->unsignedInteger('server_id')->nullable();
            $table->string('kind', 32);
            $table->string('status', 32)->default('pending');
            $table->string('description', 191)->nullable();
            $table->decimal('amount', 14, 2);
            $table->char('currency', 3)->default('USD');
            $table->string('payment_provider', 24)->nullable();
            $table->string('provider_reference', 191)->nullable();
            $table->string('idempotency_key', 191)->nullable()->unique();
            $table->json('metadata')->nullable();
            $table->timestamp('paid_at')->nullable();
            $table->timestamp('provisioned_at')->nullable();
            $table->text('provisioning_error')->nullable();
            $table->timestamps();

            $table->index(['user_id', 'status']);
            $table->index(['kind', 'status']);
            $table->foreign('user_id')->references('id')->on('users')->onDelete('set null');
            $table->foreign('plan_id')->references('id')->on('kyven_billing_plans')->onDelete('set null');
            $table->foreign('server_id')->references('id')->on('servers')->onDelete('set null');
        });

        Schema::create('kyven_billing_invoices', function (Blueprint $table): void {
            $table->bigIncrements('id');
            $table->unsignedBigInteger('order_id');
            $table->unsignedInteger('user_id')->nullable();
            $table->string('invoice_number', 48)->unique();
            $table->string('status', 24)->default('pending');
            $table->char('currency', 3)->default('USD');
            $table->decimal('subtotal', 14, 2);
            $table->decimal('tax_amount', 14, 2)->default(0);
            $table->decimal('total', 14, 2);
            $table->json('line_items')->nullable();
            $table->timestamp('issued_at')->nullable();
            $table->timestamp('due_at')->nullable();
            $table->timestamp('paid_at')->nullable();
            $table->timestamps();

            $table->index(['user_id', 'status']);
            $table->foreign('order_id')->references('id')->on('kyven_billing_orders')->onDelete('cascade');
            $table->foreign('user_id')->references('id')->on('users')->onDelete('set null');
        });

        Schema::create('kyven_billing_wallet_transactions', function (Blueprint $table): void {
            $table->bigIncrements('id');
            $table->unsignedBigInteger('wallet_id');
            $table->string('direction', 8);
            $table->decimal('amount', 14, 2);
            $table->decimal('balance_after', 14, 2);
            $table->char('currency', 3)->default('USD');
            $table->string('source', 32);
            $table->string('reference', 191)->nullable();
            $table->string('idempotency_key', 191)->unique();
            $table->string('description', 191)->nullable();
            $table->json('metadata')->nullable();
            $table->timestamp('created_at')->useCurrent();

            $table->index(['wallet_id', 'created_at']);
            $table->foreign('wallet_id')->references('id')->on('kyven_billing_wallets')->onDelete('cascade');
        });

        Schema::create('kyven_billing_payments', function (Blueprint $table): void {
            $table->bigIncrements('id');
            $table->unsignedBigInteger('order_id');
            $table->string('provider', 24);
            $table->string('status', 24)->default('created');
            $table->string('provider_order_id', 191)->nullable();
            $table->string('provider_payment_id', 191)->nullable();
            $table->string('provider_subscription_id', 191)->nullable();
            $table->text('checkout_url')->nullable();
            $table->decimal('amount', 14, 2);
            $table->char('currency', 3)->default('USD');
            $table->json('metadata')->nullable();
            $table->timestamp('paid_at')->nullable();
            $table->timestamps();

            $table->index(['order_id', 'status']);
            $table->unique(['provider', 'provider_payment_id']);
            $table->unique(['provider', 'provider_order_id']);
            $table->foreign('order_id')->references('id')->on('kyven_billing_orders')->onDelete('cascade');
        });

        Schema::create('kyven_billing_subscriptions', function (Blueprint $table): void {
            $table->bigIncrements('id');
            $table->uuid('uuid')->unique();
            $table->unsignedInteger('user_id')->nullable();
            $table->unsignedInteger('server_id')->nullable();
            $table->unsignedBigInteger('plan_id')->nullable();
            $table->unsignedBigInteger('initial_order_id')->nullable();
            $table->string('renewal_mode', 24);
            $table->string('gateway_provider', 24)->nullable();
            $table->string('external_subscription_id', 191)->nullable();
            $table->string('status', 24)->default('pending');
            $table->timestamp('current_period_start_at')->nullable();
            $table->timestamp('current_period_end_at')->nullable();
            $table->timestamp('next_billing_at')->nullable();
            $table->timestamp('grace_until')->nullable();
            $table->timestamp('billing_suspended_at')->nullable();
            $table->boolean('cancel_at_period_end')->default(false);
            $table->json('metadata')->nullable();
            $table->timestamps();

            $table->index(['status', 'next_billing_at']);
            $table->index(['user_id', 'status']);
            $table->unique(['gateway_provider', 'external_subscription_id'], 'kyven_billing_subscriptions_provider_external_unique');
            $table->foreign('user_id')->references('id')->on('users')->onDelete('set null');
            $table->foreign('server_id')->references('id')->on('servers')->onDelete('set null');
            $table->foreign('plan_id')->references('id')->on('kyven_billing_plans')->onDelete('set null');
            $table->foreign('initial_order_id')->references('id')->on('kyven_billing_orders')->onDelete('set null');
        });

        Schema::create('kyven_billing_webhook_events', function (Blueprint $table): void {
            $table->bigIncrements('id');
            $table->string('provider', 24);
            $table->string('provider_event_id', 191);
            $table->string('event_type', 80)->nullable();
            $table->string('payload_hash', 64);
            $table->string('status', 16)->default('processing');
            $table->timestamp('processed_at')->nullable();
            $table->timestamps();

            $table->unique(['provider', 'provider_event_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('kyven_billing_webhook_events');
        Schema::dropIfExists('kyven_billing_subscriptions');
        Schema::dropIfExists('kyven_billing_payments');
        Schema::dropIfExists('kyven_billing_wallet_transactions');
        Schema::dropIfExists('kyven_billing_invoices');
        Schema::dropIfExists('kyven_billing_orders');
        Schema::dropIfExists('kyven_billing_wallets');
        Schema::dropIfExists('kyven_billing_plans');
    }
};
