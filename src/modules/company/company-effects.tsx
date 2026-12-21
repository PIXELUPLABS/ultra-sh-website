"use client";

import { useEffect } from "react";
import { initInnerPage } from "@/lib/effects/init-inner-page";
import { initIsoArt } from "@/lib/effects/iso-art";
import { initCompanyHeroIntro } from "./effects/hero-intro";
import { initMapCoords } from "./effects/map-coords";
import { initTeamArt } from "./effects/team-art";
import { initTeamCross } from "./effects/team-cross";
import { initValueTitles } from "./effects/value-titles";
import { initNotchSlide } from "@/modules/home-v2/effects";

/** The company page's behaviour: the shared inner-page chrome (no scroll fills, as on the home page), the hero's intro, the values' animated illustrations and the region maps' coordinates and the cream corners sliding in. */
export function CompanyEffects() {
  useEffect(() => initInnerPage(initCompanyHeroIntro, initIsoArt, initValueTitles, initTeamCross, initTeamArt, initMapCoords, initNotchSlide), []);
  return null;
}
