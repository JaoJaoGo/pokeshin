import SectionCard from "../ui/SectionCard";
import { formatStatLabel } from "../../utils/format";

export default function CharacterStats({ stats }) {
  if (!stats) return null;

  const items = [
    { label: "HP", value: stats.hp },
    { label: "ATK", value: stats.atk },
    { label: "DEF", value: stats.def },
    { label: "Ascensão", value: formatStatLabel(stats.ascensionType) },
    { label: "Valor", value: stats.ascensionValue },
  ];

  return (
    <SectionCard title="Stats Base">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {items.map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-[#d8c7a1]/15 bg-[#202737]/80 p-4 shadow-[0_10px_30px_rgba(0,0,0,0.18)]"
          >
            <p className="text-sm font-medium text-[#cdbd98]">{item.label}</p>
            <p className="mt-2 text-xl font-semibold text-[#fffaf0]">
              {item.value}
            </p>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}