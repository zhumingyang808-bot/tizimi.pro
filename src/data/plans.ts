import { BRANDS, type BillingCycle, type PlanItem } from './brands';

export interface UnifiedPlanRow extends PlanItem {
  brandName: string;
  brandSlug: string;
  brandRank: number;
  brandFeatured: boolean;
  registerUrl: string;
  coupon: string | null;
  costPerGb: number | null;
}

export const ALL_PLANS: UnifiedPlanRow[] = BRANDS.flatMap((brand) => {
  const ordered: PlanItem[] = [
    ...brand.monthlyPlans,
    ...brand.yearlyPlans,
    ...brand.oneTimePlans,
  ];
  return ordered.map((plan) => {
    const costPerGb =
      plan.trafficGb && plan.trafficGb > 0
        ? Number(
            (
              (plan.cycle === 'yearly' ? plan.price / 12 : plan.price) /
              plan.trafficGb
            ).toFixed(3)
          )
        : null;

    return {
      ...plan,
      brandName: brand.name,
      brandSlug: brand.slug,
      brandRank: brand.rank,
      brandFeatured: brand.featured,
      registerUrl: brand.registerUrl,
      coupon: brand.coupon,
      costPerGb,
    };
  });
});

export function getPlansByCycle(cycle: BillingCycle): UnifiedPlanRow[] {
  return ALL_PLANS.filter((p) => p.cycle === cycle);
}

export const CYCLE_LABELS: Record<BillingCycle, string> = {
  monthly: '月付套餐',
  yearly: '年付套餐',
  oneTime: '一次性不限时',
  other: '特殊定制',
};
