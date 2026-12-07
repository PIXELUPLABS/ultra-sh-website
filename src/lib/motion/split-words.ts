export interface SplitWords {
  /** the inner span of every word, the part that moves */
  words: HTMLElement[];
  /** put the original text nodes back */
  revert(): void;
}

/**
 * Wrap every word of a headline in <span class="w"><span class="w__i">word</span></span> (the outer span
 * clips, the inner one rises into view). Runs of whitespace become one space; <br> and the indent
 * spacer (.ind) are left alone, other inline elements (.dim) are split inside.
 */
export function splitWords(el: HTMLElement): SplitWords {
  const replaced: { text: Text; nodes: Node[]; parent: Node; next: Node | null }[] = [];
  const walk = (node: Node) => {
    [...node.childNodes].forEach((n) => {
      if (n.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        (n.nodeValue ?? "").split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            frag.appendChild(document.createTextNode(" "));
            return;
          }
          const w = document.createElement("span");
          w.className = "w";
          const i = document.createElement("span");
          i.className = "w__i";
          i.textContent = part;
          w.appendChild(i);
          frag.appendChild(w);
        });
        replaced.push({ text: n as Text, nodes: [...frag.childNodes], parent: node, next: n.nextSibling });
        (n as Text).replaceWith(frag);
      } else if (n instanceof HTMLElement && n.tagName !== "BR" && !n.classList.contains("ind")) {
        walk(n);
      }
    });
  };
  walk(el);
  return {
    words: [...el.querySelectorAll<HTMLElement>(".w__i")],
    revert() {
      // newest first, so each text node goes back beside siblings that are already restored
      [...replaced].reverse().forEach(({ text, nodes, parent, next }) => {
        const first = nodes.find((x) => x.parentNode === parent);
        parent.insertBefore(text, first ?? (next && next.parentNode === parent ? next : null));
        nodes.forEach((x) => x.parentNode?.removeChild(x));
      });
      replaced.length = 0;
    },
  };
}
