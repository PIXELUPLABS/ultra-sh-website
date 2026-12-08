import { Eyebrow } from "@/components/ui/eyebrow";
import { Notch } from "@/components/ui/notch";
import { SectionHeader } from "@/components/ui/section-header";
import { SplitHeading } from "@/components/ui/split-heading";
import { PROBLEMS } from "../../data/problems";
import { ProblemCard } from "./problem-card";

/** 03 · The problem: three stacking cards. */
export function ProblemSection() {
  return (
    <section className="problem" id="problem">
      <SectionHeader eyebrow={<Eyebrow label="The problem" bracket="lime" />}>
        <SplitHeading className="display display--right" indent>
          Cheap VMs do what they’re Told. <span className="dim">NOT more.</span>
        </SplitHeading>
      </SectionHeader>

      <div className="pcards">
        {PROBLEMS.map((problem, i) => (
          <ProblemCard key={problem.id} problem={problem} index={i} last={i === PROBLEMS.length - 1} />
        ))}
      </div>

      <Notch src="notch-problem.svg" position="bl" />
    </section>
  );
}
