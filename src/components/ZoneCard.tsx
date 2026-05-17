import { CloudRain, Snowflake, Thermometer, Wind } from "lucide-react";
import type { Zone } from "../data/zones";
import { WeatherBadge } from "./WeatherBadge";

type ZoneCardProps = {
  zone: Zone;
  selected: boolean;
  onSelect: (zoneId: string) => void;
};

export function ZoneCard({ zone, selected, onSelect }: ZoneCardProps) {
  return (
    <button
      className={`zone-card ${selected ? "zone-card--selected" : ""}`}
      type="button"
      onClick={() => onSelect(zone.id)}
      aria-pressed={selected}
    >
      <span className="zone-card__header">
        <span>
          <strong>{zone.name}</strong>
          <small>
            {zone.weather.minTemperature}° / {zone.weather.maxTemperature}°
          </small>
        </span>
        <span className="zone-card__temperature">{zone.weather.currentTemperature}°</span>
      </span>

      <span className="zone-card__metrics">
        <span>
          <Wind size={16} />
          {zone.weather.windSpeed} km/h
        </span>
        <span>
          <CloudRain size={16} />
          {zone.weather.precipitationProbability}%
        </span>
        <span>
          <Snowflake size={16} />
          {zone.weather.snowLevel} m
        </span>
        <span>
          <Thermometer size={16} />
          {zone.weather.freezingLevel} m
        </span>
      </span>

      <span className="zone-card__badges">
        {zone.badges.map((badge) => (
          <WeatherBadge key={badge} kind={badge} />
        ))}
      </span>
    </button>
  );
}
