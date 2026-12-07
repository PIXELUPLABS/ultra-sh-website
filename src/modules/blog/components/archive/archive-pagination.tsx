import { img } from "@/lib/utils/asset";
import { cx } from "@/lib/utils/cx";
import { PAGINATION } from "../../data/blog-copy";

/** Pages of the archive, as drawn (1 of 8). Only page 1 exists yet, so the others are marked unavailable. */
export function ArchivePagination() {
  return (
    <div className="arch__pager-row">
      <div className="arch__pager-side"></div>
      <nav className="arch__pager" aria-label="Pagination">
        <span className="arch__step arch__step--off" aria-disabled="true">
          <img src={img("icon-arrow-left-muted.svg")} alt="" width={16} height={16} />
          {PAGINATION.previous}
        </span>
        <ol className="arch__pages">
          {PAGINATION.pages.map((p, i) => (
            <li key={i}>
              {p === "…" ? (
                <span className="arch__page arch__page--gap" aria-hidden="true">
                  {p}
                </span>
              ) : (
                <span
                  className={cx("arch__page", Number(p) === PAGINATION.current && "is-current")}
                  aria-current={Number(p) === PAGINATION.current ? "page" : undefined}
                  aria-disabled={Number(p) === PAGINATION.current ? undefined : "true"}
                >
                  {p}
                </span>
              )}
            </li>
          ))}
        </ol>
        <span className="arch__step" aria-disabled="true" title="Coming soon">
          {PAGINATION.next}
          <img src={img("icon-arrow-right-dark.svg")} alt="" width={16} height={16} />
        </span>
      </nav>
    </div>
  );
}
