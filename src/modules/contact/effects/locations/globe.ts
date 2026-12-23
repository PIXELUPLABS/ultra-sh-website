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

/**
 * The turning globe: a canvas for the mesh, the dashed frame and the spare nodes, and the cities' own nodes and labels
 * (HTML, over it) moved along with it. It turns a picked city round to the front by the shortest way and sways slowly
 * meanwhile; a new pick on the way bends the movement instead of restarting it. A city's label opens once it has come
 * round (.is-active); what is behind the sphere dims. Runs only while on screen; `onFrame` gets each frame's seconds.
 * With reduced motion nothing moves by itself and a picked city is simply in front.
 */
export function createGlobe(scope: EffectScope, root: HTMLElement, onFrame: (seconds: number) => void): GlobeController | null {
  const canvas = root.querySelector<HTMLCanvasElement>(".globe__art");
  const ctx = canvas?.getContext("2d");
  if (!canvas || !ctx) return null;
  const pins = [...root.querySelectorAll<HTMLElement>(".globe__pin")];
  const labels = pins.map((p) => p.querySelector<HTMLElement>(".globe__label")!);
  const mesh = buildMesh();

  let city = 0;
  let base: Mat3 = rotate(IDENTITY, [0.35, -0.5, 0.2]);
  let spin: Vec3 = [0, 0, 0];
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
      pin.classList.toggle("is-active", i === city && (open || (z > 0.62 && x < limits[i] + 0.11)));
    });
  };

  const advance = (seconds: number) => {
    clock += seconds;
    // small, even steps: the movement is the same at any frame rate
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
      onFrame(seconds);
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
      if (!scope.motion) snap();
      draw();
    }),
  ).observe(root);

  return {
    show(i, atOnce = false) {
      city = i;
      since = 0;
      if (!atOnce && scope.motion) return;
      snap();
      draw();
    },
  };
}
