import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import PricingCard from "@/components/PricingCard";
import { coachingSteps } from "@/lib/data";
import { getPricingPlans } from "@/lib/tidycal-sync";

export const metadata: Metadata = {
  title: "Coaching | MaktufCoaching",
  description:
    "Fully systematized Rocket League coaching for all ranks — gameplay analysis, instant feedback, and a personalized training plan.",
};

export default async function CoachingPage() {
  const pricingPlans = await getPricingPlans();

  return (
    <>
      <section className="mx-auto max-w-5xl px-6 py-16 sm:py-24">
        <Reveal className="text-center">
          <p className="text-sm font-semibold tracking-[0.2em] text-accent">
            YOUR SESSION
          </p>
          <h1 className="font-heading mt-4 text-4xl font-bold leading-tight sm:text-5xl">
            Fully Systematized Coaching for <span className="text-accent">All Ranks!!!</span>
          </h1>
        </Reveal>

        <div className="relative mt-16 grid gap-10 md:grid-cols-3">
          <div className="absolute left-0 right-0 top-6 hidden h-px bg-white/10 md:block" />
          {coachingSteps.map((step, i) => (
            <Reveal
              key={step.number}
              delay={i * 0.1}
              className="group/step relative cursor-default transition-transform duration-300 ease-out hover:-translate-y-1"
            >
              <span className="font-heading relative z-10 grid h-12 w-12 place-items-center rounded-full bg-accent text-lg font-bold text-white transition-transform duration-300 group-hover/step:scale-110">
                {step.number}
              </span>
              <h3 className="font-heading mt-5 text-xl font-semibold">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-muted">{step.description}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="coaching-sessions" className="border-t border-white/5 bg-surface/40 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal className="text-center">
            <p className="text-sm font-semibold tracking-[0.2em] text-accent">
              1-ON-1 COACHING
            </p>
            <h2 className="font-heading mt-3 text-4xl font-bold sm:text-5xl">
              Master Your Mechanics
            </h2>
            <p className="mt-4 text-muted">Book a session with me now!</p>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {pricingPlans.map((plan, i) => (
              <Reveal key={plan.slug} delay={i * 0.08}>
                <PricingCard plan={plan} />
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-14 text-center">
            <Link
              href="/contact"
              className="inline-flex items-center rounded-full border border-white/15 px-7 py-3.5 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
            >
              Have a custom request? Get in touch
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
