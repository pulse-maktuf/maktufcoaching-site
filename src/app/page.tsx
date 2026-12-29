import Link from "next/link";
import {
  Activity,
  Aperture,
  Award,
  Film,
  Target,
  Users,
  Zap,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import Bold from "@/components/Bold";
import MouseGlow from "@/components/MouseGlow";
import PricingCard from "@/components/PricingCard";
import StatCounter from "@/components/StatCounter";
import TestimonialCarousel from "@/components/TestimonialCarousel";
import { pillars, processSteps, stats } from "@/lib/data";
import { getPricingPlans } from "@/lib/tidycal-sync";

const statIcons = { activity: Activity, users: Users, award: Award };
const pillarIcons = { target: Target, zap: Zap, aperture: Aperture, film: Film };

export default async function Home() {
  const pricingPlans = await getPricingPlans();

  return (
    <>
      {/* Hero + Pricing share a mouse-following glow that fades out partway down */}
      <MouseGlow>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(242,59,59,0.12),_transparent_60%)]" />
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 sm:py-24 lg:grid-cols-2">
          <Reveal>
            <Link
              href="/about-coach-maktuf"
              className="group/emblem relative mx-auto block aspect-square w-full max-w-sm cursor-default"
            >
              <div className="absolute inset-0 rounded-full bg-accent/20 blur-3xl transition-all duration-500 animate-pulse group-hover/emblem:bg-accent/30 group-hover/emblem:blur-[60px]" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/hero-emblem.webp"
                alt="Pulse Clan emblem"
                className="relative h-full w-full rounded-3xl object-cover shadow-2xl shadow-accent/20 transition-transform duration-500 group-hover/emblem:scale-[1.03]"
              />
            </Link>
          </Reveal>

          <div>
            <Reveal delay={0.05}>
              <p className="text-sm font-semibold tracking-[0.15em] text-accent">
                ELITE ROCKET LEAGUE COACHING
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="font-heading mt-4 break-words text-4xl font-semibold leading-[1.05] text-balance sm:text-6xl lg:text-7xl">
                <span className="text-accent">SYSTEMATIC</span> Coaching.
                <br />
                <span className="text-accent">PRO</span> Coach.
              </h1>
            </Reveal>
            <Reveal delay={0.18}>
              <p className="mt-6 max-w-xl text-lg text-muted">
                Unlock full car control and execution. Maktuf translates{" "}
                <strong className="text-foreground">
                  10,000 hours of insight
                </strong>{" "}
                into systematic mechanical breakdown and{" "}
                <strong className="text-foreground">
                  targeted training routines.
                </strong>
              </p>
            </Reveal>
            <Reveal delay={0.26}>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="#coaching-sessions"
                  className="inline-flex items-center rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-white transition-transform duration-200 hover:scale-105 hover:bg-accent-dim active:scale-95"
                >
                  Book a Session
                </Link>
                <Link
                  href="/about-coach-maktuf"
                  className="inline-flex items-center rounded-full border border-white/15 px-7 py-3.5 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
                >
                  Meet Coach Maktuf
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="coaching-sessions" className="mx-auto max-w-6xl px-6 py-20">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl font-bold sm:text-4xl">
            Book a Session
          </h2>
          <p className="mt-4 text-muted">
            Pick the package that fits where you&apos;re at — every session is
            built around your gameplay, not a script.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {pricingPlans.map((plan, i) => (
            <Reveal key={plan.slug} delay={i * 0.08}>
              <PricingCard plan={plan} />
            </Reveal>
          ))}
        </div>
      </section>
      </MouseGlow>

      {/* Stats */}
      <section className="border-y border-white/5 bg-surface/40 py-20">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <Reveal>
            <p className="text-sm font-semibold tracking-[0.2em] text-accent">
              BY THE NUMBERS
            </p>
            <h2 className="font-heading mt-3 text-4xl font-bold sm:text-5xl">
              Proven Precision
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-10 sm:grid-cols-3">
            {stats.map((stat, i) => {
              const Icon = statIcons[stat.icon as keyof typeof statIcons];
              return (
                <Reveal key={stat.label} delay={i * 0.1}>
                  <Icon className="mx-auto text-accent" size={28} />
                  <p className="font-heading mt-3 text-4xl font-bold sm:text-5xl">
                    <StatCounter value={stat.value} />
                  </p>
                  <p className="mt-2 text-sm text-muted">{stat.label}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <Reveal>
          <TestimonialCarousel />
        </Reveal>
      </section>

      {/* Core Pillars */}
      <section className="border-t border-white/5 bg-surface/40 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <p className="text-sm font-semibold tracking-[0.2em] text-accent">
              CORE PILLARS
            </p>
            <h2 className="font-heading mt-3 max-w-xl text-4xl font-bold sm:text-5xl">
              Targeted Training Focus
            </h2>
            <p className="mt-4 max-w-xl text-muted">
              I break down your gameplay to build foundational car control
              and advanced execution.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((pillar, i) => {
              const Icon = pillarIcons[pillar.icon as keyof typeof pillarIcons];
              return (
                <Reveal key={pillar.title} delay={i * 0.08}>
                  <div className="h-full rounded-2xl bg-surface p-6 ring-1 ring-white/5 transition-colors hover:ring-accent/30">
                    <div className="grid h-11 w-11 place-items-center rounded-xl bg-surface-2 text-accent">
                      <Icon size={20} />
                    </div>
                    <h3 className="font-heading mt-5 text-lg font-semibold">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted">
                      <Bold text={pillar.description} boldClassName="font-semibold text-foreground" />
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <Reveal className="text-center">
          <p className="text-sm font-semibold tracking-[0.2em] text-accent">
            MY PROCESS
          </p>
          <h2 className="font-heading mt-3 text-4xl font-bold sm:text-5xl">
            Systematic Skill Training
          </h2>
        </Reveal>

        <div className="relative mt-14 grid gap-10 md:grid-cols-3">
          <div className="absolute left-0 right-0 top-6 hidden h-px bg-white/10 md:block" />
          {processSteps.map((step, i) => (
            <Reveal key={step.number} delay={i * 0.1} className="relative">
              <span className="font-heading relative z-10 grid h-12 w-12 place-items-center rounded-full bg-accent text-lg font-bold text-white">
                {step.number}
              </span>
              <h3 className="font-heading mt-5 text-xl font-semibold">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-muted">{step.description}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14 text-center">
          <Link
            href="#coaching-sessions"
            className="inline-flex items-center rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-white transition-transform duration-200 hover:scale-105 hover:bg-accent-dim active:scale-95"
          >
            Book a Coaching Session
          </Link>
        </Reveal>
      </section>

      {/* CTA */}
      <section className="bg-cream py-20 text-center text-background">
        <div className="mx-auto max-w-2xl px-6">
          <Reveal>
            <h2 className="font-heading text-3xl font-bold sm:text-4xl">
              Ready to Elevate Your Game?
            </h2>
            <p className="mt-4 text-background/70">
              Fix mechanical flaws and unlock your full potential with
              Maktuf&apos;s precision coaching.
            </p>
            <Link
              href="#coaching-sessions"
              className="mt-8 inline-flex items-center rounded-full bg-background px-7 py-3.5 text-sm font-semibold text-foreground transition-transform duration-200 hover:scale-105 active:scale-95"
            >
              Book a Coaching Session
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
