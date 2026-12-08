import { PLANS } from "../../data/calculator";

/** Ultra's VM plans; the picked size is highlighted, and a row click picks it. */
export function PlanTable({ selected }: { selected: number }) {
  return (
    <div className="cp-plans__card">
      <table className="cp-plans__table">
        <thead>
          <tr>
            <th scope="col">size</th>
            <th scope="col">vCPU</th>
            <th scope="col">RAM</th>
            <th scope="col">disk</th>
            <th scope="col" className="cp-plans__th-price">
              $/<wbr />
              month
            </th>
          </tr>
        </thead>
        <tbody>
          {PLANS.map((p, i) => (
            <tr data-plan={i} className={i === selected ? "is-on" : undefined} key={p.name}>
              <th scope="row">{p.name}</th>
              <td>{p.vcpu}</td>
              <td>{`${p.ramGb} GB`}</td>
              <td>{`${p.diskGb} GB`}</td>
              <td>{`$${p.monthly}`}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
