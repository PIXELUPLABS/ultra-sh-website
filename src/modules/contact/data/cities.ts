/* The five locations (Figma 2442:4693, "Where we are"): the list beside the map, the markers on it. Marker
   positions are the cities' centres in the dotted map's own 1392 × 640 frame (contact-world-map.svg); the
   map panel shows that frame scaled (MAP_IN_PANEL), so a city's place in the panel follows from them. */

export interface City {
  id: string;
  name: string;
  /** L/001… */
  code: string;
  /** the list's right-hand label */
  country: string;
  lat: string;
  lon: string;
  /** marker centre in map units */
  x: number;
  y: number;
  /** where the name sits beside the marker */
  label: "right" | "above";
}

export const CITIES: City[] = [
  { id: "dallas", name: "Dallas", code: "L/001", country: "USA", lat: "32.78° N", lon: "96.80° W", x: 109.2, y: 208.2, label: "right" },
  { id: "los-angeles", name: "Los Angeles", code: "L/002", country: "USA", lat: "34.05° N", lon: "118.24° W", x: 34.3, y: 203.65, label: "above" },
  { id: "new-york", name: "New York", code: "L/003", country: "USA", lat: "40.71° N", lon: "74.01° W", x: 189, y: 180.55, label: "right" },
  { id: "amsterdam", name: "Amsterdam", code: "L/004", country: "Netherlands", lat: "52.37° N", lon: "4.90° E", x: 465.15, y: 139.6, label: "right" },
  { id: "singapore", name: "Singapore", code: "L/005", country: "Singapore", lat: "1.35° N", lon: "103.82° E", x: 811.3, y: 318.27, label: "right" },
];

/** The map panel (Figma units: 1042 × 579 at 1440) and where the map's frame sits in it: the dots, drawn at
 * (1.8, 60.5) in their frame, land at (40, 81) and 962.18 wide. */
export const MAP_PANEL = { width: 1042, height: 579 };
const SCALE = 962.1783 / 1079.2;
export const MAP_IN_PANEL = { scale: SCALE, x: 40 - 1.8 * SCALE, y: 81 - 60.5 * SCALE, width: 1392 * SCALE, height: 640 * SCALE };
/** A city's centre in panel units. */
export const inPanel = (c: Pick<City, "x" | "y">) => ({ x: MAP_IN_PANEL.x + c.x * SCALE, y: MAP_IN_PANEL.y + c.y * SCALE });

/** The row under the map: the network, the same in every city. */
export const NETWORK_FACTS: { label: string; value: string }[] = [
  { label: "Network", value: "3Tbps+, spare capacity held" },
  { label: "DDoS protection", value: "In line, on our own network" },
  { label: "Support", value: "24/7, active real people" },
];

export const LOCATIONS_COPY = {
  eyebrow: "Where we are",
  text: "Choose a location near your users. Five cities on our own network, with DDoS mitigation running in line.",
  legend: "5 cities · own network",
} as const;
