"use client";

import { useId, useState } from "react";
import { cx } from "@/lib/utils/cx";

interface Faq {
  q: string;
  a: string;
}

/** The questions as an accordion: the first open (as drawn); a question opens or closes its answer, which slides. */
export function FaqList({ items }: { items: Faq[] }) {
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));
  const id = useId();
  const toggle = (i: number) =>
    setOpen((s) => {
      const next = new Set(s);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  return (
    <ol className="ve-faq">
      {items.map((f, i) => {
        const isOpen = open.has(i);
        return (
          <li className={cx("ve-faq__item", isOpen && "is-open")} key={f.q}>
            <span className="ve-faq__num">{String(i + 1).padStart(2, "0")}</span>
            <div className="ve-faq__body">
              <h3 className="ve-faq__q">
                <button type="button" aria-expanded={isOpen} aria-controls={`${id}-${i}`} onClick={() => toggle(i)}>
                  <span>{f.q}</span>
                  <i className="ve-faq__icon" aria-hidden="true"></i>
                </button>
              </h3>
              <div className="ve-faq__a" id={`${id}-${i}`} role="region" aria-hidden={!isOpen}>
                <div>
                  <p>{f.a}</p>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
