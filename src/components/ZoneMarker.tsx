import { Cloud, CloudRain, CloudSnow, CloudSun, Sun, Wind } from "lucide-react";
import type { WeatherCondition, Zone } from "../data/zones";
import { WeatherBadge } from "./WeatherBadge";

type ZoneMarkerProps = {
  zone: Zone;
  selected: boolean;
  onSelect: (zoneId: string) => void;
};

const WeatherIcon = ({ condition }: { condition: WeatherCondition }) => {
  const props = { size: 18, strokeWidth: 2.4 };

  if (condition === "sun") return <Sun {...props} />;
  if (condition === "cloud") return <Cloud {...props} />;
  if (condition === "rain") return <CloudRain {...props} />;
  if (condition === "snow") return <CloudSnow {...props} />;
  if (condition === "wind") return <Wind {...props} />;
  return <CloudSun {...props} />;
};

export function ZoneMarker({ zone, selected, onSelect }: ZoneMarkerProps) {
  return (
    <button
      className={`zone-marker ${selected ? "zone-marker--selected" : ""}`}
      style={{ left: `${zone.mapPosition.x}%`, top: `${zone.mapPosition.y}%` }}
      type="button"
      onClick={() => onSelect(zone.id)}
      aria-pressed={selected}
      aria-label={`${zone.name}, ${zone.weather.currentTemperature} graus`}
    >
      <span className="zone-marker__top">
        <WeatherIcon condition={zone.weather.condition} />
        <strong>{zone.weather.currentTemperature}°</strong>
      </span>
      <span className="zone-marker__name">{zone.shortName}</span>
      <span className="zone-marker__badges">
        {zone.hasLiveData ? <WeatherBadge kind="LIVE" compact /> : null}
        {zone.hasWebcam ? <WeatherBadge kind="Webcam" compact /> : null}
      </span>
    </button>
  );
}
