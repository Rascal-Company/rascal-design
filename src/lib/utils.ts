import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * tailwind-merge ei tunne tyylikirjaston omia tokeneita (src/styles/
 * tokens.css). Ilman tätä se pitäisi `text-body-sm`:ää värinä ja poistaisi
 * sen, kun perään tulee `text-muted-foreground`, ja `rounded-card`/
 * `shadow-raised` sekoittuisivat. Lista pidetään samana kuin tokens.css.
 */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        "caption",
        "body-sm",
        "body",
        "title-sm",
        "title",
        "headline",
        "display",
      ],
      radius: ["field", "card"],
      shadow: ["flat", "raised", "overlay"],
      ease: ["standard"],
    },
  },
});

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
