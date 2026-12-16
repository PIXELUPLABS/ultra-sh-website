import type { CSSProperties, ReactNode } from "react";
import { img } from "@/lib/utils/asset";
import { cx } from "@/lib/utils/cx";

/** n design px, in the illustration's unit */
const u = (n: number) => `calc(${n} * var(--u))`;

/*
 * The six feature illustrations (Figma 3254:1804: "Illustration / Isolation" … "/ Support"), each a terminal with
 * a product card over it, on the panel's grid. Drawn in HTML from the design's text and boxes (not a picture), in
 * --u units (styles/home.css): 1 design px of the 1042px-wide frame, so on desktop 0.1rem and below 900px the
 * whole picture scales with the panel. Terminal lines are runs of [tone, text]:
 *   p prompt / lime · w white · m muted · d dim (comments, column headings)
 */

type Tone = "p" | "w" | "m" | "d";
type Line = Array<[Tone, string]> | "" | "cursor" | "caret";

function Terminal({ title, status, icon, top, lines }: { title: string; status: string; icon?: string; top: number; lines: Line[] }) {
  // the last two lines of text type out as the feature opens (effects.ts: initFeatureTabs), the prompt after them
  // shows once they're done
  const typed = lines.flatMap((l, i) => (Array.isArray(l) ? [i] : [])).slice(-2);
  return (
    <div className="hv-term" style={{ top: u(top) }}>
      <div className="hv-term__head">
        <p className="hv-term__title">
          {icon && <img src={img(icon)} alt="" width={20.16} height={22.32} />}
          {title}
        </p>
        <p className="hv-art__status hv-art__status--term">{status}</p>
      </div>
      <div className="hv-term__body">
        {lines.map((l, i) =>
          l === "" ? (
            <p key={i} className="hv-term__gap"></p>
          ) : l === "cursor" || l === "caret" ? (
            <p key={i} className="hv-term__line hv-term__line--end">
              {l === "cursor" && <span className="p">$</span>}
              <span className="hv-term__cursor"></span>
            </p>
          ) : (
            <p key={i} className="hv-term__line" data-type-line={typed.includes(i) ? "" : undefined}>
              {l.map(([tone, text], j) => (
                <span key={j} className={tone}>
                  {text}
                </span>
              ))}
            </p>
          ),
        )}
      </div>
    </div>
  );
}

/** a product card: its centre `top` (design px from the panel's middle), as drawn; its right edge on the terminal's
    (and the panel's button's, above), 48 design px in from the panel's right */
function Card({ label, status, statusBefore, top, className, style, children }: { label: string; status: string; statusBefore?: string; top: number; className?: string; style?: CSSProperties; children: ReactNode }) {
  return (
    <div className={cx("hv-card", className)} style={{ right: u(48), top: `calc(50% + ${u(top)})`, ...style }}>
      <div className="hv-card__head">
        <p>{label}</p>
        <p className="hv-art__status">
          <Swap before={statusBefore} after={status} />
        </p>
      </div>
      <div className="hv-card__body">{children}</div>
      {/* the pointer that comes onto the card and clicks its [data-art-target], which then lights up (effects.ts) */}
      <span className="hv-pointer" aria-hidden="true">
        <svg viewBox="0 0 16 20" fill="none">
          <path d="M1.5 1.5v15.2l4.1-4 2.9 6.3 2.6-1.1-2.9-6.2h5.6L1.5 1.5Z" fill="#fff" stroke="#0a0a0a" strokeWidth="1.2" strokeLinejoin="round" />
        </svg>
      </span>
    </div>
  );
}

/**
 * A value that reads one way until the card's pointer clicks its highlight and morphs to another then (effects.ts:
 * initFeatureTabs). Drawn with the after value, so without the animation the card shows its end state.
 */
const Swap = ({ before, after }: { before?: string; after: string }) =>
  before ? (
    <span data-swap-before={before} data-swap-after={after}>
      {after}
    </span>
  ) : (
    <>{after}</>
  );

const Row = ({ k, v, before, tone }: { k: string; v: string; before?: string; tone?: "lime" }) => (
  <p className="hv-card__row">
    <span>{k}</span>
    <span className={cx("hv-card__val", tone === "lime" && "is-lime")}>
      <Swap before={before} after={v} />
    </span>
  </p>
);

