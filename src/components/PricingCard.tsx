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
      className="group relative flex cursor-pointer flex-col overflow-hidden rounded-xl bg-surface ring-1 ring-white/5 transition-all duration-300 hover:-translate-y-1.5 hover:ring-accent/40 hover:shadow-xl hover:shadow-accent/10"
    >
      <div className="aspect-[16/10] w-full overflow-hidden bg-surface-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={plan.image}
          alt=""
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-heading text-sm font-semibold leading-snug">
          {plan.title} {plan.emoji}
        </h3>
        <p className="mt-1.5 line-clamp-2 flex-1 text-xs text-muted">
          {plan.description}
        </p>

        <span className="mt-3 inline-flex items-center justify-center rounded-full bg-accent py-1.5 text-xs font-semibold text-white transition-all group-hover:bg-accent-dim">
          BOOK NOW
        </span>

        <div className="mt-2.5 flex items-center justify-between text-xs text-muted">
          <div className="flex items-center gap-1">
            <Star size={12} className="fill-yellow-400 text-yellow-400" />
            <span className="font-semibold text-foreground">
              {plan.rating.toFixed(1)}
            </span>
            <span>({plan.reviews})</span>
          </div>
          <span>{plan.duration}</span>
        </div>
        <div className="mt-1 text-right text-sm font-semibold text-foreground">
          {plan.price}
        </div>
      </div>
    </div>
  );
}
