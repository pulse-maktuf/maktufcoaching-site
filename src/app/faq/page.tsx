import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import MouseGlow from "@/components/MouseGlow";
import FaqAccordion from "@/components/FaqAccordion";
import { siteConfig } from "@/lib/data";

export const metadata: Metadata = {
  title: "FAQ | MaktufCoaching",
  description: "Answers to common questions about booking and coaching sessions with Coach Maktuf.",
};

export default function FaqPage() {
  return (
    <>
      <MouseGlow intensity={0.035} maskStart={55} maskEnd={95}>
      <section className="mx-auto max-w-3xl px-6 py-16 text-center sm:py-24">
        <Reveal>
          <p className="text-sm font-semibold tracking-[0.2em] text-accent">
            SUPPORT
          </p>
          <h1 className="font-heading mt-4 text-4xl font-bold sm:text-5xl">
            FAQ
          </h1>
        </Reveal>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-20">
        <Reveal delay={0.1}>
          <FaqAccordion />
        </Reveal>
      </section>
      </MouseGlow>

      <section className="border-t border-white/5 bg-surface/40 py-20 text-center">
        <div className="mx-auto max-w-xl px-6">
          <Reveal>
            <p className="text-sm font-semibold tracking-[0.2em] text-accent">
              CONTACT MAKTUF
            </p>
            <h2 className="font-heading mt-3 text-3xl font-bold sm:text-4xl">
              Still Have Questions?
            </h2>
            <p className="mt-4 text-muted">
              If your answer isn&apos;t here, reach out directly. Maktuf is
              active in the community and ready to help.
            </p>
            <a
              href={siteConfig.discordUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-white transition-transform duration-200 hover:scale-105 hover:bg-accent-dim active:scale-95"
            >
              Join My Discord Server
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