function Isolation() {
  return (
    <>
      <Terminal
        title="ULTRA.SH — ISOLATION"
        status="2 SANDBOXES"
        top={95}
        lines={[
          [["d", "# every agent gets its own microVM"]],
          [["p", "$ "], ["w", "ultra sandbox create agent-a"]],
          [["p", "ok "], ["w", "agent-a ready"], ["m", " · isolated microVM"]],
          [["p", "$ "], ["w", "ultra sandbox create agent-b"]],
          [["p", "ok "], ["w", "agent-b ready"], ["m", " · isolated microVM"]],
          "",
          [["p", "$ "], ["w", "ultra sandbox ls"]],
          [["d", "NAME          STATUS      ISOLATION     "]],
          [["w", "agent-a       "], ["p", "running     "], ["m", "microVM"]],
          [["w", "agent-b       "], ["p", "running     "], ["m", "microVM"]],
          "cursor",
        ]}
      />
      <Card label="Sandboxes" status="Isolated" top={46}>
        <div className="hv-card__vms">
          {["agent-a", "agent-b"].map((n, i) => (
            <div key={n} className={cx("hv-card__vm", i === 1 && "is-on")} data-art-target={i === 1 ? "" : undefined}>
              <p className="hv-card__vm-state">running</p>
              <p className="hv-card__vm-name">{n}</p>
              <p className="hv-card__vm-kind">isolated microVM</p>
            </div>
          ))}
        </div>
        <span className="hv-card__rule"></span>
        <p className="hv-card__note">Each agent runs in its own microVM.</p>
      </Card>
    </>
  );
}

function PauseResume() {
  return (
    <>
      <Terminal
        title="ULTRA.SH — PAUSE AND RESUME"
        status="CONNECTED"
        icon="home-v2/art-hex-pause.svg"
        top={73}
        lines={[
          [["p", "$ "], ["w", "ultra sandbox pause agent-a"]],
          [["p", "ok "], ["w", "paused"], ["m", " · memory and running processes kept"]],
          [["m", "  billing: disk only"]],
          "",
          [["p", "$ "], ["w", "ultra sandbox ls"]],
          [["d", "NAME          STATUS      BILLED        "]],
          [["w", "agent-a       "], ["m", "paused      disk only"]],
          "",
          [["p", "$ "], ["w", "ultra sandbox resume agent-a"]],
          [["p", "ok "], ["w", "resumed"], ["m", " · exactly where it left off"]],
          [["p", "$ "], ["w", "jobs"]],
          [["m", "[1]+  running   "], ["w", "npm test"]],
          "cursor",
        ]}
      />
      {/* the sandbox running until the pointer clicks Pause, then paused: memory and processes kept, disk only */}
      <Card label="Lifecycle · agent-a" status="Paused" statusBefore="Running" top={53.82}>
        <div className="hv-card__steps">
          <div>
            <p className="hv-card__step">Run</p>
            <p className="hv-card__time">09:12</p>
          </div>
          <div className="is-wide">
            <p className="hv-card__step is-on" data-art-target="">Pause</p>
            <p className="hv-card__time">09:14 – 11:40</p>
          </div>
          <div>
            <p className="hv-card__step">Resume</p>
            <p className="hv-card__time">11:40</p>
          </div>
        </div>
        <div className="hv-card__rows">
          <Row k="Memory" before="in use" v="kept" tone="lime" />
          <Row k="Running processes" before="running" v="kept" tone="lime" />
          <Row k="Billed" before="CPU + memory + disk" v="disk only" />
        </div>
      </Card>
    </>
  );
}

/** the overview card's stem chart: each sandbox's CPU, as drawn (design px inside its 358 × 196 box) */
const STEMS = [
  { name: "agent-a", value: "62%", x: 33.25, top: 88.2, h: 62, tone: "lime", selected: true, label: 4 },
  { name: "agent-b", value: "18%", x: 129.25, top: 132.2, h: 18, tone: "white", label: 107 },
  { name: "review-bot", value: "—", x: 226, top: 120.2, h: 0, tone: "paused", label: 193 },
  { name: "ci-runner", value: "91%", x: 321.25, top: 59.2, h: 91, tone: "white", label: 293 },
];

