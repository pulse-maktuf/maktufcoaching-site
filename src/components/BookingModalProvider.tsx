"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import TidyCalEmbed from "./TidyCalEmbed";
import { pricingPlans, tidyCalPath } from "@/lib/data";

type BookingTarget = { title: string; path: string; bookingUrl: string };

const BookingContext = createContext<(target: BookingTarget) => void>(() => {});

export function useBooking() {
  return useContext(BookingContext);
}

export default function BookingModalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [active, setActive] = useState<BookingTarget | null>(null);
  const [justBooked, setJustBooked] = useState(false);
  // TidyCal's embed script only scans the page for `.tidycal-embed` divs once,
  // when it first loads — it doesn't pick up ones added later. So the modal
  // itself stays permanently mounted (shown/hidden via opacity + pointer
  // events, never unmounted by AnimatePresence), and every plan's embed div
  // mounts once, the first time any booking opens, and is just shown/hidden
  // after that instead of being torn down. That's what let the first booking
  // work but broke every one after it.
  const [embedsReady, setEmbedsReady] = useState(false);

  const open = useCallback((target: BookingTarget) => {
    setJustBooked(false);
    setActive(target);
    setEmbedsReady(true);
  }, []);
  const close = useCallback(() => setActive(null), []);

  useEffect(() => {
    function onMessage(e: MessageEvent) {
      if (e.origin !== "https://tidycal.com") return;
      if (e.data?.event === "bookingComplete") {
        setJustBooked(true);
      }
    }
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  useEffect(() => {
    const original = document.body.style.overflow;
    document.body.style.overflow = active ? "hidden" : original;
    return () => {
      document.body.style.overflow = original;
    };
  }, [active]);

  const isOpen = !!active;

  return (
    <BookingContext.Provider value={open}>
      {children}

      <motion.div
        className="fixed inset-0 z-[100] flex items-center justify-center p-4"
        initial={false}
        animate={{ opacity: isOpen ? 1 : 0 }}
        transition={{ duration: 0.22 }}
        style={{ pointerEvents: isOpen ? "auto" : "none" }}
      >
        <div
          className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          onClick={close}
        />
        <motion.div
          initial={false}
          animate={{
            opacity: isOpen ? 1 : 0,
            scale: isOpen ? 1 : 0.95,
            y: isOpen ? 0 : 16,
          }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-surface ring-1 ring-white/10 sm:max-h-[85vh] lg:max-w-4xl"
        >
          <div className="flex items-center justify-between border-b border-white/5 px-5 py-4">
            <h3 className="font-heading font-semibold">{active?.title}</h3>
            <div className="flex items-center gap-3">
              <a
                href={active?.bookingUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 text-xs text-muted hover:text-accent"
              >
                Open in new tab <ExternalLink size={12} />
              </a>
              <button
                onClick={close}
                aria-label="Close booking"
                className="text-muted transition-colors hover:text-foreground"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            {justBooked && (
              <div className="flex flex-col items-center justify-center gap-2 px-6 py-16 text-center">
                <p className="font-heading text-xl font-semibold text-accent">
                  Session booked!
                </p>
                <p className="text-sm text-muted">
                  Check your email for the confirmation and calendar invite.
                </p>
                <button
                  onClick={close}
                  className="mt-4 inline-flex items-center rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-white hover:bg-accent-dim"
                >
                  Close
                </button>
              </div>
            )}
            {embedsReady && (
              <div className={`p-3 sm:p-5 ${justBooked ? "hidden" : ""}`}>
                {pricingPlans.map((plan) => {
                  const path = tidyCalPath(plan.bookingUrl);
                  return (
                    <div
                      key={path}
                      className={path === active?.path ? "" : "hidden"}
                    >
                      <TidyCalEmbed path={path} />
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </BookingContext.Provider>
  );
}
