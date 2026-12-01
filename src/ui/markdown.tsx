import * as React from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

import { cn } from "../lib/utils";

/**
 * Markdown (RAS-1641): markdown-tekstin näyttö yhdellä tyylillä.
 * Vienti: `@rascal/theme/ui/markdown` (react-markdown + remark-gfm).
 *
 * - Raakaa HTML:ää ei renderöidä (turvallinen käyttäjän ja AI:n tekstille).
 * - Ulkoiset linkit aukeavat uuteen välilehteen; `nofollow` lisää
 *   rel="nofollow" (julkiset asiakassivut).
 * - `size="sm"` korteille ja modaaleille, `"md"` artikkeleille.
 * - `shiftHeadings` laskee otsikot yhdellä tasolla (h1 → h2), kun sivulla
 *   on jo oma h1.
 */
export interface MarkdownProps {
  /** null ja undefined piirtävät tyhjän. */
  children: string | null | undefined;
  size?: "sm" | "md";
  nofollow?: boolean;
  shiftHeadings?: boolean;
  linkTone?: "strong" | "primary" | "inherit";
  className?: string;
  /** Lisää tai korvaa elementtien renderöijiä. */
  components?: Components;
}

function isExternal(href: string | undefined): boolean {
  return !!href && /^https?:\/\//i.test(href);
}

export function Markdown({
  children,
  size = "sm",
  nofollow = false,
  shiftHeadings = false,
  linkTone = "strong",
  className,
  components,
}: MarkdownProps) {
  if (children == null || children === "") return null;
  const linkColor =
    linkTone === "primary"
      ? "text-primary"
      : linkTone === "inherit"
        ? "text-inherit"
        : "text-primary-strong";
  const sm = size === "sm";
  const h = (level: 1 | 2 | 3 | 4) =>
    (shiftHeadings ? Math.min(level + 1, 6) : level) as 1 | 2 | 3 | 4 | 5 | 6;

  const heading = (level: 1 | 2 | 3 | 4, cls: string) =>
    function Heading({ node: _node, ...props }: any) {
      const Tag = `h${h(level)}` as "h2";
      return <Tag className={cls} {...props} />;
    };

  const base: Components = {
    h1: heading(1, sm ? "text-title font-semibold" : "text-headline font-semibold"),
    h2: heading(2, sm ? "text-title-sm font-semibold" : "text-title font-semibold"),
    h3: heading(3, "text-title-sm font-semibold"),
    h4: heading(4, "text-body font-semibold"),
    p: ({ node: _node, ...props }) => <p {...props} />,
    a: ({ node: _node, href, ...props }) => {
      const external = isExternal(href);
      return (
        <a
          href={href}
          className={cn(
            "font-medium underline underline-offset-2 hover:no-underline",
            linkColor,
          )}
          {...(external
            ? {
                target: "_blank",
                rel: nofollow
                  ? "noopener noreferrer nofollow"
                  : "noopener noreferrer",
              }
            : {})}
          {...props}
        />
      );
    },
    ul: ({ node: _node, ...props }) => (
      <ul className="list-disc space-y-1 pl-5 marker:text-muted-foreground" {...props} />
    ),
    ol: ({ node: _node, ...props }) => (
      <ol className="list-decimal space-y-1 pl-5 marker:text-muted-foreground" {...props} />
    ),
    blockquote: ({ node: _node, ...props }) => (
      <blockquote
        className="border-l-2 border-border pl-4 text-muted-foreground"
        {...props}
      />
    ),
    code: ({ node: _node, className: cls, ...props }) => (
      <code
        className={cn(
          "rounded-sm bg-muted px-1 py-0.5 font-mono text-[0.9em]",
          cls,
        )}
        {...props}
      />
    ),
    pre: ({ node: _node, ...props }) => (
      <pre
        className="overflow-x-auto rounded-field border border-border bg-muted p-3 font-mono text-body-sm [&_code]:bg-transparent [&_code]:p-0"
        {...props}
      />
    ),
    hr: () => <hr className="border-border" />,
    img: ({ node: _node, src, alt, ...props }) =>
      typeof src === "string" ? (
        <img src={src} alt={alt ?? ""} className="h-auto max-w-full rounded-card" {...props} />
      ) : null,
    table: ({ node: _node, ...props }) => (
      <div className="w-full overflow-x-auto">
        <table className="w-full text-body-sm" {...props} />
      </div>
    ),
    th: ({ node: _node, ...props }) => (
      <th
        className="border-b border-border px-3 py-2 text-left text-caption font-medium text-muted-foreground"
        {...props}
      />
    ),
    td: ({ node: _node, ...props }) => (
      <td className="border-b border-border px-3 py-2 align-top" {...props} />
    ),
  };

  return (
    <div
      data-slot="markdown"
      className={cn(
        // Lohkoelementti (ei flex), jotta kutsujan line-clamp-N toimii ja
        // näyttää kolme pistettä. Väli tulee sisarusten marginaalista.
        "text-foreground [&>*]:m-0",
        sm
          ? "text-body-sm [&>*+*]:mt-2"
          : "text-body leading-relaxed [&>*+*]:mt-4",
        className,
      )}
    >
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={{ ...base, ...components }}>
        {children}
      </ReactMarkdown>
    </div>
  );
}
