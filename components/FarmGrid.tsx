import FarmCard from "../components/FarmCard";
import type { Farm } from "../constants/demoData";

export default function FarmGrid({ farms }: { farms: Farm[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {farms.map((f) => (
        <FarmCard key={f.id} farm={f} />
      ))}
    </div>
  );
}
