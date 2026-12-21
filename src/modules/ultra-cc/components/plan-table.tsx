import { ScrambleButton } from "@/components/ui/scramble-button";
import { cx } from "@/lib/utils/cx";
import { type Plan, PLAN_ROWS } from "../data";
import { PlanPrice } from "./billing";

/*
 * A group's plans as a table (the NVMe plans): one row per plan, its name, storage, upload, price and order button;
 * the rows every plan shares (upload speed, media servers, where it runs) once, under the table. On phones each row
 * becomes a block, its cells labelled (data-label).
 */
export function PlanTable({ plans, storageLabel, light }: { plans: Plan[]; storageLabel: string; light?: boolean }) {
  const first = plans[0];
  return (
    <div className="uc-table">
      <table className="uc-table__grid">
        <thead>
          <tr>
            <th scope="col">Plan</th>
            <th scope="col">{storageLabel}</th>
            <th scope="col">{PLAN_ROWS.upload}</th>
            <th scope="col">Price</th>
            <th scope="col">
              <span className="sr-only">Order</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {plans.map((p) => {
            const soldOut = p.action === "No Stock";
            return (
              <tr key={p.id} className={cx(soldOut && "is-sold-out")}>
                <th scope="row" className="uc-table__plan">
                  <span className="uc-table__name">{p.name}</span>
                  <span className="uc-plan__series">{soldOut ? "No Stock" : p.series}</span>
                </th>
                <td data-label={storageLabel}>{p.storage}</td>
                <td data-label={PLAN_ROWS.upload}>{p.upload}</td>
                <td className="uc-table__price">
                  <PlanPrice id={p.id} />
                </td>
                <td className="uc-table__order">
                  <ScrambleButton variant={light ? "ink" : "light"} label={p.action} className="uc-plan__btn" disabled={soldOut} srContext={p.name} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {/* what every plan in the group has, as the readout's rows */}
      <dl className="uc-table__all">
        <div className="uc-plan__row">
          <dt>{PLAN_ROWS.speed}</dt>
          <dd>{PLAN_ROWS.speedValue}</dd>
        </div>
        <div className="uc-plan__row">
          <dt>{PLAN_ROWS.media}</dt>
          <dd>{first.media}</dd>
        </div>
        <div className="uc-plan__row uc-plan__row--where">
          <dt>{PLAN_ROWS.locations}</dt>
          <dd>
            {first.locations.map((l) => (
              <span className="uc-plan__place" key={l}>
                {l}
              </span>
            ))}
          </dd>
        </div>
      </dl>
    </div>
  );
}
