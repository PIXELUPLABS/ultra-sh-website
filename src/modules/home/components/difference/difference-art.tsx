import { img } from "@/lib/utils/asset";

export type DifferenceArtName = "cpu" | "network" | "hardware";

/**
 * One of the difference rows' isometric illustrations. It loads as an image (the art as drawn); shortly
 * before it scrolls into view effects/difference-art.ts swaps in the same SVG inline, split into named
 * parts, so it can assemble and idle (styles/sections/difference-art.css). Kept out of the page's HTML so
 * the first load stays light.
 */
export function DifferenceArt({ name, alt }: { name: DifferenceArtName; alt: string }) {
  return (
    <div className={`iso-wrap iso-wrap--${name}`} data-iso="">
      <img src={img(`home/difference-${name}.svg`)} alt={alt} width={695} height={540} loading="lazy" />
    </div>
  );
}
