// Server-only: pulls live price/duration from TidyCal so editing a session's
// price or length there is reflected on the site without a code change.
// Needs TIDYCAL_API_TOKEN (a TidyCal Personal Access Token) in the
// environment; with no token set, getPricingPlans() just returns the static
// data from pricingPlans below, so the site works fine either way.
import "server-only";
import { pricingPlans, type PricingPlan } from "@/lib/data";

type TidyCalBookingType = {
  url_slug: string;
  duration_minutes: number;
  price: number;
  currency_code: string;
};

async function fetchLiveBookingTypes(): Promise<TidyCalBookingType[] | null> {
  const token = process.env.TIDYCAL_API_TOKEN;
  if (!token) return null;

  try {
    const res = await fetch("https://tidycal.com/api/booking-types", {
      headers: { Authorization: `Bearer ${token}` },
      // Re-fetched at most every 30 minutes — plenty to stay under TidyCal's
      // 60 req/min limit while still picking up a price change same-day.
      next: { revalidate: 1800 },
    });
    if (!res.ok) return null;
    const json = await res.json();
    return Array.isArray(json?.data) ? json.data : null;
  } catch {
    return null;
  }
}

function formatPrice(amount: number, currencyCode: string): string {
  if (amount <= 0) return "Free";
  const hasCents = !Number.isInteger(amount);
  if (currencyCode === "USD") {
    return `US $${hasCents ? amount.toFixed(2) : amount}`;
  }
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currencyCode,
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: hasCents ? 2 : 0,
  }).format(amount);
}

function slugFromBookingUrl(bookingUrl: string) {
  return bookingUrl.split("/").filter(Boolean).pop();
}

export async function getPricingPlans(): Promise<PricingPlan[]> {
  const liveTypes = await fetchLiveBookingTypes();
  if (!liveTypes) return pricingPlans;

  return pricingPlans.map((plan) => {
    const live = liveTypes.find(
      (t) => t.url_slug === slugFromBookingUrl(plan.bookingUrl)
    );
    if (!live) return plan;

    return {
      ...plan,
      price: formatPrice(live.price, live.currency_code),
      duration:
        plan.syncDuration === false
          ? plan.duration
          : `${live.duration_minutes}min`,
    };
  });
}
