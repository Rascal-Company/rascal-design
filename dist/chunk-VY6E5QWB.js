"use client";

// src/lib/utils.ts
import { clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";
var twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        "caption",
        "body-sm",
        "body",
        "title-sm",
        "title",
        "headline",
        "display"
      ],
      radius: ["field", "card"],
      shadow: ["flat", "raised", "overlay"],
      ease: ["standard"]
    }
  }
});
function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export {
  cn
};
