<?php

namespace Pterodactyl\Services\Billing;

use Illuminate\Support\Carbon;
use Pterodactyl\Models\KyvenBillingPlan;

class BillingPeriod
{
    public static function add(Carbon $date, KyvenBillingPlan $plan, ?string $provider = null): Carbon
    {
        $next = $date->copy();
        if ($provider === 'nowpayments') {
            return $next->addDays(self::nowPaymentsIntervalDays($plan));
        }

        $interval = max(1, (int) $plan->billing_interval);
        return match ($plan->billing_unit) {
            'day' => $next->addDays($interval),
            'week' => $next->addWeeks($interval),
            'year' => $next->addYearsNoOverflow($interval),
            default => $next->addMonthsNoOverflow($interval),
        };
    }

    public static function nowPaymentsIntervalDays(KyvenBillingPlan $plan): int
    {
        if ((int) $plan->billing_interval !== 1) {
            throw new \RuntimeException('NOWPayments recurring plans are currently limited to one day, one week, one month, or one year.');
        }

        return match ($plan->billing_unit) {
            'day' => 1,
            'week' => 7,
            'month' => 30,
            'year' => 365,
            default => throw new \RuntimeException('This billing period is not supported by NOWPayments recurring plans.'),
        };
    }

    public static function razorpayPeriod(KyvenBillingPlan $plan): array
    {
        $period = match ($plan->billing_unit) {
            'day' => 'daily',
            'week' => 'weekly',
            'year' => 'yearly',
            default => 'monthly',
        };

        return [$period, max(1, (int) $plan->billing_interval)];
    }

    public static function razorpayTotalCount(KyvenBillingPlan $plan): int
    {
        [$period, $interval] = self::razorpayPeriod($plan);
        $cyclesPerCentury = match ($period) {
            'daily' => 36500,
            'weekly' => 5200,
            'yearly' => 100,
            default => 1200,
        };

        return max(1, min(100000, (int) floor($cyclesPerCentury / $interval)));
    }
}
