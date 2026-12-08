import { NETWORK_FACTS } from "../../data/cities";

/** The row under the map: what every city has (an empty lead cell, then three facts). */
export function NetworkFacts() {
  return (
    <dl className="loc__facts">
      <div className="loc__fact loc__fact--lead" aria-hidden="true"></div>
      {NETWORK_FACTS.map((f) => (
        <div className="loc__fact" key={f.label}>
          <dt>{f.label}</dt>
          <dd>{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}
