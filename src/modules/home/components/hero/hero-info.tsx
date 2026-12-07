import { img } from "@/lib/utils/asset";
import { HERO_TAGS } from "../../data/hero";

/** The three service tags (they decode in with the intro) and the layers mark. */
export function HeroInfo() {
  return (
    <div className="hero__info">
      <div className="hero__tags">
        {HERO_TAGS.map((tag) => (
          <p key={tag} data-scramble-text="">
            {tag}
          </p>
        ))}
      </div>
      <img className="hero__layers" src={img("icon-layers.svg")} alt="" width={39.4885} height={44.1342} />
    </div>
  );
}
