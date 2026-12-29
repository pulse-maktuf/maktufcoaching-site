"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import TidyCalEmbed from "./TidyCalEmbed";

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

  const open = useCallback((target: BookingTarget) => {
    setJustBooked(false);
    setActive(target);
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

  return (
    <BookingContext.Provider value={open}>
      {children}
      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-surface ring-1 ring-white/10"
            >
              <div className="flex items-center justify-between border-b border-white/5 px-5 py-4">
                <h3 className="font-heading font-semibold">{active.title}</h3>
                <div className="flex items-center gap-3">
                  <a
                    href={active.bookingUrl}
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
                {justBooked ? (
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
                ) : (
                  <div className="p-3 sm:p-5">
                    <TidyCalEmbed path={active.path} />
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </BookingContext.Provider>
  );
}
