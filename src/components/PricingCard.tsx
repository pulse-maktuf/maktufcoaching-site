"use client";

import { Star } from "lucide-react";
import { tidyCalPath, type PricingPlan } from "@/lib/data";
import { useBooking } from "@/components/BookingModalProvider";

export default function PricingCard({ plan }: { plan: PricingPlan }) {
  const openBooking = useBooking();

  const book = () =>
    openBooking({
      title: plan.title,
      path: tidyCalPath(plan.bookingUrl),
      bookingUrl: plan.bookingUrl,
    });

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={book}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          book();
        }
      }}
      className="group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-xl bg-surface ring-1 ring-white/5 transition-all duration-300 hover:-translate-y-1.5 hover:ring-accent/40 hover:shadow-xl hover:shadow-accent/10"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={plan.image}
          alt=""
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-heading line-clamp-2 min-h-[2.75rem] text-base font-semibold leading-snug">
          {plan.title} {plan.emoji}
        </h3>
        <p className="mt-2 line-clamp-2 min-h-[2.5rem] flex-1 text-sm text-muted">
          {plan.description}
        </p>

        <div className="mt-4 flex items-center justify-between gap-3">
          <span className="inline-flex items-center justify-center rounded-full bg-accent px-5 py-2 text-sm font-semibold text-white transition-all group-hover:bg-accent-dim">
            BOOK NOW
          </span>
          <div className="flex items-center gap-1 text-sm">
            <Star size={13} className="fill-yellow-400 text-yellow-400" />
            <span className="font-semibold text-foreground">
              {plan.rating.toFixed(1)}
            </span>
            <span className="text-muted">({plan.reviews})</span>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between text-sm text-muted">
          <span>{plan.duration}</span>
          <span className="text-base font-semibold text-foreground">
            {plan.price}
          </span>
        </div>
      </div>
    </div>
  );
}
