import type { ReactNode } from "react";
import { cssVars } from "@/lib/utils/css-vars";
import { img } from "@/lib/utils/asset";
import { cx } from "@/lib/utils/cx";

/*
 * The feature illustrations (Figma 3583:1535: "Isolation" … "Support"): an app window and a small card over it, on a
 * cream sheet of dithered squares with two lime blocks. Drawn in HTML from the design's text and boxes (not a
 * picture), in --u units (styles/feature-art.css): 1 design px of the 1042px-wide frame, so on desktop 0.1rem, and
 * below 900px the whole picture scales with the panel.
 *
 * Each plays as its feature opens (effects.ts: initFeatureTabs), in the order its `play` lists: "pointer" (a pointer
 * glides onto the [data-art-target] and clicks it), "reply" ([data-card-type] types out), "chart", "card" (the small
 * card rises in) and "type" (its [data-type-line] lines type out). Without the script it stands as drawn.
 */

type Box = [left: number, top: number, width: number, height: number];

/** `backdrop`: its dither (art-dither-*.svg); `blocks`: the two lime blocks; `left`: the window's left edge */
function Stage({ backdrop, blocks, left = 110, play, children }: { backdrop: string; blocks: Box[]; left?: number; play: string; children: ReactNode }) {
  return (
    <div className="hv-art__stage" style={cssVars({ "--left": left })} data-art-play={play}>
      <img className="hv-art__dither" src={img(`home-v2/art-dither-${backdrop}.svg`)} alt="" width={1049} height={509} loading="lazy" />
      {blocks.map(([l, t, w, h]) => (
        <span key={`${l}-${t}`} className="hv-art__block" style={cssVars({ "--l": l, "--t": t, "--w": w, "--h": h })}></span>
      ))}
      {children}
      <span className="hv-pointer">
        <svg viewBox="0 0 16 20" fill="none">
          <path d="M1.5 1.5v15.2l4.1-4 2.9 6.3 2.6-1.1-2.9-6.2h5.6L1.5 1.5Z" fill="#fff" stroke="#0a0a0a" strokeWidth="1.2" strokeLinejoin="round" />
        </svg>
      </span>
    </div>
  );
}

function Win({ url, status, children }: { url: string; status: ReactNode; children: ReactNode }) {
  return (
    <div className="hv-win">
      <div className="hv-win__bar">
        <span className="hv-win__dots">
          <i></i>
          <i></i>
          <i></i>
        </span>
        <p className="hv-win__url">{url}</p>
        <p className="hv-win__status">{status}</p>
      </div>
      <div className="hv-win__body">{children}</div>
    </div>
  );
}

function Card({ label, tag, lime, left, top, width, children }: { label: string; tag: string; lime?: boolean; left: number; top: number; width: number; children: ReactNode }) {
  return (
    <div className="hv-card" style={cssVars({ "--l": left, "--t": top, "--w": width })}>
      <div className="hv-card__head">
        <p>{label}</p>
        <Tag lime={lime}>{tag}</Tag>
      </div>
      {children}
    </div>
  );
}

const Tag = ({ lime, children }: { lime?: boolean; children: ReactNode }) => <span className={cx("hv-tag", lime && "is-lime")}>{children}</span>;

const Button = ({ lime, target, children }: { lime?: boolean; target?: boolean; children: ReactNode }) => (
  <span className={cx("hv-artbtn", lime && "is-lime")} data-art-target={target ? "" : undefined}>
    {children}
  </span>
);

/**
 * A value that reads one way until the pointer's click and morphs to another then (effects.ts). Drawn with the
 * after value, so without the animation the picture shows its end state.
 */
const Swap = ({ before, after }: { before: string; after: string }) => (
  <span data-swap-before={before} data-swap-after={after}>
    {after}
  </span>
);

const Row = ({ k, lime, children }: { k: string; lime?: boolean; children: ReactNode }) => (
  <p className="hv-artrow">
    <span>{k}</span>
    <span className={cx("hv-artrow__val", lime && "is-lime")}>{children}</span>
  </p>
);

/** a terminal's lines: runs of [tone, text]; p lime · w white · m muted */
type Line = Array<["p" | "w" | "m", string]>;
const Lines = ({ lines }: { lines: Line[] }) => (
  <div className="hv-card__term">
    {lines.map((l, i) => (
      <p key={i} className="hv-term__line" data-type-line="">
        {l.map(([tone, text], j) => (
          <span key={j} className={tone}>
            {text}
          </span>
        ))}
      </p>
    ))}
  </div>
);

