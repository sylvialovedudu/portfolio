import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        "type-display",
        "type-h2",
        "type-h3",
        "type-h5",
        "type-h6",
        "type-body",
        "type-body-sm",
        "type-tag",
        "type-caption",
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
