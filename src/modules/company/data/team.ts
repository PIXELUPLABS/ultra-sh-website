/* The team grid as drawn (Figma 2481:1066): four rows of three cells, some left empty. The design now gives
   each person a picture (a photo over its lime block and grid, exported from the design at 2x) and still
   names everyone "Founder name" / "Designation": placeholders, kept word for word until real names are in.
   No LinkedIn profiles are given. */

/** A person's picture in layers (images in public/assets/img/company/team, 646 × 810 at 2x): the person cut
 * out, over their lime block (whose glyph pattern comes alive on hover), over the shared pale grid. */
export interface PersonArt {
  person: string;
  /** the lime block with its glyph pattern, on a transparent picture of the same size */
  block: string;
}

export interface Person {
  name: string;
  role: string;
  /** without one, the plain placeholder */
  art?: PersonArt;
}
export const TEAM_COPY = {
  eyebrow: "Team",
  text: "The people who answer your ticket work next to the people who run the servers.",
  aside: "Hardware, network and support under one roof since 2011. Every ticket goes to someone on this team, at any hour.",
  roles: { label: "See open roles", href: "mailto:hello@ultra.sh?subject=Open%20roles" },
} as const;

/** null is an empty cell */
const art = (person: number, block: string): PersonArt => ({
  person: `company/team/team-${person}-person.webp`, block: `company/team/team-block-${block}.webp`,
});
/** the seven pictures as drawn (the first and fifth are the same) */
const ARTS = [art(1, "cd199"), art(2, "75ea2"), art(3, "89882"), art(4, "b970b"), art(1, "ec703"), art(6, "d213f"), art(7, "ec703")];
const person = (n: number): Person => ({ name: "Founder name", role: "Designation", art: ARTS[n - 1] });
export const TEAM_GRID: (Person | null)[] = [
  null, person(1), null,
  person(2), person(3), null,
  null, person(4), person(5),
  person(6), null, person(7),
];
