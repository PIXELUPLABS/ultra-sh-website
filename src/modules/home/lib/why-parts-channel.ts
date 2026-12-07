/** Each point's part of the server drawing, 0 → 1 as it lifts out and lights up. */
export type WhyParts = [cpu: number, ram: number, fan: number];

/**
 * Hands the "Why Ultra" scroll progress (effects/why/why-points.ts) to the drawing (effects/why/init-why-art.ts).
 * A late subscriber gets the latest value straight away.
 */
export interface WhyPartsChannel {
  publish(parts: WhyParts): void;
  subscribe(listener: (parts: WhyParts) => void): () => void;
}

export function createWhyPartsChannel(): WhyPartsChannel {
  let latest: WhyParts | null = null;
  const listeners = new Set<(parts: WhyParts) => void>();
  return {
    publish(parts) {
      latest = parts;
      listeners.forEach((l) => l(parts));
    },
    subscribe(listener) {
      listeners.add(listener);
      if (latest) listener(latest);
      return () => listeners.delete(listener);
    },
  };
}
