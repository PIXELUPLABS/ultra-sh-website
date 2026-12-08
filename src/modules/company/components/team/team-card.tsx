import type { CSSProperties } from "react";
import { img } from "@/lib/utils/asset";
import type { Person } from "../../data/team";

/**
 * A person: their picture (or the plain placeholder), name and role, and the LinkedIn mark. The picture is
 * layered, the person over their lime block over the pale grid, so the block's glyph pattern can come alive
 * behind them on hover (effects/team-art.ts).
 */
export function TeamCard({ person }: { person: Person }) {
  const a = person.art;
  return (
    <article className="co-person">
      <div className="co-person__photo" {...(a && { "data-person-art": "" })}>
        {a && (
          <>
            <img className="co-person__ground" src={img("company/team/team-ground.webp")} alt="" width={646} height={810} loading="lazy" />
            <div className="co-person__block" style={{ "--block": `url(${img(a.block)})` } as CSSProperties}>
              <img src={img(a.block)} alt="" width={646} height={810} loading="lazy" />
              <div className="co-person__live" aria-hidden="true"></div>
            </div>
            <img className="co-person__cut" src={img(a.person)} alt="" width={646} height={810} loading="lazy" />
          </>
        )}
      </div>
      <div className="co-person__foot">
        <div className="co-person__who">
          <h3 className="co-person__name">{person.name}</h3>
          <p className="co-person__role">{person.role}</p>
        </div>
        <span className="co-person__in" aria-hidden="true">
          <img src={img("icon-linkedin-cream.svg")} alt="" width={29} height={29} />
        </span>
      </div>
    </article>
  );
}
