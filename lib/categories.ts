import type { CSSProperties } from "react";

/**
 * True when a ?category= value refers to this category. Buttons put the title in the
 * URL (as before); the slug is accepted too, so /blog?category=linux-recovery works.
 */
export function matchesCategory(
  category: { title?: string; slug?: string } | null | undefined,
  value: string
): boolean {
  const wanted = value.trim().toLowerCase();
  return category?.title?.trim().toLowerCase() === wanted || category?.slug?.toLowerCase() === wanted;
}

/** The category colour as a style, with black or white text, whichever is easier to read. */
export function categoryColorStyle(color?: string | null): CSSProperties | undefined {
  const match = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(color?.trim() ?? "");
  if (!match) return undefined;

  const hex = match[1].length === 3 ? match[1].replace(/./g, "$&$&") : match[1];
  const [r, g, b] = [0, 2, 4].map((start) => {
    const channel = parseInt(hex.slice(start, start + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;

  return { backgroundColor: `#${hex}`, color: luminance > 0.179 ? "#0f172a" : "#ffffff" };
}
