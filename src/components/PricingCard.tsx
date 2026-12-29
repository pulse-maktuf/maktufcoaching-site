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
      <div className="relative aspect-[12/5] w-full overflow-hidden bg-surface-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={plan.image}
          alt=""
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-heading text-base font-semibold leading-snug">
          {plan.title} {plan.emoji}
        </h3>
        <p className="mt-1 line-clamp-2 flex-1 text-sm text-muted">
          {plan.description}
        </p>

        {/* Full size by default (mobile single-column and lg+ two-column both
            have room). Only the cramped sm–lg range, where the grid has gone
            to 2 narrow columns but there isn't much width yet, shrinks down. */}
        <div className="mt-4 flex items-center justify-between gap-3 sm:max-lg:gap-2">
          <span className="inline-flex shrink-0 items-center justify-center rounded-full bg-accent px-6 py-2.5 text-lg font-semibold whitespace-nowrap text-white transition-all group-hover:bg-accent-dim sm:max-lg:px-4 sm:max-lg:py-2 sm:max-lg:text-sm">
            BOOK NOW
          </span>
          <div className="flex items-center gap-1.5 text-base sm:max-lg:gap-1 sm:max-lg:text-xs">
            <Star size={16} className="fill-yellow-400 text-yellow-400 sm:max-lg:hidden" />
            <Star size={13} className="hidden fill-yellow-400 text-yellow-400 sm:max-lg:block" />
            <span className="font-semibold text-foreground">
              {plan.rating.toFixed(1)}
            </span>
            <span className="text-muted">({plan.reviews})</span>
          </div>
          <div className="text-right">
            <div className="text-sm text-muted sm:max-lg:text-xs">{plan.duration}</div>
            <div className="text-xl font-semibold whitespace-nowrap text-foreground max-[400px]:text-base sm:max-lg:text-base">
              {plan.price}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
