import type { EffectScope } from "@/lib/effects/effect-scope";
import { CITIES } from "../../data/cities";
import { buildMesh, CORNERS, facing, FRAME_EDGES, IDENTITY, rotate, shortestTurn, turn, type Mat3, type Vec3 } from "../../lib/globe-model";

/* The globe is drawn in the design's own units: 634.272 across, its centre, the sphere's and the frame's radius. */
const WIDTH = 634.272, HEIGHT = 547.025, CX = 307.3, CY = 272.5, SPHERE = 212, FRAME = 285;
/** the canvas reaches this far above and below the globe's box (styles/sections/locations.css, .globe__art) */
const BLEED = 24;
/** dashes along one side of the frame */
const DASHES = 58;
/** how briskly it turns to a city: a critically damped spring, about 3s to come to rest, its pull growing over the first
    second so it sets off gently */
const PULL = 1.75, GATHER = 1;
/** the slow sway it never stops: radians, and seconds a cycle, sideways and up and down */
const SWAY = { x: 0.045, xt: 19, y: 0.09, yt: 14 };

/** in the hand: how closely it follows (a second's share), how soon a thrown globe slows, and the speed (radians a
    second) under which it has come to rest */
const FOLLOW = 20, DRAG = 1.7, REST = 0.3, FASTEST = 7;
/** how much of the page's own scrolling rolls it */
const ROLL = 0.3;

const LINE = "217, 217, 217";
const LIME = "#d0ef0e";

/** the frame's corners no city stands on */
const SPARE = CORNERS.map((_, i) => i).filter((i) => !CITIES.some((c) => c.corner === i));
/** a few of the mesh's own points, marked with a smaller node */
const SPECKS = [17, 96, 171, 238, 305];

const smooth = (from: number, to: number, v: number) => {
  const t = Math.min(1, Math.max(0, (v - from) / (to - from)));
  return t * t * (3 - 2 * t);
};

export interface GlobeController {
  /** Turn city `i` to the front; `at once` without the movement. */
  show(i: number, atOnce?: boolean): void;
}

export interface GlobeEvents {
  /** each frame's seconds, unless it is in the visitor's hand or still running on from it */
  frame(seconds: number): void;
  /** the visitor let go of it and it came to rest, with this city at the front (or none near it) */
  rest(city: number | null): void;
}

/**
 * The turning globe: a canvas for the mesh, the dashed frame and the spare nodes, and the cities' own nodes and labels
 * (HTML, over it) moved along with it. It turns a picked city round to the front by the shortest way and sways slowly
 * meanwhile; a new pick on the way bends the movement instead of restarting it. A city's label opens once it has come
 * round (.is-active); what is behind the sphere dims. Dragging turns it, as does a sideways swipe or wheel over it; let
 * go, it runs on and slows down. Up-and-down scrolling stays the page's, and rolls it a little in passing. Runs only
 * while on screen. With reduced motion it only follows the hand, and a picked city is simply in front.
 */
