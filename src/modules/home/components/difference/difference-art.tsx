import { img } from "@/lib/utils/asset";

export type DifferenceArtName = "cpu" | "network" | "hardware";

/**
 * One of the difference rows' isometric illustrations. It loads as an image (the art as drawn); shortly
 * before it scrolls into view lib/effects/iso-art.ts swaps in the same SVG inline, split into named
 * parts, so it can assemble and idle (styles/sections/difference-art.css). Kept out of the page's HTML so
 * the first load stays light.
 */
export function DifferenceArt({ name, alt }: { name: DifferenceArtName; alt: string }) {
  return (
    // the CPU's fan plate and the network's switch lift into place as they assemble; no second lift after
    // (lib/effects/iso-live.ts)
    <div className={`iso-wrap iso-wrap--${name}`} data-iso="" data-iso-rise={name === "hardware" ? undefined : 0}>
      <img src={img(`home/difference-${name}.svg`)} alt={alt} width={695} height={540} loading="lazy" />
    </div>
  );
}
