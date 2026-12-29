import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { DiscordIcon } from "@/components/BrandIcons";
import { siteConfig } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact | MaktufCoaching",
  description: "Get in touch with Coach Maktuf through Discord for coaching inquiries, partnerships, or support.",
};

export default function ContactPage() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-6 py-20 text-center">
      <Reveal>
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-surface text-accent ring-1 ring-white/5">
          <DiscordIcon size={30} />
        </div>
        <p className="mt-6 text-sm font-semibold tracking-[0.2em] text-accent">
          CONNECT WITH MAKTUF
        </p>
        <h1 className="font-heading mt-3 text-4xl font-bold sm:text-5xl">
          Send me a direct message on <span className="text-accent">DISCORD</span>
        </h1>
        <p className="mt-6 text-muted">
          For any custom coaching inquiries, community discussions,
          partnership opportunities, or even payment trouble, please join my
          discord server and then message me directly (I only receive direct
          messages from people inside my server).
        </p>
        <p className="mt-2 text-sm text-muted">
          Maktuf aims for a 24-hour response.
        </p>

        <a
          href={siteConfig.discordUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-10 inline-flex items-center gap-2 rounded-full bg-accent px-8 py-4 text-sm font-semibold text-white transition-transform duration-200 hover:scale-105 hover:bg-accent-dim active:scale-95"
        >
          <DiscordIcon size={18} />
          Send Me a Direct Message
        </a>
      </Reveal>
    </section>
  );
}
