import type { Metadata } from "next";
import Link from "next/link";
import { Download, ExternalLink, Gamepad2 } from "lucide-react";
import Reveal from "@/components/Reveal";
import MouseGlow from "@/components/MouseGlow";
import { DiscordIcon } from "@/components/BrandIcons";
import { pluginPromo, siteConfig } from "@/lib/data";

/**
 * DRAFT — local testing only, not committed to Git yet. Mini landing page
 * for the free BakkesMod plugin bundle, linked from the header's pulsing
 * "Download Maktuf's Plugin" button and the main nav.
 */
export const metadata: Metadata = {
  title: "Free Training Plugins | MaktufCoaching",
  description: pluginPromo.description,
};

export default function PluginPage() {
  return (
    <MouseGlow intensity={0.08} maskStart={55} maskEnd={100}>
      <section className="mx-auto max-w-3xl px-6 py-20 text-center sm:py-28">
        <Reveal>
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-surface text-accent ring-1 ring-white/5">
            <Gamepad2 size={30} />
          </div>
          <p className="mt-6 flex items-center justify-center gap-2 text-sm font-semibold tracking-[0.2em] text-accent">
            {pluginPromo.eyebrow}
            {pluginPromo.comingSoon && (
              <span className="rounded-full bg-accent px-2.5 py-0.5 text-[11px] tracking-[0.15em] text-white">
                COMING SOON
              </span>
            )}
          </p>
          <h1 className="font-heading mt-3 text-4xl font-bold sm:text-5xl">
            {pluginPromo.heading} {pluginPromo.emoji}
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-muted">
            {pluginPromo.description}
          </p>

          {pluginPromo.comingSoon ? (
            <div className="mt-10 flex flex-col items-center gap-4">
              <span className="inline-flex cursor-not-allowed items-center gap-2.5 rounded-full bg-surface px-8 py-4 text-base font-semibold text-muted ring-1 ring-white/10">
                <Download size={18} />
                Coming Soon
              </span>
              <p className="max-w-sm text-xs text-muted">
                Still polishing it up (shot packs included). Check back soon,
                or join the Discord to hear the moment it&apos;s ready.
              </p>
              <a
                href={siteConfig.discordUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-2.5 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
              >
                <DiscordIcon size={14} />
                Get Notified on Discord
              </a>
            </div>
          ) : (
            <>
              <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                <a
                  href={pluginPromo.downloadUrl}
                  download
                  className="inline-flex items-center gap-2.5 rounded-full bg-accent px-8 py-4 text-base font-semibold text-white transition-transform duration-200 hover:scale-105 hover:bg-accent-dim active:scale-95"
                >
                  <Download size={18} />
                  Download for Free
                </a>
                <a
                  href={pluginPromo.bakkesmodUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-3.5 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
                >
                  Get BakkesMod First
                  <ExternalLink size={14} />
                </a>
              </div>
              <p className="mt-4 text-xs text-muted">{pluginPromo.fileNote}</p>
            </>
          )}
        </Reveal>
      </section>

      <section className="border-t border-white/5 py-16">
        <Reveal className="mx-auto max-w-2xl rounded-2xl border border-accent/30 bg-accent/5 px-6 py-10 text-center sm:px-10">
          <p className="text-sm font-semibold tracking-[0.2em] text-accent">
            {pluginPromo.partOfCoaching.eyebrow}
          </p>
          <h2 className="font-heading mt-3 text-2xl font-bold sm:text-3xl">
            {pluginPromo.partOfCoaching.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-muted sm:text-base">
            {pluginPromo.partOfCoaching.body}
          </p>
          <Link
            href={pluginPromo.partOfCoaching.ctaHref}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-white transition-transform duration-200 hover:scale-105 hover:bg-accent-dim active:scale-95"
          >
            {pluginPromo.partOfCoaching.ctaLabel}
          </Link>
        </Reveal>
      </section>

      <section className="border-t border-white/5 bg-surface/40 py-20">
        <div className="mx-auto max-w-5xl px-6">
          <Reveal className="text-center">
            <p className="text-sm font-semibold tracking-[0.2em] text-accent">
              WHAT&apos;S INSIDE
            </p>
            <h2 className="font-heading mt-3 text-3xl font-bold sm:text-4xl">
              Two Plugins, One Installer
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {pluginPromo.features.map((feature, i) => (
              <Reveal
                key={feature.title}
                delay={i * 0.08}
                className="rounded-2xl bg-surface p-6 ring-1 ring-white/5"
              >
                <h3 className="font-heading text-xl font-semibold">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm text-muted">{feature.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {!pluginPromo.comingSoon && (
        <section className="py-20">
          <div className="mx-auto max-w-5xl px-6">
            <Reveal className="text-center">
              <p className="text-sm font-semibold tracking-[0.2em] text-accent">
                GETTING STARTED
              </p>
              <h2 className="font-heading mt-3 text-3xl font-bold sm:text-4xl">
                Install in 3 Steps
              </h2>
            </Reveal>

            <div className="relative mt-16 grid gap-10 md:grid-cols-3">
              <div className="absolute left-0 right-0 top-6 hidden h-px bg-white/10 md:block" />
              {pluginPromo.steps.map((step, i) => (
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
          </div>
        </section>
      )}

      {!pluginPromo.comingSoon && (
        <section className="border-t border-white/5 py-16">
          <Reveal className="mx-auto max-w-xl px-6 text-center">
            <h2 className="font-heading text-2xl font-bold">
              Found a Bug or Have Feedback?
            </h2>
            <p className="mt-3 text-sm text-muted">
              Join the Discord and let me know — bug reports and feature ideas
              both help make the plugins better.
            </p>
            <a
              href={siteConfig.discordUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-background transition-transform duration-200 hover:scale-105 active:scale-95"
            >
              <DiscordIcon size={14} />
              Report It on Discord
            </a>
          </Reveal>
        </section>
      )}
    </MouseGlow>
  );
}
