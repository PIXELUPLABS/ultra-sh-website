import { BleedImage } from "@/components/ui/bleed-image";
import { cssVars } from "@/lib/utils/css-vars";
import { img } from "@/lib/utils/asset";
import { pxToRem } from "@/lib/utils/figma-units";
import { GPU_ORIGIN, type GpuPiece as GpuPieceData } from "../../data/gpu-pieces";

const pad = (n: number) => String(n).padStart(2, "0");

interface GpuPieceProps {
  piece: GpuPieceData;
  /** its index within its layer (staggers the fin glow) */
  k: number;
}

/**
 * One exported layer of the GPU drawing, placed at its Figma box. data-piece / data-box / data-bleed
 * are read by the GPU effects (the spinning fans redraw the blade pieces).
 */
export function GpuPiece({ piece: [file, , x, y, w, h, bleed], k }: GpuPieceProps) {
  const src = img(`gpu/${pad(file)}.svg`);
  return (
    <span
      className="pc"
      style={cssVars(
        { "--k": k },
        { left: pxToRem(x - GPU_ORIGIN.x), top: pxToRem(y - GPU_ORIGIN.y), width: pxToRem(w), height: pxToRem(h) },
      )}
      data-piece={file}
      data-box={[x, y, w, h].join(",")}
      {...(bleed && { "data-bleed": bleed })}
    >
      {bleed ? <BleedImage src={src} inset={bleed} decoding="async" loading="lazy" /> : <img src={src} alt="" decoding="async" loading="lazy" />}
    </span>
  );
}
