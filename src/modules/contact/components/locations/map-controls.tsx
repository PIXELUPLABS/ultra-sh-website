import { img } from "@/lib/utils/asset";

/** Zoom in / out, stacked at the map's top left. */
export function MapControls() {
  return (
    <div className="loc__zoom-ctl">
      <button type="button" className="loc__zbtn" data-zoom="in" aria-label="Zoom in">
        <img src={img("icon-add.svg")} alt="" width={16} height={16} />
      </button>
      <button type="button" className="loc__zbtn" data-zoom="out" aria-label="Zoom out" disabled>
        <img src={img("icon-subtract.svg")} alt="" width={16} height={16} />
      </button>
    </div>
  );
}
