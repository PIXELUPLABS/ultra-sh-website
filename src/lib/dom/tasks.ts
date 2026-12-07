/** A short pause that lets the browser handle input and paint before the next piece of work. */
function nextTask(): Promise<void> {
  const s = (globalThis as { scheduler?: { yield?: () => Promise<void> } }).scheduler;
  if (s?.yield) return s.yield();
  return new Promise((resolve) => {
    const ch = new MessageChannel();
    ch.port1.onmessage = () => resolve();
    ch.port2.postMessage(null);
  });
}

/**
 * Runs `steps` in order, each in its own task, so long start-up work is split into short pieces the
 * browser can respond between. Stops early (the remaining steps never run) once `cancelled()` is true.
 */
export async function runInTasks(steps: ReadonlyArray<() => void | "stop">, cancelled: () => boolean): Promise<void> {
  for (const step of steps) {
    if (cancelled()) return;
    if (step() === "stop") return;
    await nextTask();
  }
}
