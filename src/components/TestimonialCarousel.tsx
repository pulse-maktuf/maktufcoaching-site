"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { testimonials } from "@/lib/data";

export default function TestimonialCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: true,
  });
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    onSelect();
    emblaApi.on("select", onSelect).on("reInit", onSelect);
  }, [emblaApi, onSelect]);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="flex gap-0.5 text-yellow-400">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={16} className="fill-yellow-400" />
            ))}
          </div>
          <p className="mt-1 text-xs font-semibold tracking-[0.2em] text-muted">
            STUDENT REVIEWS
          </p>
        </div>
        <div className="flex gap-2">
          <button
            aria-label="Previous testimonial"
            onClick={() => emblaApi?.scrollPrev()}
            disabled={!canScrollPrev}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-foreground transition-colors hover:border-accent hover:text-accent disabled:opacity-30"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            aria-label="Next testimonial"
            onClick={() => emblaApi?.scrollNext()}
            disabled={!canScrollNext}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-foreground transition-colors hover:border-accent hover:text-accent disabled:opacity-30"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex -mx-3">
          {testimonials.map((t) => (
            <div
              key={t.author}
              className="min-w-0 shrink-0 grow-0 basis-full px-3 sm:basis-1/2 lg:basis-1/3"
            >
              <div className="flex h-full flex-col rounded-2xl bg-surface p-6 ring-1 ring-white/5">
                <div className="flex gap-0.5 text-yellow-400">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={14} className="fill-yellow-400" />
                  ))}
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-foreground/90">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <p className="mt-4 text-sm font-semibold text-sky-400">
                  — {t.author}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
