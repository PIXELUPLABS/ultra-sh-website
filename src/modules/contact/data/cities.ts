/* The five locations (Figma 3600:365): the list beside the globe and the nodes on it, plus the network's figures. */

export interface City {
  id: string;
  name: string;
  /** L/001… */
  code: string;
  /** the list's right-hand label */
  country: string;
  lat: string;
  lon: string;
  /** in degrees and minutes, on the globe's label */
  dms: [string, string];
  /** the node's centre on the globe, in its own 634.272 × 547.025 units */
  x: number;
  y: number;
  /** the small label's top-left corner, from the node's centre (same units) */
  tag: [number, number];
  /** the selected label opens to the node's left: always, or on phones only (no room at the right) */
  flip?: "always" | "phone";
}

export const CITIES: City[] = [
  { id: "dallas", name: "Dallas", code: "L/001", country: "USA", lat: "32.78° N", lon: "96.80° W", dms: ["32°47′N", "96°48′W"], x: 466.01, y: 53.62, tag: [4.8, -25.4], flip: "phone" },
  { id: "los-angeles", name: "Los Angeles", code: "L/002", country: "USA", lat: "34.05° N", lon: "118.24° W", dms: ["34°03′N", "118°14′W"], x: 588.94, y: 294.94, tag: [-50.73, -25.25], flip: "always" },
  { id: "new-york", name: "New York", code: "L/003", country: "USA", lat: "40.71° N", lon: "74.01° W", dms: ["40°43′N", "74°01′W"], x: 253.58, y: 333.64, tag: [-51.89, 4.23] },
  { id: "amsterdam", name: "Amsterdam", code: "L/004", country: "Netherlands", lat: "52.37° N", lon: "4.90° E", dms: ["52°22′N", "4°54′E"], x: 341.05, y: 227.99, tag: [4.76, -25.44], flip: "phone" },
  { id: "singapore", name: "Singapore", code: "L/005", country: "Singapore", lat: "1.35° N", lon: "103.82° E", dms: ["1°21′N", "103°49′E"], x: 218.36, y: 146.39, tag: [3.81, -26.02] },
];

/** The network, left of the globe: what is checked off, then its figures. */
export const NETWORK_CHECKS = ["Own network", "Tier-1", "DDoS in line"];
export const NETWORK_STATS: { figure: string; label: string }[] = [
  { figure: "5", label: "Cities" },
  { figure: "3 Tbps+", label: "Spare capacity held" },
  { figure: "24/7", label: "Real people on support" },
];

export const LOCATIONS_COPY = {
  text: "Choose a location near your users. Five cities on our own network, with DDoS mitigation running in line.",
  count: { figure: "5", label: "Cities · own network" },
} as const;
