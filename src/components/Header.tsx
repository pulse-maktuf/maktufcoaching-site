"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Gamepad2, Menu, X } from "lucide-react";
import { navLinks, siteConfig } from "@/lib/data";

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  // Session-only (no localStorage/cookies, per request): once they've seen
  // the plugin — via the button or just the nav link — stop pulsing for the
  // rest of this visit. A refresh resets it, which is fine.
  const [pluginSeen, setPluginSeen] = useState(false);
  const [showNudge, setShowNudge] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname === "/plugin") {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPluginSeen(true);
    }
  }, [pathname]);

  const handlePluginClick = () => setPluginSeen(true);

  // A one-time, subtle "it's here" callout shortly after arriving, so
  // people who come straight in looking for the plugin spot it fast.
  useEffect(() => {
    const showTimer = setTimeout(() => setShowNudge(true), 900);
    return () => clearTimeout(showTimer);
  }, []);

  useEffect(() => {
    if (!showNudge) return;
    const hideTimer = setTimeout(() => setShowNudge(false), 5000);
    return () => clearTimeout(hideTimer);
  }, [showNudge]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "bg-background/80 backdrop-blur-md border-b border-white/5"
          : "bg-background border-b border-transparent"
      }`}
    >
      <p className="bg-white py-1.5 text-center text-[11px] font-semibold tracking-[0.2em] text-background">
        {siteConfig.eyebrow}
      </p>
      <div className="mx-auto max-w-6xl px-6 flex items-center justify-between h-24">
        <Link href="/" className="flex items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo-wordmark.webp" alt="Coach Maktuf" className="h-11 w-auto" />
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className="relative text-sm font-medium text-foreground/80 hover:text-foreground transition-colors py-2"
              >
                {link.label}
                {active && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute left-0 right-0 -bottom-0.5 h-px bg-accent"
                    transition={{ type: "spring", stiffness: 400, damping: 35 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-4">
          <div className="relative hidden sm:block">
            <Link
              href="/plugin"
              onClick={handlePluginClick}
              className={`inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-background transition-transform duration-200 hover:scale-105 active:scale-95 ${
                pluginSeen ? "" : "pulse-ring"
              }`}
            >
              <Gamepad2 size={15} />
              Download Maktuf&apos;s Plugin
            </Link>

            <AnimatePresence>
              {showNudge && !pluginSeen && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="absolute right-3 top-full z-50 mt-3 w-52 rounded-xl bg-surface px-3.5 py-2.5 text-xs font-medium leading-snug text-foreground shadow-xl ring-1 ring-white/10"
                >
                  <span className="absolute -top-1.5 right-6 h-3 w-3 rotate-45 rounded-[2px] bg-surface ring-1 ring-white/10" />
                  Looking for the plugin? You just found it.
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <button
            aria-label="Toggle menu"
            onClick={() => setMenuOpen((v) => !v)}
            className="md:hidden p-2 -mr-2 text-foreground"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden overflow-hidden border-t border-white/5 bg-background"
          >
            <div className="flex flex-col px-6 py-4 gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    pathname === link.href
                      ? "bg-surface text-foreground"
                      : "text-foreground/80 hover:bg-surface/60"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/#coaching-sessions"
                className="mt-2 inline-flex items-center justify-center rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white"
              >
                Book a Session
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
