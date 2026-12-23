import { img } from "@/lib/utils/asset";
import { cssVars } from "@/lib/utils/css-vars";
import { cx } from "@/lib/utils/cx";
import { CITIES } from "../../data/cities";

/**
 * The network as a geodesic globe (Figma 3601:104): the five cities are nodes on it, each with a small label; the
 * selected one's node fills and its label opens, lime, with its coordinates. The nodes pick a city for the pointer
 * only: the list beside it does the same for the keyboard and screen readers.
 */
export function Globe() {
  return (
    <div className="loc__stage-globe" data-glyph-skip="">
      <div className="globe" data-globe="" aria-hidden="true">
        <img className="globe__art" src={img("contact-globe.svg")} alt="" width={634} height={547} loading="lazy" />
        {CITIES.map((c, i) => (
          <button
            key={c.id}
            type="button"
            tabIndex={-1}
            className={cx("globe__pin", c.flip === "always" && "globe__pin--flip", c.flip === "phone" && "globe__pin--flip-phone", i === 0 && "is-active")}
            data-city={i}
            style={cssVars({ "--x": c.x, "--y": c.y, "--tx": c.tag[0], "--ty": c.tag[1] })}
          >
            <i className="globe__node"></i>
            <span className="globe__tag">
              <span>{c.code}</span>
              <span>{c.name}</span>
            </span>
            <span className="globe__label">
              {c.name}
              <span className="globe__dms">
                <span>{c.dms[0]}</span>
                <span>{c.dms[1]}</span>
              </span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
