/* The compare page's copy, word for word from the Figma "Compare" frame (3549:4207). */

export const HERO = {
  eyebrow: "Compare",
  text: "How Ultra compares with other agent sandboxes on price, speed and what every sandbox includes.",
} as const;

export type StatMark = "cpu" | "price" | "place";

export interface HeroStat {
  icon: StatMark;
  figure: string;
  text: string;
}

export const HERO_STATS: HeroStat[] = [
  { icon: "cpu", figure: "#1", text: "on CPU speed in our test of eight sandbox providers" },
  { icon: "price", figure: "11X", text: "cheaper than the median of eight agent sandbox providers" },
  { icon: "place", figure: "5", text: "Dallas, Los Angeles, New York, Amsterdam, Singapore" },
];
