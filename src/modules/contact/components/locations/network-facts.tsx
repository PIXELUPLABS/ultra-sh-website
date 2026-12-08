import { img } from "@/lib/utils/asset";
import { NETWORK_FACTS } from "../../data/cities";

/** The row under the map: what every city has (an empty lead cell, then three facts), each label with the
 * home page cards' node icon, which turns while its cell is hovered. */
export function NetworkFacts() {
  return (
    <dl className="loc__facts">
      <div className="loc__fact loc__fact--lead" aria-hidden="true"></div>
      {NETWORK_FACTS.map((f) => (
        <div className="loc__fact" key={f.label}>
          <dt>
            <img src={img("home/node-dark.svg")} alt="" width={25.32} height={25.32} />
            {f.label}
          </dt>
          <dd>{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}
