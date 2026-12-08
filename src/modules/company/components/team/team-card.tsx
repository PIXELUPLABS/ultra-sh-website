import { img } from "@/lib/utils/asset";
import type { Person } from "../../data/team";

/** A person: photo (or the plain placeholder), name and role, and the LinkedIn mark. */
export function TeamCard({ person }: { person: Person }) {
  return (
    <article className="co-person">
      <div className="co-person__photo">
        {person.photo && <img src={img(person.photo)} alt="" width={646} height={810} loading="lazy" />}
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
