import { useMemo, useState } from "react";
import { AppHeader } from "./components/AppHeader";
import { ZoneDetail } from "./components/ZoneDetail";
import { ZoneList } from "./components/ZoneList";
import { ZoneMap } from "./components/ZoneMap";
import { zones } from "./data/zones";

export default function App() {
  const [selectedZoneId, setSelectedZoneId] = useState(zones[0].id);
  const selectedZone = useMemo(
    () => zones.find((zone) => zone.id === selectedZoneId) ?? zones[0],
    [selectedZoneId],
  );

  return (
    <main className="app-shell">
      <AppHeader />
      <ZoneMap zones={zones} selectedZoneId={selectedZoneId} onSelectZone={setSelectedZoneId} />
      <ZoneList zones={zones} selectedZoneId={selectedZoneId} onSelectZone={setSelectedZoneId} />
      <ZoneDetail zone={selectedZone} />
    </main>
  );
}