function Dashboard() {
  return (
    <>
      <Terminal
        title="ULTRA.SH — STATUS"
        status="LIVE"
        top={106}
        lines={[
          [["p", "$ "], ["w", "ultra status"]],
          "",
          [["d", "NAME          STATUS      CPU       MEMORY      UPTIME    "]],
          [["w", "agent-a       "], ["p", "running     "], ["m", "62%       2.1 GB      3h 12m"]],
          [["w", "agent-b       "], ["p", "running     "], ["m", "18%       1.4 GB      48m"]],
          [["w", "review-bot    "], ["m", "paused      —         kept        —"]],
          [["w", "ci-runner     "], ["p", "running     "], ["m", "91%       3.6 GB      12m"]],
          "",
          [["w", "4 sandboxes"], ["d", "  ·  "], ["p", "3 running"], ["d", "  ·  "], ["m", "1 paused"]],
          "cursor",
        ]}
      />
      {/* drawn at 86.6% of a 400px card in the design */}
      <Card label="Overview" status="Live" top={-23} className="hv-card--dash">
        <div className="hv-card__stats">
          {[
            ["3", "Running"],
            ["1", "Paused"],
            ["4", "Sandboxes"],
          ].map(([n, l], i) => (
            <div key={l}>
              <p className={cx("hv-card__stat", i === 0 && "is-lime")} data-card-num="">
                {n}
              </p>
              <p className="hv-card__stat-label">{l}</p>
            </div>
          ))}
        </div>
        <div className="hv-card__chart-head">
          <p className="hv-card__chart-title">CPU · 4 sandboxes</p>
          <span className="hv-card__chart-rule"></span>
          <p className="hv-card__chart-period">Now</p>
        </div>
        {/* the bars grow from the floor and the numbers morph in once the card is in (effects.ts) */}
        <div className="hv-card__chart" data-card-chart="">
          <img src={img("home-v2/art-chart-grid.svg")} alt="" width={358} height={196} />
          {STEMS.map((s, i) => (
            <div key={s.name} className={cx("hv-stem", `is-${s.tone}`)} style={{ "--h": s.h, "--i": i } as CSSProperties}>
              {s.h > 0 && <span className="hv-stem__line" style={{ left: u(s.x), top: u(s.top), height: u(s.h) }}></span>}
              <span className="hv-stem__marker" style={{ left: u(s.x - 2.75), top: u(s.top - 3.5) }}></span>
              <span className="hv-stem__value" style={{ left: u(s.x - 7.25) }} data-card-num={s.value === "—" ? undefined : ""}>
                {s.value}
              </span>
              <span className={cx("hv-stem__name", s.selected && "is-selected")} style={{ left: u(s.label) }}>
                {s.name}
              </span>
            </div>
          ))}
        </div>
      </Card>
    </>
  );
}

function Sdk() {
  return (
    <>
      <Terminal
        title="AGENT.TS"
        status="TYPESCRIPT"
        top={95}
        lines={[
          [["m", "import "], ["w", "{ Ultra } "], ["m", "from "], ["p", "\"ultra-sh\""]],
          "",
          [["m", "const "], ["w", "ultra "], ["m", "= new "], ["w", "Ultra"], ["m", "()"]],
          [["m", "const "], ["w", "box "], ["m", "= await "], ["w", "ultra.sandboxes.create"], ["m", "()"]],
          "",
          [["m", "await "], ["w", "box.exec"], ["m", "("], ["p", "\"npm test\""], ["m", ")"]],
          [["m", "await "], ["w", "box.pause"], ["m", "()  "], ["d", "// waiting on review, disk only"]],
          "",
          [["d", "// later"]],
          [["m", "await "], ["w", "box.resume"], ["m", "() "], ["d", "// memory and processes intact"]],
          "caret",
        ]}
      />
      <Card label="Run log · box" status="Running" top={36.5}>
        <div className="hv-card__log">
          {[
            ["01", "create()", "ready", true, true],
            ["02", "exec(\"npm test\")", "running", true, true],
            ["03", "pause()", "paused · disk only", false, false],
            ["04", "resume()", "running · state intact", true, true],
          ].map(([n, call, state, filled, lime]) => (
            <p key={n as string} className={cx("hv-card__log-row", n === "04" && "is-on")} data-art-target={n === "04" ? "" : undefined}>
              <span className={cx("hv-card__log-dot", !filled && "is-open")}></span>
              <span className="hv-card__log-n">{n}</span>
              <span className="hv-card__log-call">{call}</span>
              <span className={cx("hv-card__log-state", Boolean(lime) && "is-lime")}>{state}</span>
            </p>
          ))}
        </div>
      </Card>
    </>
  );
}

