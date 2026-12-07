import { img } from "@/lib/utils/asset";

/** Cream corner notch at a section's bottom-left (bl) or, flipped, its top-left (tl). */
export function Notch({ src, position }: { src: string; position: "bl" | "tl" }) {
  return <img className={`notch notch--${position}`} src={img(src)} alt="" loading="lazy" width={464} height={84} />;
}
