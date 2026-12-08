/* Locations: one card per region. Each card's map shows the shared dotted world map, moved so the region
   sits in view, with crosshair lines through the main city. Positions are px of the 322 × 220 frame. */

export interface Region {
  id: string;
  name: string;
  cities: { name: string; code: string }[];
  /** where the world map's top left sits */
  map: { x: number; y: number };
  /** the crosshair: the main city's marker centre */
  cross: { x: number; y: number };
  /** each city's marker (top left of its 8px square) and label box (top left); main = ringed, white label;
      lat / lon: the city's coordinates (degrees, south and west negative), which place the map's degrees */
  markers: { code: string; x: number; y: number; lx: number; ly: number; main?: boolean; lat: number; lon: number }[];
}

export const REGIONS_COPY = {
  eyebrow: "Locations",
  text: "Deploy close to your users. Every location runs on our own network.",
  aside: "Not sure where to deploy? Pick the city closest to most of your users.",
  compare: { label: "Compare locations", href: "/contact#locations" },
  deploy: { label: "Deploy here", href: "/#pricing" },
} as const;

export const REGIONS: Region[] = [
  {
    id: "us", name: "United States",
    cities: [{ name: "Dallas", code: "DAL" }, { name: "Los Angeles", code: "LAX" }, { name: "New York", code: "NYC" }],
    map: { x: 35, y: -8 }, cross: { x: 121, y: 110 },
    markers: [
      { code: "DAL", x: 117, y: 106, lx: 133, ly: 101, main: true, lat: 32.78, lon: -96.8 },
      { code: "LAX", x: 57, y: 103, lx: 27, ly: 98, lat: 34.05, lon: -118.24 },
      { code: "NYC", x: 181, y: 84, lx: 193, ly: 79, lat: 40.71, lon: -74.01 },
    ],
  },
  {
    id: "eu", name: "Europe", cities: [{ name: "Amsterdam", code: "AMS" }],
    map: { x: -260, y: 0 }, cross: { x: 111, y: 63 },
    markers: [{ code: "AMS", x: 107, y: 59, lx: 123, ly: 54, main: true, lat: 52.37, lon: 4.9 }],
  },
  {
    id: "asia", name: "Asia", cities: [{ name: "Singapore", code: "SIN" }],
    map: { x: -507, y: -86 }, cross: { x: 141, y: 120 },
    markers: [{ code: "SIN", x: 137, y: 116, lx: 153, ly: 111, main: true, lat: 1.35, lon: 103.82 }],
  },
];
