import type { WeatherBadgeKind } from "../data/zones";

type WeatherBadgeProps = {
  kind: WeatherBadgeKind;
  compact?: boolean;
};

export function WeatherBadge({ kind, compact = false }: WeatherBadgeProps) {
  const tone = kind === "LIVE" || kind === "Webcam" ? "info" : "alert";

  return (
    <span className={`weather-badge weather-badge--${tone} ${compact ? "weather-badge--compact" : ""}`}>
      {kind}
    </span>
  );
}
