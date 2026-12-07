import type { EffectScope } from "@/lib/effects/effect-scope";
import { matches } from "../../lib/filter-posts";

/**
 * The archive's search and topic filter: posts that don't match are hidden and moved after the ones that
 * do (so the grid's column and row lines follow the posts still shown); with none left, a short note.
 */
export function initArchiveFilter(scope: EffectScope): void {
  const grid = document.querySelector<HTMLElement>("[data-post-grid]");
  const search = document.querySelector<HTMLInputElement>("[data-archive-search]");
  const empty = document.querySelector<HTMLElement>("[data-archive-empty]");
  if (!grid) return;
  const posts = [...grid.querySelectorAll<HTMLElement>("[data-post]")];
  const topics = [...document.querySelectorAll<HTMLButtonElement>("[data-topic]")];
  let topic = "all";

  const apply = () => {
    const query = search?.value ?? "";
    const shown: HTMLElement[] = [];
    const rest: HTMLElement[] = [];
    posts.forEach((p) => (matches({ topic: p.dataset.topic ?? "", text: p.dataset.text ?? "" }, topic, query) ? shown : rest).push(p));
    shown.forEach((p) => (p.hidden = false));
    rest.forEach((p) => (p.hidden = true));
    grid.append(...shown, ...rest);
    grid.dataset.count = String(shown.length);
    if (empty) empty.hidden = shown.length > 0;
  };

  topics.forEach((b) =>
    scope.on(b, "click", () => {
      topic = b.dataset.topic ?? "all";
      topics.forEach((t) => {
        t.classList.toggle("is-active", t === b);
        t.setAttribute("aria-pressed", String(t === b));
      });
      apply();
    }),
  );
  if (search) scope.on(search, "input", apply);

  scope.add(() => {
    // back to the server-rendered state: every post, in order, under "All"
    if (search) search.value = "";
    topic = "all";
    topics.forEach((t, i) => {
      t.classList.toggle("is-active", i === 0);
      t.setAttribute("aria-pressed", String(i === 0));
    });
    posts.forEach((p) => (p.hidden = false));
    grid.append(...posts);
    delete grid.dataset.count;
    if (empty) empty.hidden = true;
  });
}
