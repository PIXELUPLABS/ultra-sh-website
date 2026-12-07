import { img } from "@/lib/utils/asset";
import { cx } from "@/lib/utils/cx";
import { ARCHIVE_COPY, TOPICS } from "../../data/blog-copy";

/** Search, the topic filter (with each topic's count) and, at the bottom, the RSS feed. */
export function ArchiveSidebar() {
  return (
    <div className="arch__side">
      <div className="arch__filters">
        <label className="arch__search">
          <img src={img("icon-search.svg")} alt="" width={18} height={18} />
          <input type="search" placeholder={ARCHIVE_COPY.search} aria-label={ARCHIVE_COPY.search} data-archive-search="" />
        </label>
        <div className="arch__topics">
          <p className="arch__topics-label" id="topics-label">
            {ARCHIVE_COPY.topics}
          </p>
          <ul className="arch__topic-list" aria-labelledby="topics-label">
            {TOPICS.map((t, i) => (
              <li key={t.id}>
                <button type="button" className={cx("arch__topic", i === 0 && "is-active")} data-topic={t.id} aria-pressed={i === 0}>
                  <span className="arch__topic-name">{t.label}</span>
                  <span className="arch__topic-count">{t.count}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <span className="arch__rss" aria-disabled="true" title="Coming soon">
        <img src={img("icon-rss.svg")} alt="" width={16} height={16} />
        {ARCHIVE_COPY.rss}
      </span>
    </div>
  );
}
