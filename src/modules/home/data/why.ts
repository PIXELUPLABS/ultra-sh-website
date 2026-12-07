export const WHY_POINTS = [
  "UN.01 Hosts - Dedicated AMD EPYC 4005 servers with NVMe storage and dual 10G uplinks. Contention monitoring runs on every host, and spare capacity is held in reserve. Real people on duty 24/7 investigate hardware, hypervisor and network issues, live-migrate your VM to spare capacity and recover it after a failure.",
  "UN.02 VMs - Unmanaged cloud VMs with full root access on dedicated cores. You run the OS and apps, we operate the infrastructure underneath. 0 GB of RAM is shared with your neighbours, so a busy host never competes for your CPU or memory, and every VM runs on NVMe storage.",
  "UN.03 People - Real people on support 24/7, from the team behind Ultra.cc. When a fan, PSU or DIMM fails, an engineer checks the host instead of your ticket waiting in a queue. One flat monthly price per VM in USD, in 5 cities across the USA, Europe and Asia.",
];

export type WhyPart = "cpu" | "ram" | "fan";

/** Point 1, 2, 3 → the part of the server drawing each one lifts out. */
export const WHY_PART_ORDER: WhyPart[] = ["cpu", "ram", "fan"];

/** How far (frame units) each part lifts. */
export const WHY_PART_RISE: Record<WhyPart, number> = { cpu: 50, ram: 56, fan: 40 };

export interface WhyCallout {
  part: WhyPart;
  i: number;
  text: string;
  at: [x: number, y: number];
  to: number;
  /** how far (units) the node may slide down and still be on the same face (see placeRow) */
  room: number;
}

/* One callout per point, 14px, pointing left into the black beside the text, in frame units at the
   part's resting place. Nodes sit on the middle of each part's front face (cooler: y 204–352 at x 850;
   RAM bank: 232–312 at x 745), not its top edge: the top of the drawing is what a wide window crops,
   under the nav. */
export const WHY_CALLOUTS: WhyCallout[] = [
  { part: "cpu", i: 0, text: "AMD EPYC 4005", at: [850, 270], to: 600, room: 60 },
  { part: "ram", i: 0, text: "0 GB shared RAM", at: [745, 272], to: 572, room: 36 },
  // its label ends left of the chassis' top-left edge, which crosses the label's height near x 480
  { part: "fan", i: 0, text: "Fans · watched 24/7", at: [566, 332], to: 450, room: 20 },
];