export function createGlobe(scope: EffectScope, root: HTMLElement, on: GlobeEvents): GlobeController | null {
  const canvas = root.querySelector<HTMLCanvasElement>(".globe__art");
  const ctx = canvas?.getContext("2d");
  if (!canvas || !ctx) return null;
  const pins = [...root.querySelectorAll<HTMLElement>(".globe__pin")];
  const labels = pins.map((p) => p.querySelector<HTMLElement>(".globe__label")!);
  const mesh = buildMesh();

  let city = 0;
  let base: Mat3 = rotate(IDENTITY, [0.35, -0.5, 0.2]);
  let spin: Vec3 = [0, 0, 0];
  /** the turn asked for by the hand or the scrolling and not yet made */
  let push: Vec3 = [0, 0, 0];
  /** held: in the hand; free: let go, not yet drawn to a city */
  let held = false, free = false;
  let clock = 0;
  /** seconds since the city was picked */
  let since = GATHER;
  /** px to one unit */
  let u = 1;
  /** the furthest right each city can come to rest with its label still inside the globe's box */
  let limits = CITIES.map(() => 1);

  const aim = (i: number): Vec3 => facing(Math.min(CITIES[i].aim[0], limits[i]), CITIES[i].aim[1]);
  const snap = () => {
    base = rotate(base, shortestTurn(turn(base, CORNERS[CITIES[city].corner]), aim(city)));
    spin = [0, 0, 0];
  };

  /** still running on after being let go */
  let thrown = false;
  /** the city nearest the front, if one is near it */
  const nearest = (): number | null => {
    const depth = CITIES.map((c) => turn(base, CORNERS[c.corner])[2]);
    const best = depth.indexOf(Math.max(...depth));
    return depth[best] > 0.55 ? best : null;
  };

  const measure = () => {
    const w = root.clientWidth;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    u = w / WIDTH;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round((HEIGHT + BLEED * 2) * u * dpr);
    limits = labels.map((l) => {
      const half = pins[0].offsetWidth / 2;
      // the label's right edge from its node, plus what the sway adds
      const reach = (l.offsetLeft - half + l.offsetWidth) / u + FRAME * SWAY.y;
      return Math.max(-0.6, (WIDTH - reach - CX) / FRAME);
    });
  };

  /** How much of a point shows: all of it, unless the sphere is in front of it. */
  const visible = (x: number, y: number, z: number) => 1 - 0.88 * smooth(0.12, -0.12, z) * (1 - smooth(SPHERE - 6, SPHERE + 20, Math.hypot(x, y)));

  const draw = () => {
    const view = rotate(rotate(base, [0, SWAY.y * Math.sin((clock / SWAY.yt) * Math.PI * 2), 0]), [SWAY.x * Math.sin((clock / SWAY.xt) * Math.PI * 2), 0, 0]);
    const k = canvas.width / WIDTH;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(k, 0, 0, k, CX * k, (CY + BLEED) * k);

    // the frame, its dashes fixed along each side so they turn with it; fainter at the back
    const corners = CORNERS.map((c) => turn(view, c));
    ctx.lineWidth = 1.3;
    FRAME_EDGES.forEach(([a, b]) => {
      const [ax, ay, az] = corners[a], [bx, by, bz] = corners[b];
      const dash = (Math.hypot(bx - ax, by - ay) * FRAME) / (DASHES * 2 - 1);
      ctx.strokeStyle = `rgba(${LINE}, ${(0.13 + 0.27 * smooth(-0.55, 0.25, (az + bz) / 2)).toFixed(3)})`;
      ctx.setLineDash(dash > 0.05 ? [dash, dash] : []);
      ctx.beginPath();
      ctx.moveTo(ax * FRAME, ay * FRAME);
      ctx.lineTo(bx * FRAME, by * FRAME);
      ctx.stroke();
    });
    ctx.setLineDash([]);

    // the mesh's near side, cut where it goes round the edge
    const points = mesh.points.map((p) => turn(view, p));
    ctx.strokeStyle = `rgba(${LINE}, 0.55)`;
    ctx.lineJoin = ctx.lineCap = "round";
    ctx.beginPath();
    mesh.edges.forEach(([a, b]) => {
      let p = points[a], q = points[b];
      if (p[2] <= 0 && q[2] <= 0) return;
      if (p[2] < 0) [p, q] = [q, p];
      const t = q[2] < 0 ? p[2] / (p[2] - q[2]) : 1;
      ctx.moveTo(p[0] * SPHERE, p[1] * SPHERE);
      ctx.lineTo((p[0] + (q[0] - p[0]) * t) * SPHERE, (p[1] + (q[1] - p[1]) * t) * SPHERE);
    });
    ctx.stroke();
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.arc(0, 0, SPHERE, 0, Math.PI * 2);
    ctx.stroke();

    // the spare nodes: small ones on the mesh, the rest on the frame's corners, by turns filled and open
    const node = (x: number, y: number, size: number, filled: boolean, alpha: number) => {
      ctx.globalAlpha = alpha;
      ctx.fillStyle = filled ? LIME : "#2b2b2b";
      ctx.fillRect(x - size / 2, y - size / 2, size, size);
      ctx.lineWidth = 1.2;
      ctx.strokeStyle = filled ? "#d9d9d9" : LIME;
      ctx.strokeRect(x - size / 2 + 0.6, y - size / 2 + 0.6, size - 1.2, size - 1.2);
    };
    SPECKS.forEach((i) => {
      const [x, y, z] = points[i];
      const alpha = smooth(0, 0.2, z);
      if (alpha > 0.01) node(x * SPHERE, y * SPHERE, 6.8, true, alpha);
    });
    SPARE.forEach((i, n) => {
      const [x, y, z] = corners[i];
      node(x * FRAME, y * FRAME, 8.4, n % 2 === 0, visible(x * FRAME, y * FRAME, z));
    });
    ctx.globalAlpha = 1;

    pins.forEach((pin, i) => {
      const [x, y, z] = corners[CITIES[i].corner];
      const front = z > 0.1;
      pin.style.transform = `translate3d(${((CX + x * FRAME) * u).toFixed(2)}px, ${((CY + y * FRAME) * u).toFixed(2)}px, 0)`;
      pin.style.setProperty("--seen", visible(x * FRAME, y * FRAME, z).toFixed(3));
      pin.style.setProperty("--named", smooth(-0.05, 0.3, z).toFixed(3));
      pin.classList.toggle("is-back", !front);
      // the label opens as the city comes round to the front, where there is room for it, and closes as another is picked
      const open = pin.classList.contains("is-active");
      pin.classList.toggle("is-active", i === city && (held || free ? z > 0.3 : open || (z > 0.62 && x < limits[i] + 0.11)));
    });
  };

  const advance = (seconds: number) => {
    clock += seconds;
    // small, even steps: the movement is the same at any frame rate
    const share = 1 - Math.exp(-FOLLOW * seconds);
    const step = push.map((v) => v * share) as Vec3;
    push = push.map((v, i) => v - step[i]) as Vec3;
    base = rotate(base, step);
    if (held) {
      // the speed it would leave the hand at
      spin = spin.map((v, i) => v + (step[i] / seconds - v) * Math.min(1, seconds * 16)) as Vec3;
      const speed = Math.hypot(...spin);
      if (speed > FASTEST) spin = spin.map((v) => (v * FASTEST) / speed) as Vec3;
      return;
    }
    if (free) {
      base = rotate(base, spin.map((v) => v * seconds) as Vec3);
      spin = spin.map((v) => v * Math.exp(-DRAG * seconds)) as Vec3;
      if (thrown && Math.hypot(...spin) < REST) {
        thrown = false;
        on.rest(nearest());
      }
      return;
    }
    const steps = Math.ceil(seconds / 0.008);
    const dt = seconds / steps;
    const to = aim(city);
    for (let s = 0; s < steps; s++) {
      since += dt;
      const grip = PULL * PULL * smooth(-0.15, GATHER, since);
      const pull = shortestTurn(turn(base, CORNERS[CITIES[city].corner]), to);
      spin = spin.map((v, i) => v + (grip * pull[i] - 2 * PULL * v) * dt) as Vec3;
      base = rotate(base, spin.map((v) => v * dt) as Vec3);
    }
  };

  measure();
  snap();
  draw();
  root.dataset.ready = "";
  scope.add(() => {
    delete root.dataset.ready;
    pins.forEach((p) => p.removeAttribute("style"));
  });

  let raf = 0, last = 0;
  const frame = (now: number) => {
    const seconds = Math.min(0.05, last ? (now - last) / 1000 : 0);
    last = now;
    if (seconds > 0) {
      if (!held && !thrown) on.frame(seconds);
      advance(seconds);
      draw();
    }
    raf = requestAnimationFrame(frame);
  };
  const stop = () => {
    cancelAnimationFrame(raf);
    raf = last = 0;
  };
  scope.add(stop);
  if (scope.motion) {
    scope.observe(
      new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) stop();
        else if (!raf) raf = requestAnimationFrame(frame);
      }, { rootMargin: "80px" }),
    ).observe(root);
  }
  scope.observe(
    new ResizeObserver(() => {
      measure();
      if (!scope.motion && !free) snap();
      draw();
    }),
  ).observe(root);

  // ---- in the visitor's hand (the whole panel, so it can be caught beside the sphere too)
  const panel = root.parentElement ?? root;
  const hold = () => {
    if (!held) spin = [0, 0, 0];
    held = free = true;
    thrown = false;
  };
  const release = () => {
    if (!held) return;
    held = false;
    thrown = true;
  };
  /** Turn it as if its surface were moved by (dx, dy) px. */
  const move = (dx: number, dy: number) => {
    const w: Vec3 = [-dy / (SPHERE * u), dx / (SPHERE * u), 0];
    if (scope.motion) {
      push = push.map((v, i) => v + w[i]) as Vec3;
      return;
    }
    base = rotate(base, w);
    draw();
  };

  let pointer = -1, px = 0, py = 0, dragged = false;
  scope.on(panel, "pointerdown", (e) => {
    if (pointer !== -1 || e.button !== 0) return;
    pointer = e.pointerId;
    px = e.clientX;
    py = e.clientY;
    dragged = false;
  });
  scope.on(panel, "pointermove", (e) => {
    if (e.pointerId !== pointer) return;
    // a press that hardly moves is a click on a node
    if (!dragged) {
      if (Math.hypot(e.clientX - px, e.clientY - py) < 5) return;
      dragged = true;
      panel.setPointerCapture(pointer);
      panel.classList.add("is-held");
      hold();
    } else move(e.clientX - px, e.clientY - py);
    px = e.clientX;
    py = e.clientY;
  });
  const letGo = (e: PointerEvent) => {
    if (e.pointerId !== pointer) return;
    pointer = -1;
    panel.classList.remove("is-held");
    if (dragged) release();
  };
  // on the window: a press let go outside the panel before it became a drag has to end as well
  scope.on(window, "pointerup", letGo);
  scope.on(window, "pointercancel", letGo);
  scope.on(panel, "click", (e) => {
    if (dragged) e.stopPropagation();
    dragged = false;
  }, { capture: true });
  scope.add(() => panel.classList.remove("is-held"));

  // a sideways swipe on a trackpad, or a wheel with Shift; straight scrolling is left to the page
  let swipe = 0;
  scope.on(panel, "wheel", (e) => {
    if (e.ctrlKey || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.preventDefault();
    if (pointer !== -1) return;
    hold();
    move(-e.deltaX * (e.deltaMode === 1 ? 16 : 1), 0);
    window.clearTimeout(swipe);
    swipe = window.setTimeout(release, 90);
  }, { passive: false });
  scope.add(() => window.clearTimeout(swipe));

  // the page's scrolling rolls it a little, the way the page goes
  let scrolled = window.scrollY;
  scope.on(window, "scroll", () => {
    const by = window.scrollY - scrolled;
    scrolled = window.scrollY;
    if (!raf || held) return;
    push[0] += (Math.max(-160, Math.min(160, by)) * ROLL) / (SPHERE * u);
  }, { passive: true });

  return {
    show(i, atOnce = false) {
      city = i;
      since = 0;
      held = free = thrown = false;
      if (!atOnce && scope.motion) return;
      snap();
      draw();
    },
  };
}
