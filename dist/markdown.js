import {
  cn
} from "./chunk-5FAIQYP7.js";

// src/ui/markdown.tsx
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { jsx } from "react/jsx-runtime";
function isExternal(href) {
  return !!href && /^https?:\/\//i.test(href);
}
function Markdown({
  children,
  size = "sm",
  nofollow = false,
  shiftHeadings = false,
  linkTone = "strong",
  className,
  components
}) {
  if (children == null || children === "") return null;
  const linkColor = linkTone === "primary" ? "text-primary" : linkTone === "inherit" ? "text-inherit" : "text-primary-strong";
  const sm = size === "sm";
  const h = (level) => shiftHeadings ? Math.min(level + 1, 6) : level;
  const heading = (level, cls) => function Heading({ node: _node, ...props }) {
    const Tag = `h${h(level)}`;
    return /* @__PURE__ */ jsx(Tag, { className: cls, ...props });
  };
  const base = {
    h1: heading(1, sm ? "text-title font-semibold" : "text-headline font-semibold"),
    h2: heading(2, sm ? "text-title-sm font-semibold" : "text-title font-semibold"),
    h3: heading(3, "text-title-sm font-semibold"),
    h4: heading(4, "text-body font-semibold"),
    p: ({ node: _node, ...props }) => /* @__PURE__ */ jsx("p", { ...props }),
    a: ({ node: _node, href, ...props }) => {
      const external = isExternal(href);
      return /* @__PURE__ */ jsx(
        "a",
        {
          href,
          className: cn(
            "font-medium underline underline-offset-2 hover:no-underline",
            linkColor
          ),
          ...external ? {
            target: "_blank",
            rel: nofollow ? "noopener noreferrer nofollow" : "noopener noreferrer"
          } : {},
          ...props
        }
      );
    },
    ul: ({ node: _node, ...props }) => /* @__PURE__ */ jsx("ul", { className: "list-disc space-y-1 pl-5 marker:text-muted-foreground", ...props }),
    ol: ({ node: _node, ...props }) => /* @__PURE__ */ jsx("ol", { className: "list-decimal space-y-1 pl-5 marker:text-muted-foreground", ...props }),
    blockquote: ({ node: _node, ...props }) => /* @__PURE__ */ jsx(
      "blockquote",
      {
        className: "border-l-2 border-border pl-4 text-muted-foreground",
        ...props
      }
    ),
    code: ({ node: _node, className: cls, ...props }) => /* @__PURE__ */ jsx(
      "code",
      {
        className: cn(
          "rounded-sm bg-muted px-1 py-0.5 font-mono text-[0.9em]",
          cls
        ),
        ...props
      }
    ),
    pre: ({ node: _node, ...props }) => /* @__PURE__ */ jsx(
      "pre",
      {
        className: "overflow-x-auto rounded-field border border-border bg-muted p-3 font-mono text-body-sm [&_code]:bg-transparent [&_code]:p-0",
        ...props
      }
    ),
    hr: () => /* @__PURE__ */ jsx("hr", { className: "border-border" }),
    img: ({ node: _node, src, alt, ...props }) => typeof src === "string" ? /* @__PURE__ */ jsx("img", { src, alt: alt ?? "", className: "h-auto max-w-full rounded-card", ...props }) : null,
    table: ({ node: _node, ...props }) => /* @__PURE__ */ jsx("div", { className: "w-full overflow-x-auto", children: /* @__PURE__ */ jsx("table", { className: "w-full text-body-sm", ...props }) }),
    th: ({ node: _node, ...props }) => /* @__PURE__ */ jsx(
      "th",
      {
        className: "border-b border-border px-3 py-2 text-left text-caption font-medium text-muted-foreground",
        ...props
      }
    ),
    td: ({ node: _node, ...props }) => /* @__PURE__ */ jsx("td", { className: "border-b border-border px-3 py-2 align-top", ...props })
  };
  return /* @__PURE__ */ jsx(
    "div",
    {
      "data-slot": "markdown",
      className: cn(
        // Lohkoelementti (ei flex), jotta kutsujan line-clamp-N toimii ja
        // näyttää kolme pistettä. Väli tulee sisarusten marginaalista.
        "text-foreground [&>*]:m-0",
        sm ? "text-body-sm [&>*+*]:mt-2" : "text-body leading-relaxed [&>*+*]:mt-4",
        className
      ),
      children: /* @__PURE__ */ jsx(ReactMarkdown, { remarkPlugins: [remarkGfm], components: { ...base, ...components }, children })
    }
  );
}
export {
  Markdown
};
