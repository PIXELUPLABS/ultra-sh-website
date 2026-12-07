import { FORM_ASIDE } from "../../data/contact-form";

/** Note beside the form for existing customers, with the way to open a ticket. */
export function ContactAside() {
  return (
    <aside className="c-aside">
      <p className="c-aside__text">{FORM_ASIDE.text}</p>
      <a className="c-aside__link" href={FORM_ASIDE.link.href}>
        <span className="c-aside__node" aria-hidden="true"></span>
        {FORM_ASIDE.link.label}
      </a>
    </aside>
  );
}
