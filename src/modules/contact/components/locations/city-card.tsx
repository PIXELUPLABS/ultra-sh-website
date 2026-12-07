import { img } from "@/lib/utils/asset";
import { route } from "@/lib/utils/route";
import { LOCATIONS_COPY, NETWORK_ROWS, type City } from "../../data/cities";

/** The selected city's card: kicker, name, a line about it, the network facts and a link to status. */
export function CityCard({ city, index, active }: { city: City; index: number; active: boolean }) {
  const rows = [{ label: "Region", value: city.region }, ...NETWORK_ROWS];
  return (
    <article className="loc__card" data-card={index} hidden={!active} aria-labelledby={`city-${city.id}`}>
      <div className="loc__card-top">
        <div className="loc__card-intro">
          <p className="loc__kicker">
            {city.region} · {city.code}
          </p>
          <h3 className="loc__city" id={`city-${city.id}`}>
            {city.name}
          </h3>
          <p className="loc__about">{city.text}</p>
        </div>
        <dl className="loc__rows">
          {rows.map((r) => (
            <div className="loc__row" key={r.label}>
              <dt>{r.label}</dt>
              <dd>{r.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <a className="loc__status" href={route(LOCATIONS_COPY.status.href)}>
        {LOCATIONS_COPY.status.label}
        <img src={img("icon-arrow-right.svg")} alt="" width={20} height={20} />
      </a>
    </article>
  );
}
