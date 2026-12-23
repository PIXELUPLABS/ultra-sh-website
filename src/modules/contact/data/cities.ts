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
  /** the corner of the globe's frame it stands on (lib/globe-model.ts, CORNERS) */
  corner: number;
  /** where it comes to rest when picked, from the globe's centre: right and down, as shares of the frame's radius */
  aim: [number, number];
}

export const CITIES: City[] = [
  { id: "dallas", name: "Dallas", code: "L/001", country: "USA", lat: "32.78° N", lon: "96.80° W", dms: ["32°47′N", "96°48′W"], corner: 0, aim: [0.2, -0.3] },
  { id: "los-angeles", name: "Los Angeles", code: "L/002", country: "USA", lat: "34.05° N", lon: "118.24° W", dms: ["34°03′N", "118°14′W"], corner: 2, aim: [-0.22, 0.14] },
  { id: "new-york", name: "New York", code: "L/003", country: "USA", lat: "40.71° N", lon: "74.01° W", dms: ["40°43′N", "74°01′W"], corner: 10, aim: [-0.3, -0.2] },
  { id: "amsterdam", name: "Amsterdam", code: "L/004", country: "Netherlands", lat: "52.37° N", lon: "4.90° E", dms: ["52°22′N", "4°54′E"], corner: 9, aim: [0.1, 0.26] },
  { id: "singapore", name: "Singapore", code: "L/005", country: "Singapore", lat: "1.35° N", lon: "103.82° E", dms: ["1°21′N", "103°49′E"], corner: 7, aim: [-0.08, -0.36] },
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
