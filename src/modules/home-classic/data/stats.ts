export interface Stat {
  value: string;
  caption: string;
  sub: string;
}

export const STATS: Stat[] = [
  { value: "5", caption: "/ Cities across the USA,", sub: "Europe and Asia" },
  { value: "24/7", caption: "/ Real people on duty", sub: "for hardware and network" },
  { value: "10G", caption: "/ Dual uplinks on AMD", sub: "EPYC 4005 servers" },
  { value: "0 GB", caption: "/ RAM shared", sub: "with your neighbours" },
  { value: "NVMe", caption: "/ SSD storage on every", sub: "AMD EPYC host" },
  { value: "Root", caption: "/ Full root access on", sub: "every VM you deploy" },
];
