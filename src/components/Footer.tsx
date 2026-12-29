import Link from "next/link";
import { DiscordIcon, InstagramIcon, XIcon, YoutubeIcon } from "@/components/BrandIcons";
import { siteConfig } from "@/lib/data";

export default function Footer() {
  const socials = [
    { href: siteConfig.socials.discord, label: "Discord", Icon: DiscordIcon },
    { href: siteConfig.socials.youtube, label: "YouTube", Icon: YoutubeIcon },
    { href: siteConfig.socials.x, label: "X", Icon: XIcon },
    { href: siteConfig.socials.instagram, label: "Instagram", Icon: InstagramIcon },
  ];

  return (
    <footer className="border-t border-white/5 bg-background">
      <div className="mx-auto max-w-6xl px-6 py-16 grid gap-10 md:grid-cols-2">
        <div>
          <span className="block h-0.5 w-10 bg-accent mb-5" />
          <h2 className="font-heading text-3xl sm:text-4xl font-bold leading-tight">
            {siteConfig.domain}
          </h2>
          <p className="mt-4 max-w-sm text-sm text-muted">
            {siteConfig.tagline}
          </p>
        </div>

        <div className="flex flex-col md:items-end justify-between gap-6">
          <div className="md:text-right">
            <p className="text-xs font-semibold tracking-[0.2em] text-muted">
              CONTACT / SOCIALS
            </p>
            <Link
              href="/contact"
              className="mt-2 inline-block text-sm font-semibold underline underline-offset-4 decoration-accent hover:text-accent transition-colors"
            >
              JOIN DISCORD SERVER
            </Link>
          </div>

          <div className="flex items-center gap-3">
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-foreground/80 transition-all hover:border-accent hover:text-accent hover:-translate-y-0.5"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="mx-auto max-w-6xl px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted">
          <p>{siteConfig.copyright}</p>
          <p className="tracking-[0.15em] font-semibold">
            {siteConfig.footerTagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
