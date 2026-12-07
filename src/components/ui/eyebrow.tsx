import { cx } from "@/lib/utils/cx";
import { img } from "@/lib/utils/asset";

interface EyebrowProps {
  label: string;
  /** colour of the bracket mark: lime on black, olive or dark on cream */
  bracket: "lime" | "olive" | "dark";
  /** dark text, for the cream sections */
  dark?: boolean;
  /** sentence case instead of capitals */
  plain?: boolean;
}

/** Small uppercase section label with its bracket mark. */
export function Eyebrow({ label, bracket, dark, plain }: EyebrowProps) {
  return (
    <p className={cx("eyebrow", dark && "eyebrow--dark", plain && "eyebrow--plain")}>
      <img src={img(`brackets-${bracket}.svg`)} alt="" width={20} height={20} />
      <span>{label}</span>
    </p>
  );
}
