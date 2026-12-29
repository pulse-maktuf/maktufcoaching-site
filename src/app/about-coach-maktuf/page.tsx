import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import Bold from "@/components/Bold";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import { about } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Coach Maktuf | MaktufCoaching",
  description:
    "Professional freestyler for the Pulse Clan with 10,000+ hours in Rocket League and 1,000+ hours coaching.",
};

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={about.heroImage}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-background/80" />
        <div className="relative mx-auto max-w-3xl px-6 py-16 text-center sm:py-24">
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
                <p>
                  <Bold text={p} boldClassName="font-semibold text-foreground" />
                </p>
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
        </div>
      </section>

      <section className="border-y border-white/5 bg-surface/40 py-20">
        <div className="mx-auto grid max-w-5xl items-center gap-10 px-6 lg:grid-cols-2">
          <Reveal>
            <YouTubeEmbed
              videoId={about.journeyVideoId}
              title="See Coach Maktuf's level of play"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-sm font-semibold tracking-[0.2em] text-accent">
              {about.journeyEyebrow.toUpperCase()}
            </p>
            <h2 className="font-heading mt-3 text-3xl font-bold sm:text-4xl">
              {about.journeyHeading}
            </h2>
            <p className="mt-4 text-muted">{about.journeyBody}</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-cream py-20 text-center text-background">
        <div className="mx-auto max-w-3xl px-6">
          <Reveal>
            <p className="text-sm font-semibold tracking-[0.2em] text-background/50">
              {about.beliefHeading.toUpperCase()}
            </p>
          </Reveal>

          <div className="mt-8 space-y-10">
            {about.beliefHeadlines.map((headline, i) => (
              <Reveal key={headline} delay={0.1 + i * 0.1}>
                <p className="font-heading mx-auto max-w-2xl text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl">
                  <Bold text={headline} />
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.3}>
            <div className="mx-auto mt-10 max-w-xl space-y-0.5 text-sm leading-snug text-background/60">
              {about.beliefNotes.map((note) => (
                <p key={note}>{note}</p>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-20 text-center">
        <div className="mx-auto max-w-2xl px-6">
          <Reveal>
            <h2 className="font-heading text-3xl font-bold sm:text-4xl">
              {about.closingHeading}
            </h2>
            <p className="mt-4 text-muted">{about.closingBody}</p>
            <Link
              href="/#coaching-sessions"
              className="mt-8 inline-flex items-center rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-white transition-transform duration-200 hover:scale-105 hover:bg-accent-dim active:scale-95"
            >
              Book a Session with Coach Maktuf
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
