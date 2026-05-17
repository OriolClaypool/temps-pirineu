import { Cloud, CloudRain, CloudSnow, CloudSun, Sun, Wind } from "lucide-react";
import type { WeatherCondition, Zone } from "../data/zones";

type ZoneDetailProps = {
  zone: Zone;
};

const WeatherIcon = ({ condition }: { condition: WeatherCondition }) => {
  const props = { size: 20, strokeWidth: 2.3 };

  if (condition === "sun") return <Sun {...props} />;
  if (condition === "cloud") return <Cloud {...props} />;
  if (condition === "rain") return <CloudRain {...props} />;
  if (condition === "snow") return <CloudSnow {...props} />;
  if (condition === "wind") return <Wind {...props} />;
  return <CloudSun {...props} />;
};

export function ZoneDetail({ zone }: ZoneDetailProps) {
  return (
    <section className="zone-detail" aria-label={`Detall de ${zone.name}`}>
      <div className="zone-detail__summary">
        <span>Zona seleccionada</span>
        <h2>{zone.name}</h2>
        <p>{zone.weather.summary}</p>
      </div>

      <div className="detail-block">
        <h3>24h</h3>
        <div className="hourly-strip">
          {zone.weather.hourly.map((hour) => (
            <div className="hour-tile" key={hour.time}>
              <span>{hour.time}</span>
              <WeatherIcon condition={hour.condition} />
              <strong>{hour.temperature}°</strong>
              <small>{hour.precipitationProbability}%</small>
            </div>
          ))}
        </div>
      </div>

      <div className="detail-block">
        <h3>3 dies</h3>
        <div className="daily-list">
          {zone.weather.daily.map((day) => (
            <div className="daily-row" key={day.day}>
              <span>{day.day}</span>
              <WeatherIcon condition={day.condition} />
              <strong>
                {day.min}° / {day.max}°
              </strong>
              <small>{day.precipitationProbability}% · neu {day.snowLevel} m</small>
            </div>
          ))}
        </div>
      </div>

      <div className="detail-block">
        <h3>Webcams</h3>
        <div className="webcam-grid">
          {zone.weather.webcams.map((webcam) => (
            <div className="webcam-placeholder" key={webcam.name}>
              <span>{webcam.status === "available" ? "Webcam" : "Sense imatge"}</span>
              <strong>{webcam.name}</strong>
            </div>
          ))}
        </div>
      </div>

      <p className="source-note">
        Forecast data shown here is indicative and based on external sources. Check official
        sources for risk activities.
      </p>
    </section>
  );
}
