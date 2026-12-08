/* The team grid as drawn (Figma 2481:1066): four rows of three cells, some left empty. The design now gives
   each person a picture (a photo over its lime block and grid, exported from the design at 2x) and still
   names everyone "Founder name" / "Designation": placeholders, kept word for word until real names are in.
   No LinkedIn profiles are given. */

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
const person = (n: number): Person => ({ name: "Founder name", role: "Designation", photo: `company/team/team-${n}.webp` });
export const TEAM_GRID: (Person | null)[] = [
  null, person(1), null,
  person(2), person(3), null,
  null, person(4), person(5),
  person(6), null, person(7),
];
