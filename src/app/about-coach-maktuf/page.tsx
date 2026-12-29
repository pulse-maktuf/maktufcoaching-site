import type { Metadata } from "next";
import Link from "next/link";
import { Quote } from "lucide-react";
import Reveal from "@/components/Reveal";
import { about } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Coach Maktuf | MaktufCoaching",
  description:
    "Professional freestyler for the Pulse Clan with 10,000+ hours in Rocket League and 1,000+ hours coaching.",
};

export default function AboutPage() {
  return (
    <>
      <section className="mx-auto max-w-3xl px-6 py-16 text-center sm:py-24">
        <Reveal>
          <p className="text-sm font-semibold tracking-[0.2em] text-accent">
            {about.eyebrow.toUpperCase()}
          </p>
          <h1 className="font-heading mt-4 text-4xl font-bold sm:text-5xl">
            {about.heading}
          </h1>
        </Reveal>

        <div className="mt-8 space-y-5 text-left text-muted sm:text-center">
          {about.bioParagraphs.map((p, i) => (
            <Reveal key={i} delay={0.1 + i * 0.08}>
              <p>{p}</p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3}>
          <Link
            href="/#coaching-sessions"
            className="mt-10 inline-flex items-center rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-white transition-transform duration-200 hover:scale-105 hover:bg-accent-dim active:scale-95"
          >
            Book a Session with Coach Maktuf
          </Link>
        </Reveal>
      </section>

      <section className="border-y border-white/5 bg-surface/40 py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <Reveal>
            <Quote className="mx-auto text-accent" size={32} />
            <p className="text-sm font-semibold tracking-[0.2em] text-accent mt-4">
              {about.journeyEyebrow.toUpperCase()}
            </p>
            <h2 className="font-heading mt-3 text-3xl font-bold sm:text-4xl">
              {about.journeyHeading}
            </h2>
            <p className="mt-4 text-muted">{about.journeyBody}</p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-20">
        <Reveal className="text-center">
          <h2 className="font-heading text-3xl font-bold sm:text-4xl">
            {about.beliefHeading}
          </h2>
        </Reveal>
        <ul className="mt-10 space-y-4">
          {about.beliefs.map((belief, i) => (
            <Reveal key={belief} delay={i * 0.06}>
              <li className="flex items-start gap-3 rounded-xl bg-surface p-4 ring-1 ring-white/5">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span className="text-foreground/90">{belief}</span>
              </li>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="bg-cream py-20 text-center text-background">
        <div className="mx-auto max-w-2xl px-6">
          <Reveal>
            <h2 className="font-heading text-3xl font-bold sm:text-4xl">
              {about.closingHeading}
            </h2>
            <p className="mt-4 text-background/70">{about.closingBody}</p>
            <Link
              href="/#coaching-sessions"
              className="mt-8 inline-flex items-center rounded-full bg-background px-7 py-3.5 text-sm font-semibold text-foreground transition-transform duration-200 hover:scale-105 active:scale-95"
            >
              Book a Session with Coach Maktuf
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
