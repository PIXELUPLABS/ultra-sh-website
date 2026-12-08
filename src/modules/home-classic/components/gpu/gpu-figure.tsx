import { GPU_CALLOUT_LABELS, GPU_CALLOUT_LINES } from "../../data/gpu";
import { GPU_LAYERS, GPU_PIECES } from "../../data/gpu-pieces";
import { GpuPiece } from "./gpu-piece";

/**
 * The exploded GPU drawing. Nesting: figure > tilt (turned toward the cursor on hover) > one depth
 * wrapper per layer (pushed apart in z on hover) > the layer (moved by the scroll timeline). Each has
 * its own element so the hover transforms and the scroll transforms never write to the same one.
 */
export function GpuFigure() {
  return (
    <div className="gpu__fig" data-gpu="">
      <div className="gpu__tilt">
        {GPU_LAYERS.map((layer) => (
          <div className="gpu__depth" data-depth={layer} key={layer}>
            <div className="gpu__layer" data-layer={layer}>
              {GPU_PIECES.filter((p) => p[1] === layer).map((piece, k) => (
                <GpuPiece piece={piece} k={k} key={k} />
              ))}
            </div>
          </div>
        ))}
        <div className="gpu__callouts" data-depth="callouts">
          {GPU_CALLOUT_LINES.map((line, i) => (
            <span className="callout" style={line} key={i}></span>
          ))}
          {GPU_CALLOUT_LABELS.map(({ text, left, top, up }) => (
            <span className={up ? "gpu__lbl gpu__lbl--up" : "gpu__lbl"} style={{ left, top }} data-scramble-text="" key={text}>
              {text}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
