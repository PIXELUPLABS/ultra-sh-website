export interface Problem {
  /** illustration id (data-pill), keys PROBLEM_ILLUSTRATIONS */
  id: 1 | 2 | 3;
  number: string;
  art: { src: string; alt: string; width: number; height: number };
  title: string;
  /** the title's second, dimmed half and its shade */
  titleDim: string;
  dim: "dim" | "dim2";
  text: string;
  /** wider body copy column */
  wideText?: boolean;
}

export const PROBLEMS: Problem[] = [
  {
    id: 1,
    number: "P/001",
    art: { src: "problem-1.svg", alt: "Isometric drawing of a server board shared by many VMs", width: 280.882, height: 302.784 },
    title: "One host, ",
    titleDim: "sold many times over.",
    dim: "dim",
    text: "When neighbours get busy, your VM competes for the same CPU and memory, and your app slows down.",
  },
  {
    id: 2,
    number: "P/002",
    art: { src: "problem-2.svg", alt: "Isometric drawing of a board with an unmonitored chip", width: 382.977, height: 270.704 },
    title: "Nobody’s watching ",
    titleDim: "the console.",
    dim: "dim2",
    text: "Contention and failing hardware go unnoticed until your users feel it or your alerts wake you up.",
  },
  {
    id: 3,
    number: "P/003",
    art: { src: "problem-3.svg", alt: "Isometric drawing of memory modules with one failed stick", width: 311.939, height: 276.783 },
    title: "When hardware fails, ",
    titleDim: "you’re on your own.",
    dim: "dim2",
    text: "A failed fan, PSU or DIMM means a ticket queue, not an engineer checking the host.",
    wideText: true,
  },
];
