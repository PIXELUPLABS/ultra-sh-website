import { cx } from "@/lib/utils/cx";
import type { FormField as Field } from "../../data/contact-form";

/** One labelled input (text, email, phone, select or message), with its error line under it. */
export function FormField({ field }: { field: Field }) {
  const id = `cf-${field.name}`;
  const errorId = `${id}-error`;
  const shared = {
    id,
    name: field.name,
    required: field.required,
    "aria-describedby": field.error ? errorId : undefined,
    className: "cfield__input",
  };
  return (
    <div className={cx("cfield", field.wide && "cfield--wide")} data-field={field.name}>
      <label className="cfield__label" htmlFor={id}>
        <span>{field.label}</span>
        {field.required && (
          <span className="cfield__req" aria-hidden="true">
            *
          </span>
        )}
      </label>
      <div className={cx("cfield__box", field.type === "select" && "cfield__box--select", field.type === "textarea" && "cfield__box--area")}>
        {field.type === "select" ? (
          <select {...shared} defaultValue={field.options?.[0]}>
            {field.options?.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        ) : field.type === "textarea" ? (
          <textarea {...shared} placeholder={field.placeholder} rows={4} />
        ) : (
          <input {...shared} type={field.type} placeholder={field.placeholder} autoComplete={field.autoComplete} />
        )}
      </div>
      {field.error && (
        <p className="cfield__help" id={errorId} hidden>
          <span className="cfield__node" aria-hidden="true"></span>
          {field.error}
        </p>
      )}
    </div>
  );
}
