import { cx } from "@/lib/utils/cx";
import { HERO } from "../../data/hero";

/**
 * The install command with its OS tabs and Copy button (effects/install-box.ts switches the tab and
 * copies). The command is selectable text, so it can be copied by hand too.
 */
export function InstallBox() {
  const { tabs, active, command, copy } = HERO.install;
  return (
    <div className="hp-install" data-install="">
      <div className="hp-install__tabs" role="tablist" aria-label="Operating system">
        {tabs.map((t, i) => (
          <button
            key={t}
            type="button"
            role="tab"
            className={cx("hp-install__tab", i === active && "is-on")}
            aria-selected={i === active}
            tabIndex={i === active ? 0 : -1}
            data-install-tab=""
          >
            {t}
          </button>
        ))}
      </div>
      <div className="hp-install__cmd" role="tabpanel">
        <p className="hp-install__line">
          <span className="hp-install__prompt" aria-hidden="true">
            ${" "}
          </span>
          <code data-install-command="">{command}</code>
        </p>
        <button
          type="button"
          className="hp-install__copy"
          data-install-copy=""
          data-scramble-hover=""
          aria-label={`${copy} the install command`}
        >
          <span className="hp-install__copy-fill" aria-hidden="true"></span>
          <span className="hp-install__copy-txt" data-install-copy-label="" data-scramble-hover-text="">
            {copy}
          </span>
        </button>
      </div>
    </div>
  );
}
