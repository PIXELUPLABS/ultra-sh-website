/* The team grid as drawn: four rows of three cells, some left empty. Only Piyush Singhal has a photo in the
   design; the others show the design's plain placeholder. No LinkedIn profiles are given (see the report). */

export interface Person {
  name: string;
  role: string;
  /** image in public/assets/img; without one, the plain placeholder */
  photo?: string;
}

export const TEAM_COPY = {
  eyebrow: "Team",
  text: "The people who answer your ticket work next to the people who run the servers.",
  aside: "Hardware, network and support under one roof since 2011. Every ticket goes to someone on this team, at any hour.",
  roles: { label: "See open roles", href: "mailto:hello@ultra.sh?subject=Open%20roles" },
} as const;

/** null is an empty cell */
export const TEAM_GRID: (Person | null)[] = [
  null,
  { name: "Piyush Singhal", role: "Director", photo: "company/piyush-singhal.webp" },
  null,
  { name: "Priya Nair", role: "Head of Infrastructure" },
  { name: "Tom Bakker", role: "Network Engineer" },
  null,
  null,
  { name: "Wei Lin Tan", role: "Head of Support" },
  { name: "Marco Rossi", role: "Systems Engineer" },
  { name: "Sofia Alvarez", role: "Support Engineer" },
  null,
  { name: "James Okafor", role: "Billing & Accounts" },
];
