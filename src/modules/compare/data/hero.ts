/* The compare page's copy, word for word from the Figma "Compare" frame. */

export const HERO = {
  eyebrow: "Compare",
  text: "How Ultra compares with other agent sandboxes on price, speed and what every sandbox includes.",
  /** the readout at the glyph band's top left, as the home hero's status */
  status: ["Sandbox · running", "2 vCPU · 4 GB · 40 GB"],
} as const;

export interface HeroStat {
  label: string;
  figure: string;
  text: string;
}

export const HERO_STATS: HeroStat[] = [
  { label: "CPU", figure: "#1", text: "on CPU speed in our test of eight sandbox providers" },
  { label: "Price", figure: "11×", text: "cheaper than the median of eight agent sandbox providers" },
  { label: "Locations", figure: "5", text: "Dallas, Los Angeles, New York, Amsterdam, Singapore" },
];
