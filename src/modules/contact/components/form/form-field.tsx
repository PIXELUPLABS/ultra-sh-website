import { cx } from "@/lib/utils/cx";
import type { FormField as Field } from "../../data/contact-form";

/** The required mark after a label. */
const Req = () => (
  <span className="cfield__req" aria-hidden="true">
    *
  </span>
);

/** A field's error line, hidden until the field is checked and isn't right. */
const ErrorLine = ({ id, text }: { id: string; text: string }) => (
  <p className="cfield__help" id={id} hidden>
    <span className="cfield__node" aria-hidden="true"></span>
    {text}
  </p>
);

/**
 * One field of the form, with its label and the error line under it: a text, email or phone input, a
 * select (a placeholder until something's picked), a message box, a row of chips to tick (plans) or the
 * terms checkbox.
 */
export function FormField({ field }: { field: Field }) {
  const id = `cf-${field.name}`;
  const errorId = `${id}-error`;
  const helperId = `${id}-helper`;
  const describedBy = [field.helper && helperId, field.error && errorId].filter(Boolean).join(" ") || undefined;
  const wrap = cx("cfield", field.wide && "cfield--wide", `cfield--${field.type}`);

  if (field.type === "chips") {
    return (
      <fieldset className={wrap} data-field={field.name} aria-describedby={describedBy}>
        <legend className="cfield__label">
          <span>{field.label}</span>
          {field.required && <Req />}
        </legend>
        <div className="cchips">
          {field.options?.map((o) => (
            <label className="cchip" key={o}>
              <input type="checkbox" name={field.name} value={o} className="cchip__input" />
              <span className="cchip__box" aria-hidden="true"></span>
              <span className="cchip__text">{o}</span>
            </label>
          ))}
        </div>
        {field.helper && (
          <p className="cfield__hint" id={helperId}>
            {field.helper}
          </p>
        )}
        {field.error && <ErrorLine id={errorId} text={field.error} />}
      </fieldset>
    );
  }

  if (field.type === "consent") {
    return (
      <div className={wrap} data-field={field.name}>
        <label className="cconsent">
          <input type="checkbox" name={field.name} value="yes" className="cconsent__input" required={field.required} aria-describedby={describedBy} />
          <span className="cconsent__box" aria-hidden="true"></span>
          <span className="cconsent__text">
            {/* there are no terms or privacy pages yet: the names are shown as drawn, not linked */}
            I have read and accept the <u>Terms of Service</u> and the <u>Privacy Policy</u>.
          </span>
        </label>
        {field.error && <ErrorLine id={errorId} text={field.error} />}
      </div>
    );
  }

  const shared = { id, name: field.name, required: field.required, "aria-describedby": describedBy, className: "cfield__input" };
  return (
    <div className={wrap} data-field={field.name}>
      <label className="cfield__label" htmlFor={id}>
        <span>{field.label}</span>
        {field.required && <Req />}
      </label>
      <div className={cx("cfield__box", field.type === "select" && "cfield__box--select", field.type === "textarea" && "cfield__box--area")}>
        {field.type === "select" ? (
          <>
            <select {...shared} defaultValue={field.placeholder ? "" : field.options?.[0]}>
              {field.placeholder && (
                <option value="" disabled>
                  {field.placeholder}
                </option>
              )}
              {field.options?.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
            <svg className="cfield__chevron" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M4 6L8 10L12 6" />
            </svg>
          </>
        ) : field.type === "textarea" ? (
          <textarea {...shared} placeholder={field.placeholder} rows={6} />
        ) : (
          <input {...shared} type={field.type} placeholder={field.placeholder} autoComplete={field.autoComplete} />
        )}
      </div>
      {field.error && <ErrorLine id={errorId} text={field.error} />}
    </div>
  );
}
