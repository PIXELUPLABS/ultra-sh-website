import { SplitHead } from "@/components/sections/split-head";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ScrambleButton } from "@/components/ui/scramble-button";
import { SplitHeading } from "@/components/ui/split-heading";
import { cx } from "@/lib/utils/cx";
import { TEAM_COPY, TEAM_GRID } from "../../data/team";
import { TeamCard } from "./team-card";

/** 02 · Team (cream): a note and the open roles beside the team grid, which leaves some cells empty. */
export function TeamSection() {
  return (
    <section className="inner-section co-team" aria-labelledby="team-title">
      <SplitHead
        light
        lead={
          <>
            <Eyebrow label={TEAM_COPY.eyebrow} bracket="olive" dark />
            <p className="split-head__text">{TEAM_COPY.text}</p>
          </>
        }
      >
        <SplitHeading id="team-title" className="split-display co-title" indent>
          Real people at ultra,
          <br />
          <span className="split-dim">running real servers.</span>
        </SplitHeading>
      </SplitHead>
      <div className="co-team__body">
        <div className="co-team__side">
          <p className="co-side-text">{TEAM_COPY.aside}</p>
          <ScrambleButton variant="black" href={TEAM_COPY.roles.href} label={TEAM_COPY.roles.label} className="co-btn" />
        </div>
        <ul className="co-team__grid">
          {TEAM_GRID.map((p, i) => (
            <li key={i} className={cx("co-team__cell", !p && "co-team__cell--empty")} aria-hidden={p ? undefined : true}>
              {p ? (
                <TeamCard person={p} />
              ) : (
                // an empty cell: a crosshair follows the pointer here, reading its position (effects/team-cross.ts)
                <div className="co-cross" data-cross="">
                  <i className="co-cross__line co-cross__line--v"></i>
                  <i className="co-cross__line co-cross__line--h"></i>
                  <span className="co-cross__x"></span>
                  <span className="co-cross__y"></span>
                  <i className="co-cross__point"></i>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
