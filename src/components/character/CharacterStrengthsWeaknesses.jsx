import SectionCard from "../ui/SectionCard";

function ListBlock({ title, items, titleColor, borderColor }) {
  return (
    <div className="space-y-4">
      <h3 className={`text-xl font-semibold ${titleColor}`}>{title}</h3>

      <ul className="space-y-3">
        {items.map((item, index) => (
          <li
            key={`${title}-${index}`}
            className={`rounded-2xl border ${borderColor} bg-[#202737]/80 p-4 text-[#e9dfc7] shadow-[0_10px_30px_rgba(0,0,0,0.16)]`}
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function CharacterStrengthsWeaknesses({
  strengths = [],
  weaknesses = [],
}) {
  return (
    <SectionCard title="Pontos Fortes e Fracos">
      <div className="grid gap-6 lg:grid-cols-2">
        <ListBlock
          title="Forças"
          items={strengths}
          titleColor="text-green-500"
          borderColor="border-green-500/10"
        />

        <ListBlock
          title="Fraquezas"
          items={weaknesses}
          titleColor="text-red-500"
          borderColor="border-red-500/10"
        />
      </div>
    </SectionCard>
  );
}