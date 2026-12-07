/* The five locations. Dallas is the Figma design's card word for word; the other cards follow it with
   each city's own facts (region from the Company page, coordinates). Positions are the markers' centres
   in the map's 1392 × 640 frame. */

export interface City {
  id: string;
  name: string;
  /** L/001… */
  code: string;
  /** the card's kicker and Region row */
  region: string;
  lat: string;
  lon: string;
  text: string;
  /** marker centre in map units */
  x: number;
  y: number;
  /** where the name sits beside the marker */
  label: "right" | "above";
}

/** The card's rows shared by every location (the network is the same everywhere). */
export const NETWORK_ROWS: { label: string; value: string }[] = [
  { label: "Network", value: "3Tbps+, spare capacity held" },
  { label: "DDoS protection", value: "In line, on our own network" },
  { label: "Support", value: "24/7, people who run the platform" },
];

export const CITIES: City[] = [
  {
    id: "dallas", name: "Dallas", code: "L/001", region: "USA", lat: "32.78° N", lon: "96.80° W", x: 109.2, y: 208.2, label: "right",
    text: "Choose a location near your users. Dallas is one of three cities in the USA, with Los Angeles and New York.",
  },
  {
    id: "los-angeles", name: "Los Angeles", code: "L/002", region: "USA", lat: "34.05° N", lon: "118.24° W", x: 34.3, y: 203.65, label: "above",
    text: "Choose a location near your users. Los Angeles is one of three cities in the USA, with Dallas and New York.",
  },
  {
    id: "new-york", name: "New York", code: "L/003", region: "USA", lat: "40.71° N", lon: "74.01° W", x: 189, y: 180.55, label: "right",
    text: "Choose a location near your users. New York is one of three cities in the USA, with Dallas and Los Angeles.",
  },
  {
    id: "amsterdam", name: "Amsterdam", code: "L/004", region: "Europe", lat: "52.37° N", lon: "4.90° E", x: 465.15, y: 139.6, label: "right",
    text: "Choose a location near your users. Amsterdam is our city in Europe.",
  },
  {
    id: "singapore", name: "Singapore", code: "L/005", region: "Asia", lat: "1.35° N", lon: "103.82° E", x: 811.3, y: 318.27, label: "right",
    text: "Choose a location near your users. Singapore is our city in Asia.",
  },
];

/** The map's frame in map units, and the part of it shown below 900px (the dots, without the empty right). */
export const MAP_FRAME = { width: 1392, height: 640 };
export const MAP_CROP = { x: 0, y: 40, width: 1090, height: 520 };

export const LOCATIONS_COPY = {
  eyebrow: "Where we are",
  text: "Choose a location near your users. Five cities on our own network, with DDoS mitigation running in line.",
  status: { label: "View status", href: "/" },
} as const;
