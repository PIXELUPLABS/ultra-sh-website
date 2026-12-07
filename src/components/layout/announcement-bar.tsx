import { ANNOUNCEMENT } from "@/config/site";
import { route } from "@/lib/utils/route";

/** Thin black bar above the nav with a one-line announcement; scrolls away with the page. */
export function AnnouncementBar() {
  return (
    <div className="announce">
      <span className="announce__dot" aria-hidden="true"></span>
      <p className="announce__text">
        {ANNOUNCEMENT.text}{" "}
        <a className="announce__link" href={route(ANNOUNCEMENT.link.href)}>
          {ANNOUNCEMENT.link.label}
          <span className="sr-only"> {ANNOUNCEMENT.link.context}</span>
        </a>
      </p>
    </div>
  );
}
