"use client";

import { Star } from "lucide-react";
import { tidyCalPath, type PricingPlan } from "@/lib/data";
import { useBooking } from "@/components/BookingModalProvider";

export default function PricingCard({ plan }: { plan: PricingPlan }) {
  const openBooking = useBooking();

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl bg-surface ring-1 ring-white/5 transition-all duration-300 hover:-translate-y-2 hover:ring-accent/40 hover:shadow-2xl hover:shadow-accent/10">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={plan.image}
          alt=""
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-heading text-lg font-semibold">
          {plan.title} {plan.emoji}
        </h3>
        <p className="mt-2 flex-1 text-sm text-muted">{plan.description}</p>

        <div className="mt-5 flex items-center justify-between">
          <button
            type="button"
            onClick={() =>
              openBooking({
                title: plan.title,
                path: tidyCalPath(plan.bookingUrl),
                bookingUrl: plan.bookingUrl,
              })
            }
            className="inline-flex items-center justify-center rounded-full bg-accent px-5 py-2 text-sm font-semibold text-white transition-all hover:bg-accent-dim hover:scale-105 active:scale-95"
          >
            BOOK NOW
          </button>
          <div className="flex items-center gap-1 text-sm">
            <Star size={14} className="fill-yellow-400 text-yellow-400" />
            <span className="font-semibold">{plan.rating.toFixed(1)}</span>
            <span className="text-muted">({plan.reviews})</span>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between text-sm text-muted">
          <span>{plan.duration}</span>
          <span>
            US <span className="font-semibold text-foreground">{plan.price.replace("US ", "")}</span>
          </span>
        </div>
      </div>
    </div>
  );
}
