import type { Zone } from "../data/zones";
import { ZoneMarker } from "./ZoneMarker";

type ZoneMapProps = {
  zones: Zone[];
  selectedZoneId: string;
  onSelectZone: (zoneId: string) => void;
};

export function ZoneMap({ zones, selectedZoneId, onSelectZone }: ZoneMapProps) {
  return (
    <section className="zone-map" aria-label="Mapa esquematic de zones del Pirineu">
      <div className="zone-map__ridge zone-map__ridge--back" />
      <div className="zone-map__ridge zone-map__ridge--front" />
      <div className="zone-map__axis">
        <span>Oest</span>
        <span>Est</span>
      </div>
      {zones.map((zone) => (
        <ZoneMarker
          key={zone.id}
          zone={zone}
          selected={zone.id === selectedZoneId}
          onSelect={onSelectZone}
        />
      ))}
    </section>
  );
}
