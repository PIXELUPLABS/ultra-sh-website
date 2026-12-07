/** Snapshot of an element's children, to put back exactly (same nodes) after a script rewrote them. */
export function snapshotChildren(el: Element): () => void {
  const nodes = [...el.childNodes];
  return () => el.replaceChildren(...nodes);
}

/** Put `next` where `prev` is; the returned function swaps them back. */
export function swapNode(prev: Element, next: Element): () => void {
  prev.replaceWith(next);
  return () => {
    if (next.isConnected) next.replaceWith(prev);
  };
}
