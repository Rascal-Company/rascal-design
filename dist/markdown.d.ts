import * as React from 'react';
import { Components } from 'react-markdown';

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
interface MarkdownProps {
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
declare function Markdown({ children, size, nofollow, shiftHeadings, linkTone, className, components, }: MarkdownProps): React.JSX.Element | null;

export { Markdown, type MarkdownProps };
