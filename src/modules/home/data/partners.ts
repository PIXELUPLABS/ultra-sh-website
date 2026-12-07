export interface Partner {
  name: string;
  relationship: "Partner" | "Investor";
  logo: { src: string; width: number; height: number };
}

export const PARTNERS: Partner[] = [
  { name: "Baxy", relationship: "Partner", logo: { src: "logo-baxy.svg", width: 30, height: 29.3878 } },
  { name: "Server", relationship: "Investor", logo: { src: "logo-server.svg", width: 90.3059, height: 28 } },
  { name: "Runway", relationship: "Investor", logo: { src: "logo-runway.svg", width: 30, height: 30 } },
  { name: "BOxy", relationship: "Partner", logo: { src: "logo-boxy.svg", width: 30, height: 30.001 } },
];
