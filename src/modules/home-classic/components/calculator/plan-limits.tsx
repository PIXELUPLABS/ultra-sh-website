import { PLAN_LIMITS } from "../../data/calculator";

/** What each plan includes, beside the sliders. */
export function PlanLimits() {
  return (
    <ul className="incl">
      {PLAN_LIMITS.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