function Isolation() {
  return (
    <Stage backdrop="isolation" blocks={[[880, 0, 162, 120], [0, 430, 80, 80]]} play="card">
      <Win url="app.ultra.sh/acme/sandboxes" status="Live">
        <div className="hv-win__head">
          <p>Sandboxes</p>
          <Button lime>Create sandbox</Button>
        </div>
        <div className="hv-arttable">
          <p>
            {["Name", "Status", "Isolation", "Uptime"].map((h) => (
              <span key={h}>{h}</span>
            ))}
          </p>
          {[
            ["agent-a", "running", "3h 12m"],
            ["agent-b", "running", "48m"],
            ["review-bot", "paused", "—"],
          ].map(([name, state, uptime]) => (
            <p key={name}>
              <span>{name}</span>
              <span className={cx("hv-arttable__state", state === "running" && "is-lime")}>{state}</span>
              <span>microVM</span>
              <span>{uptime}</span>
            </p>
          ))}
        </div>
      </Win>
      <Card label="agent-a" tag="Isolated" lime left={686} top={239} width={300}>
        <div className="hv-card__rows hv-card__rows--checks">
          {["Firecracker microVM", "Own kernel", "Own file system"].map((k, i) => (
            <p className="hv-artrow" key={k}>
              <span>{k}</span>
              <img src={img("home-v2/art-check.svg")} alt="" width={23} height={25.48} style={cssVars({ "--i": i })} />
            </p>
          ))}
          <p className="hv-card__note">Each agent runs in its own microVM.</p>
        </div>
      </Card>
    </Stage>
  );
}

function PauseResume() {
  return (
    <Stage backdrop="pause" blocks={[[0, 0, 96, 72], [900, 380, 142, 130]]} play="pointer card type">
      <Win url="app.ultra.sh/acme/agent-a" status={<Swap before="Running" after="Paused" />}>
        <div className="hv-win__head">
          <p>agent-a</p>
          <Tag lime>
            <Swap before="Running" after="Paused" />
          </Tag>
        </div>
        <div className="hv-steps">
          {[
            ["Run", "09:12"],
            ["Pause", "09:14 – 11:40"],
            ["Resume", "11:40"],
          ].map(([step, time]) => (
            <div key={step}>
              <p className={cx("hv-steps__step", step === "Pause" && "is-pause")} data-art-target={step === "Pause" ? "" : undefined}>
                {step}
              </p>
              <p className="hv-steps__time">{time}</p>
            </div>
          ))}
        </div>
        <div>
          <Row k="Memory" lime>
            <Swap before="in use" after="kept" />
          </Row>
          <Row k="Running processes" lime>
            <Swap before="running" after="kept" />
          </Row>
          <Row k="Billed while paused">disk only</Row>
        </div>
        <div className="hv-win__btns">
          <Button lime>Resume</Button>
          <Button>Logs</Button>
        </div>
      </Win>
      <Card label="Terminal" tag="Connected" left={624} top={323.5} width={320}>
        <Lines
          lines={[
            [["w", "$ ultra sandbox resume agent-a"]],
            [["p", "ok"], ["m", " resumed · exactly where it left off"]],
          ]}
        />
      </Card>
    </Stage>
  );
}

/* not drawn in Figma: the same window and card as the others, around the hero's install command */
function TerminalSignUp() {
  return (
    <Stage backdrop="teams" blocks={[[920, 0, 122, 100], [0, 400, 110, 110]]} play="type card">
      <Win url="terminal" status="Connected">
        <Lines
          lines={[
            [["p", "$ "], ["w", "curl -fsSL https://ultra.sh/install | sh"]],
            [["p", "ok"], ["m", " ultra installed"]],
            [["p", "$ "], ["w", "ultra signup"]],
            [["m", "email  "], ["w", "priya@acme.dev"]],
            [["m", "code   "], ["w", "••••••"]],
            [["p", "ok"], ["m", " signed up · Starter, $0 a month"]],
            [["p", "$ "], ["w", "ultra sandbox create agent-a"]],
            [["p", "ok"], ["m", " agent-a ready · isolated microVM"]],
          ]}
        />
      </Win>
      <Card label="Account" tag="Ready" lime left={706} top={290} width={280}>
        <div className="hv-card__rows">
          <Row k="Email">priya@acme.dev</Row>
          <Row k="Plan" lime>
            Starter
          </Row>
          <Row k="Sandboxes">1 running</Row>
        </div>
      </Card>
    </Stage>
  );
}

/** each sandbox's CPU: its share, and how many of its bar's ten segments that fills */
const CPU = [
  { name: "agent-a", value: "62%", on: 6, lime: true },
  { name: "agent-b", value: "18%", on: 2 },
  { name: "review-bot", value: "—", on: 0 },
  { name: "ci-runner", value: "91%", on: 9 },
];
const SEGMENTS = Array.from({ length: 10 }, (_, i) => 9 - i);

