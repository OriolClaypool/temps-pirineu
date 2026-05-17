import type { Zone } from "../data/zones";
import { ZoneCard } from "./ZoneCard";

type ZoneListProps = {
  zones: Zone[];
  selectedZoneId: string;
  onSelectZone: (zoneId: string) => void;
};

export function ZoneList({ zones, selectedZoneId, onSelectZone }: ZoneListProps) {
  return (
    <section className="zone-list" aria-label="Llista de zones">
      {zones.map((zone) => (
        <ZoneCard
          key={zone.id}
          zone={zone}
          selected={zone.id === selectedZoneId}
          onSelect={onSelectZone}
        />
      ))}
    </section>
  );
}
