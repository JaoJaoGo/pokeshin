import { formatSkillEffect } from "../../utils/text";

export default function FormattedText({ text }) {
  const formatted = formatSkillEffect(text);

  if (formatted.type === "mixed") {
    return (
      <div className="mt-2 space-y-3">
        <p className="text-sm leading-6 text-[#ece2cb]">
          {formatted.intro}
        </p>

        <ul className="space-y-2 text-sm text-[#ece2cb]">
          {formatted.items.map((item, index) => (
            <li key={index} className="flex gap-2">
              <span className="mt-[2px] text-[#d9c28b]">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <p className="mt-2 text-sm leading-6 text-[#ece2cb]">
      {formatted.intro}
    </p>
  );
}