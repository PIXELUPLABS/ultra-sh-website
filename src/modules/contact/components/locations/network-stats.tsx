import { NETWORK_CHECKS, NETWORK_STATS } from "../../data/cities";
import { Stat } from "./stat";

/** Left of the globe: the network's three checks, each with a full six-bar gauge, then its figures. */
export function NetworkStats() {
  return (
    <div className="loc__network">
      <ul className="loc__checks">
        {NETWORK_CHECKS.map((c) => (
          <li key={c}>
            <i className="loc__gauge" aria-hidden="true"></i>
            <span>
              {c} <span aria-hidden="true">✓</span>
            </span>
          </li>
        ))}
      </ul>
      {NETWORK_STATS.map((s) => (
        <Stat key={s.label} {...s} />
      ))}
    </div>
  );
}
