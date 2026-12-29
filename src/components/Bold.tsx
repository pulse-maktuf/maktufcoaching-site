import { Fragment } from "react";

/**
 * Renders text with **this** syntax as <strong>this</strong>, so copy in data.ts
 * can mark emphasis inline. `boldClassName` lets each call site decide how the
 * bold span should look (e.g. brighter on a muted paragraph, or just heavier
 * weight on text that's already fully opaque) rather than hardcoding a color
 * here that would break on a different background.
 */
export default function Bold({
  text,
  boldClassName = "font-bold",
}: {
  text: string;
  boldClassName?: string;
}) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, i) => {
        const match = part.match(/^\*\*([^*]+)\*\*$/);
        return match ? (
          <strong key={i} className={boldClassName}>
            {match[1]}
          </strong>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        );
      })}
    </>
  );
}
