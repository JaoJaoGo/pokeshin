import SectionCard from "../ui/SectionCard";
import { getElementStyle } from "../../utils/elements";
import FormattedText from "../ui/FormattedText";

export default function CharacterTalents({ talents = [], element }) {
  if (!talents.length) return null;

  const elementStyle = getElementStyle(element);

  return (
    <SectionCard
      title={<span className={elementStyle.text}>Talentos Passivos</span>}
    >
      <div className="grid gap-4">
        {talents.map((talent, index) => (
          <div
            key={`${talent.name}-${index}`}
            className={`rounded-[24px] border ${elementStyle.border} bg-[#202737]/85 p-5 shadow-[0_12px_32px_rgba(0,0,0,0.18)]`}
          >
            <h3 className={`text-lg font-semibold ${elementStyle.text}`}>
              {talent.name}
            </h3>

            <p className="mt-2 leading-7 text-[#ece2cb]">
              <FormattedText text={talent.effect} />
            </p>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}