function Teams() {
  return (
    <>
      <Terminal
        title="ULTRA.SH — TEAM"
        status="ACME"
        top={73}
        lines={[
          [["p", "$ "], ["w", "ultra team ls"]],
          [["d", "MEMBER                ROLE      "]],
          [["w", "priya@acme.dev        "], ["m", "owner"]],
          [["w", "sam@acme.dev          "], ["m", "member"]],
          "",
          [["p", "$ "], ["w", "ultra keys create ci"]],
          [["p", "ok "], ["w", "key created  "], ["p", "ultra_sk_••••••••4f2a"]],
          "",
          [["p", "$ "], ["w", "ultra keys ls"]],
          [["d", "NAME          CREATED         LAST USED   "]],
          [["w", "ci            "], ["m", "just now        —"]],
          [["w", "agent         "], ["m", "12 days ago     2 min ago"]],
          "cursor",
        ]}
      />
      <Card label="API keys" status="acme" top={51.5}>
        <p className="hv-card__key">
          <span>ultra_sk_••••••••4f2a</span>
          <span className="hv-card__tag is-on" data-art-target="">
            Copy
          </span>
        </p>
        <p className="hv-card__caption">Members</p>
        <div className="hv-card__members">
          <p className="hv-card__member">
            <span className="hv-card__avatar is-lime">P</span>
            <span className="hv-card__email">priya@acme.dev</span>
            <span className="hv-card__tag is-owner">Owner</span>
          </p>
          <p className="hv-card__member">
            <span className="hv-card__avatar">S</span>
            <span className="hv-card__email">sam@acme.dev</span>
            <span className="hv-card__tag is-member">Member</span>
          </p>
        </div>
      </Card>
    </>
  );
}

function Support() {
  return (
    <>
      <Terminal
        title="ULTRA.SH — SUPPORT"
        status="24/7 · ON DUTY"
        top={95}
        lines={[
          [["p", "$ "], ["w", "ultra support"]],
          [["p", "> "], ["w", "agent-a can't reach my database"]],
          [["p", "ok "], ["w", "ticket opened"]],
          "",
          [["p", "[ana · ultra support] "], ["w", "Hi, I'm Ana. Looking at agent-a now."]],
          [["p", "[ana · ultra support] "], ["w", "Outbound rule on port 5432 was closed."]],
          [["p", "[ana · ultra support] "], ["w", "Opened it. Try again?"]],
          "",
          [["p", "$ "], ["w", "psql $DATABASE_URL -c \"select 1\""]],
          [["p", "ok "], ["w", "connected"]],
          "cursor",
        ]}
      />
      <Card label="Support · ticket open" status="24/7" top={47}>
        <div className="hv-card__chat">
          <span className="hv-card__avatar is-lime is-big">A</span>
          <div className="hv-card__chat-body">
            <p className="hv-card__who">
              <span>Ana</span>
              <span>Ultra support · real person</span>
            </p>
            {/* the reply types out once the card is in (effects.ts); the rest of it holds its place, unseen */}
            <p className="hv-card__bubble" data-card-type="">
              <span data-typed="">Found it: the outbound rule on port 5432 was closed. I opened it, try again?</span>
              <span data-rest="" aria-hidden="true"></span>
            </p>
          </div>
        </div>
        <span className="hv-card__rule"></span>
        <p className="hv-card__duty">Real people on duty, 24/7</p>
      </Card>
    </>
  );
}

export const FEATURE_ART: Record<string, () => ReactNode> = {
  isolation: Isolation,
  pause: PauseResume,
  dashboard: Dashboard,
  sdk: Sdk,
  teams: Teams,
  support: Support,
};
