import { ANNOUNCEMENT, type Announcement } from "@/config/site";
import { route } from "@/lib/utils/route";

/** Thin black bar above the nav with a one-line announcement; scrolls away with the page. */
export function AnnouncementBar({ announcement = ANNOUNCEMENT }: { announcement?: Announcement }) {
  return (
    <div className="announce">
      <span className="announce__dot" aria-hidden="true"></span>
      <p className="announce__text">
        {announcement.text}{" "}
        <a className="announce__link" href={route(announcement.link.href)}>
          {announcement.link.label}
          {announcement.link.context && <span className="sr-only"> {announcement.link.context}</span>}
        </a>
      </p>
    </div>
  );
}
