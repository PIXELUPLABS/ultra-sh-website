import { BleedImage } from "@/components/ui/bleed-image";
import { cssVars } from "@/lib/utils/css-vars";
import { img } from "@/lib/utils/asset";
import { WHY_ART_PIECES, WHY_ART_ROTORS } from "../../data/why-art-pieces";

const ROLE = /^(cpu|ram|fan)(\d)$/;

/**
 * The server line drawing, one exported layer per piece. Pieces with a role are the parts each point
 * lifts out (data-part / data-i; fan rotors also data-rotor): effects/why animates them.
 */
export function WhyArt() {
  return (
    <div className="why__art" data-art="" aria-hidden="true">
      {WHY_ART_PIECES.map(([file, inset, bleed, role], n) => {
        const m = role ? ROLE.exec(role) : null;
        const src = img(`art5/${file}.svg`);
        return (
          <span
            className="pc"
            style={m ? cssVars({ "--k": m[2] }, { inset }) : { inset }}
            {...(m && { "data-part": m[1], "data-i": m[2] })}
            {...(m && WHY_ART_ROTORS.has(file) && { "data-rotor": "" })}
            key={n}
          >
            {bleed ? <BleedImage src={src} inset={bleed} decoding="async" loading="lazy" /> : <img src={src} alt="" decoding="async" loading="lazy" />}
          </span>
        );
      })}
    </div>
  );
}
