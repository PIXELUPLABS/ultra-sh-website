import { cx } from "@/lib/utils/cx";
import { img } from "@/lib/utils/asset";

interface EyebrowProps {
  label: string;
  /** colour of the bracket mark: lime on black, olive or dark on cream */
  bracket: "lime" | "olive" | "dark";
  /** dark text, for the cream sections */
  dark?: boolean;
  /** "h1" where the label is the page's heading, set small over a display headline */
  as?: "p" | "h1";
  id?: string;
}

/** Small uppercase section label with its bracket mark. */
export function Eyebrow({ label, bracket, dark, as: Tag = "p", id }: EyebrowProps) {
  return (
    <Tag id={id} className={cx("eyebrow", dark && "eyebrow--dark")}>
      <img src={img(`brackets-${bracket}.svg`)} alt="" width={20} height={20} />
      <span>{label}</span>
    </Tag>
  );
}
