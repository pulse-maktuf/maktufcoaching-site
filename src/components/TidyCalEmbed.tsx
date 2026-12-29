"use client";

import Script from "next/script";

/**
 * Official TidyCal embed (see help.tidycal.com/article/141): a div it scans
 * for by class name, plus a script that turns it into a resizing iframe.
 * No API key involved — this is the same snippet TidyCal's dashboard gives you.
 */
export default function TidyCalEmbed({ path }: { path: string }) {
  return (
    <>
      <div className="tidycal-embed" data-path={path} />
      <Script
        src="https://asset-tidycal.b-cdn.net/js/embed.js"
        strategy="afterInteractive"
      />
    </>
  );
}
