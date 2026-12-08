import { VM_SIZES } from "../../data/calculator";

/** Ultra's VM sizes; the picked size is highlighted, and a row click picks it. */
export function SizeTable({ selected }: { selected: number }) {
  return (
    <div className="plans__card">
      <table className="plans__table">
        <thead>
          <tr>
            <th scope="col">Size</th>
            <th scope="col">vCPU</th>
            <th scope="col">RAM</th>
            <th scope="col">Disk</th>
            <th scope="col">$/month</th>
          </tr>
        </thead>
        <tbody>
          {VM_SIZES.map((size, i) => (
            <tr data-plan={i} className={i === selected ? "is-on" : undefined} key={size.name}>
              <th scope="row">{size.name}</th>
              <td>{size.vcpu}</td>
              <td>{`${size.ramGb} GB`}</td>
              <td>{`${size.diskGb} GB`}</td>
              <td>{`$${size.monthly}`}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
