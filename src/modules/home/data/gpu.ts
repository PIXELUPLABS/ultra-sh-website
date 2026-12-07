export const GPU_SPEC = ["AMD EPYC 4005", "Dedicated cores, 0 GB shared"];

/** Leader lines, drawn in from their bottom node as the GPU assembles. */
export const GPU_CALLOUT_LINES = [
  { left: "19.6rem", top: "2.1rem", height: "10.4rem" },
  { left: "36.9rem", top: "10.2rem", height: "21rem" },
  { left: "20.5rem", top: "36.6rem", height: "15.6rem" },
  { left: "2.3rem", top: "21.2rem", height: "23.6rem" },
];

/** Labels, each centred on its line; `up` labels hang above their line. */
export const GPU_CALLOUT_LABELS = [
  { text: "FAN SHROUD", left: "20rem", top: "1.3rem", up: true },
  { text: "HEAT PIPES", left: "37.3rem", top: "9.3rem", up: true },
  { text: "HEATSINK", left: "2.7rem", top: "45.6rem" },
  { text: "GPU DIE", left: "20.9rem", top: "53.1rem" },
];
