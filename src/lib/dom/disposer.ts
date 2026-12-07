export type Cleanup = () => void;

/**
 * Collects the teardown work of an imperative effect (listeners, observers, frames, DOM changes) so a
 * single `dispose()` undoes all of it, newest first. Lets every page effect be mounted, unmounted and
 * mounted again (React Strict Mode, Fast Refresh) without leaking or doubling up.
 */
export interface Disposer {
  add(cleanup: Cleanup | void | null | undefined): void;
  on<K extends keyof WindowEventMap>(target: Window, type: K, listener: (event: WindowEventMap[K]) => void, options?: AddEventListenerOptions): void;
  on<K extends keyof DocumentEventMap>(target: Document, type: K, listener: (event: DocumentEventMap[K]) => void, options?: AddEventListenerOptions): void;
  on<K extends keyof HTMLElementEventMap>(target: HTMLElement, type: K, listener: (event: HTMLElementEventMap[K]) => void, options?: AddEventListenerOptions): void;
  on(target: EventTarget, type: string, listener: EventListener, options?: AddEventListenerOptions): void;
  observe<T extends { disconnect(): void }>(observer: T): T;
  readonly disposed: boolean;
  dispose(): void;
}

export function createDisposer(): Disposer {
  const cleanups: Cleanup[] = [];
  let disposed = false;
  return {
    add(cleanup) {
      if (cleanup) cleanups.push(cleanup);
    },
    on(target: EventTarget, type: string, listener: EventListener, options?: AddEventListenerOptions) {
      target.addEventListener(type, listener, options);
      cleanups.push(() => target.removeEventListener(type, listener, options));
    },
    observe(observer) {
      cleanups.push(() => observer.disconnect());
      return observer;
    },
    get disposed() {
      return disposed;
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      while (cleanups.length) cleanups.pop()!();
    },
  } as Disposer;
}
