import { img } from "@/lib/utils/asset";
import { CITIES } from "../../data/cities";

/** Previous / next city, with the position in the list ("1 / 5"). */
export function MapPager() {
  return (
    <div className="loc__pager">
      <button type="button" className="loc__pbtn" data-pager="prev" aria-label="Previous location">
        <img src={img("icon-arrow-left-double.svg")} alt="" width={20} height={20} />
      </button>
      <p className="loc__pcount" aria-live="polite" data-pager-count="">
        1 / {CITIES.length}
      </p>
      <button type="button" className="loc__pbtn loc__pbtn--next" data-pager="next" aria-label="Next location">
        <img src={img("icon-arrow-left-double.svg")} alt="" width={20} height={20} />
      </button>
    </div>
  );
}
