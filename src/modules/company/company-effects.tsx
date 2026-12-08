"use client";

import { useEffect } from "react";
import { initInnerPage } from "@/lib/effects/init-inner-page";
import { initIsoArt } from "@/lib/effects/iso-art";
import { initCompanyHeroIntro } from "./effects/hero-intro";
import { initMapCoords } from "./effects/map-coords";
import { initTeamArt } from "./effects/team-art";
import { initTeamCross } from "./effects/team-cross";
import { initValueTitles } from "./effects/value-titles";

/** The company page's behaviour: the shared inner-page chrome (with the scroll text reveals), the hero's intro, the values' animated illustrations and the region maps' coordinates. */
export function CompanyEffects() {
  useEffect(() => initInnerPage(initCompanyHeroIntro, initIsoArt, initValueTitles, initTeamCross, initTeamArt, initMapCoords), []);
  return null;
}
