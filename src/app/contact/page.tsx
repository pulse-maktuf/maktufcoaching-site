import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import MouseGlow from "@/components/MouseGlow";
import { DiscordIcon } from "@/components/BrandIcons";
import { siteConfig } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact | MaktufCoaching",
  description: "Get in touch with Coach Maktuf through Discord for coaching inquiries, partnerships, or support.",
};

export default function ContactPage() {
  return (
    <MouseGlow intensity={0.06} maskStart={60} maskEnd={100}>
    <section className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-6 py-20 text-center">
      <Reveal>
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-surface text-accent ring-1 ring-white/5">
          <DiscordIcon size={30} />
        </div>
        <p className="mt-6 text-sm font-semibold tracking-[0.2em] text-accent">
          CONNECT WITH MAKTUF
        </p>
        <h1 className="font-heading mt-3 text-4xl font-bold sm:text-5xl">
          Send me a direct
          <br />
          message on <span className="text-discord">DISCORD</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-muted">
          For any custom coaching inquiries, community discussions,
          partnership opportunities, or even payment trouble, please join my{" "}
          <strong className="font-semibold text-foreground">
            Discord server
          </strong>{" "}
          and then{" "}
          <strong className="font-semibold text-foreground">
            message me directly
          </strong>{" "}
          (I only receive direct messages from people inside my server).
        </p>
        <p className="mt-2 text-sm text-muted">
          Maktuf aims for a 24-hour response.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4">
          <a
            href={siteConfig.discordProfileUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full bg-discord px-10 py-5 text-base font-semibold text-white transition-transform duration-200 hover:scale-105 hover:bg-discord-dark active:scale-95"
          >
            <DiscordIcon size={20} />
            Send Me a Direct Message
          </a>

          <a
            href={siteConfig.discordUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-background transition-transform duration-200 hover:scale-105 active:scale-95"
          >
            <DiscordIcon size={14} />
            Join My Server
          </a>
        </div>
      </Reveal>
    </section>
    </MouseGlow>
  );
}