function Dashboard() {
  return (
    <Stage backdrop="dashboard" blocks={[[0, 360, 120, 150], [940, 0, 102, 90]]} play="chart card">
      <Win url="app.ultra.sh/acme/overview" status="Live">
        <div className="hv-stats">
          {[
            ["3", "Running"],
            ["1", "Paused"],
            ["4", "Sandboxes"],
          ].map(([n, label], i) => (
            <div key={label}>
              <p className={cx("hv-stats__n", i === 0 && "is-lime")} data-card-num="">
                {n}
              </p>
              <p className="hv-stats__label">{label}</p>
            </div>
          ))}
        </div>
        <div className="hv-win__head hv-win__head--small">
          <p>CPU · 4 sandboxes</p>
          <Tag>Now</Tag>
        </div>
        <div className="hv-cpu" data-card-chart="">
          {CPU.map((c, i) => (
            <div key={c.name} className={cx("hv-cpu__col", c.lime && "is-lime")} style={cssVars({ "--col": i })}>
              <p className="hv-cpu__value" data-card-num={c.on ? "" : undefined}>
                {c.value}
              </p>
              <span className="hv-cpu__bar">
                {SEGMENTS.map((n) => (
                  <i key={n} className={cx(n < c.on && "is-on")} style={cssVars({ "--n": n })}></i>
                ))}
              </span>
              <p className="hv-cpu__name">{c.lime ? <Tag lime>{c.name}</Tag> : c.name}</p>
            </div>
          ))}
        </div>
      </Win>
      <Card label="agent-a" tag="Running" lime left={722} top={271} width={260}>
        <div className="hv-card__rows">
          <Row k="CPU" lime>
            62%
          </Row>
          <Row k="Memory">2.1 GB</Row>
          <Row k="Uptime">3h 12m</Row>
        </div>
      </Card>
    </Stage>
  );
}

function Teams() {
  return (
    <Stage backdrop="teams" left={72} blocks={[[0, 0, 130, 90], [930, 410, 112, 100]]} play="card pointer">
      <Win url="app.ultra.sh/acme/settings/team" status="Acme">
        <div className="hv-win__head">
          <p>Members</p>
          <Button lime>Invite</Button>
        </div>
        <div>
          {[
            ["priya", "Owner"],
            ["sam", "Developer"],
            ["lee", "Billing"],
            ["ravi", "Viewer"],
          ].map(([who, role], i) => (
            <p className="hv-member" key={who}>
              <span className={cx("hv-avatar", i === 0 && "is-lime")}>{who[0].toUpperCase()}</span>
              <span className="hv-member__email">{who}@acme.dev</span>
              <Tag lime={i === 0}>{role}</Tag>
            </p>
          ))}
        </div>
        <p className="hv-signin">
          <span>Sign in with</span>
          <Tag>GitHub</Tag>
          <Tag>Two-factor</Tag>
          <Tag>Passkey</Tag>
        </p>
      </Win>
      <Card label="API keys" tag="Acme" left={698} top={280} width={320}>
        <div className="hv-keys">
          <p className="hv-keys__key">
            <span>ultra_sk_••••••••4f2a</span>
            <Button target>Copy</Button>
          </p>
          <p className="hv-keys__row">
            <span>ci</span>
            <span>last used just now</span>
          </p>
          <p className="hv-keys__row">
            <span>agent</span>
            <span>last used 2 min ago</span>
          </p>
        </div>
      </Card>
    </Stage>
  );
}

function Support() {
  return (
    <Stage backdrop="support" blocks={[[910, 0, 132, 120], [0, 380, 90, 130]]} play="reply card type">
      <Win url="app.ultra.sh/acme/support" status="24/7 · On duty">
        <div className="hv-win__head">
          <p>agent-a can&apos;t reach my database</p>
          <Tag lime>Open</Tag>
        </div>
        <div className="hv-chat">
          <span className="hv-avatar hv-avatar--big">A</span>
          <div>
            <p className="hv-chat__who">
              <span>agent-a</span>
              <span>via terminal</span>
            </p>
            <p className="hv-chat__bubble">agent-a can&apos;t reach my database</p>
          </div>
        </div>
        <div className="hv-chat">
          <span className="hv-avatar hv-avatar--big is-lime">A</span>
          <div>
            <p className="hv-chat__who">
              <span>Ana</span>
              <span>Ultra support · real person</span>
            </p>
            {/* the reply types out (effects.ts); the rest of it holds its place, unseen */}
            <p className="hv-chat__bubble is-reply" data-card-type="">
              <span data-typed="">Found it: the outbound rule on port 5432 was closed. I opened it, try again?</span>
              <span data-rest=""></span>
            </p>
          </div>
        </div>
        <p className="hv-duty">Real people on duty, 24/7</p>
      </Win>
      <Card label="Terminal" tag="Connected" left={706} top={354} width={300}>
        <Lines
          lines={[
            [["w", '$ psql $DATABASE_URL -c "select 1"']],
            [["p", "ok"], ["m", " connected"]],
          ]}
        />
      </Card>
    </Stage>
  );
}

export const FEATURE_ART: Record<string, () => ReactNode> = {
  isolation: Isolation,
  pause: PauseResume,
  terminal: TerminalSignUp,
  dashboard: Dashboard,
  teams: Teams,
  support: Support,
};
