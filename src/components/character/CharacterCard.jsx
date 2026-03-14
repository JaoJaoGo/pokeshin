import { Link } from "react-router-dom";
import Badge from "../ui/Badge";
import StarRarity from "../ui/StarRarity";
import { formatLabel } from "../../utils/format";
import { getElementStyle } from "../../utils/elements";
import { getRatingStyle } from "../../utils/rating";

export default function CharacterCard({ character }) {
  const elementStyle = getElementStyle(character.element);
  const ratingStyle = getRatingStyle(character.rating);

  return (
    <Link
      to={`/characters/${character.id}`}
      className="group overflow-hidden rounded-[28px] border border-[#d8c7a1]/20 bg-[#263046]/80 shadow-[0_20px_60px_rgba(0,0,0,0.22)] transition duration-300 hover:-translate-y-1.5 hover:border-[#e2c98d]/50"
    >
      <div
        className={`relative aspect-[4/5] overflow-hidden bg-gradient-to-b ${elementStyle.gradient}`}
      >
        <img
          src={character.image}
          alt={character.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />

        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#1d2230] to-transparent" />
      </div>

      <div className="space-y-3 p-4">
        <div>
          <h2 className="text-lg font-bold text-[#f6f1e7]">{character.name}</h2>

          <p className="flex items-center gap-2 text-sm text-[#cdbd98]">
            <StarRarity rarity={character.rarity} />
            <span>•</span>
            <span>{formatLabel(character.function)}</span>
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Badge
            className={`${elementStyle.border} ${elementStyle.bg} ${elementStyle.text}`}
          >
            {formatLabel(character.element)}
          </Badge>

          <Badge className="border-[#d8c7a1]/25 bg-[#d8c7a1]/10 text-[#eadcb8]">
            {formatLabel(character.weapon)}
          </Badge>

          <Badge className="border-[#d8c7a1]/25 bg-[#d8c7a1]/10 text-[#eadcb8]">
            {formatLabel(character.region)}
          </Badge>
        </div>

        <p className={`text-sm font-semibold ${ratingStyle.text} ${ratingStyle.glow}`}>
          Rating: {character.rating}
        </p>
      </div>
    </Link>
  );
}