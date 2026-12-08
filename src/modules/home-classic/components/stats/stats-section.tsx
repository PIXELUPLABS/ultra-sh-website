import { Eyebrow } from "@/components/ui/eyebrow";
import { GridLine } from "@/components/ui/grid-line";
import { STATS } from "../../data/stats";
import { StatCard } from "./stat-card";

/** 02 · By the numbers. */
export function StatsSection() {
  return (
    <section className="stats">
      <GridLine axis="v" style={{ left: "37.3rem", top: 0, bottom: 0 }} />
      <GridLine axis="v" style={{ left: "22.3rem", top: 0, bottom: 0 }} />
      <GridLine axis="v" style={{ left: "2.4rem", top: 0, bottom: 0 }} />

      <div className="stats__wrap">
        <div className="stats__lead">
          <div className="eyebrow-wrap">
            <Eyebrow label="By the numbers" bracket="lime" />
          </div>
        </div>
        <div className="stats__grid">
          {STATS.map((stat) => (
            <StatCard key={stat.value} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
