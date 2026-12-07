import type { SiteLink } from "@/config/site";
import { route } from "@/lib/utils/route";

/** Footer link: underline wipe and label scramble on hover. */
export function FooterLink({ label, href }: SiteLink) {
  return (
    <a className="flink" href={route(href)} data-scramble-hover="">
      <span className="flink__t" data-scramble-hover-text="">
        {label}
      </span>
    </a>
  );
}
