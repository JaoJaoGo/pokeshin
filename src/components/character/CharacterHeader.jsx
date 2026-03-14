import Badge from "../ui/Badge";
import StarRarity from "../ui/StarRarity";
import { formatLabel } from "../../utils/format";
import { getElementStyle } from "../../utils/elements";
import { getRatingStyle } from "../../utils/rating";

export default function CharacterHeader({ character }) {
  const elementStyle = getElementStyle(character.element);
  const ratingStyle = getRatingStyle(character.rating);

  return (
    <section className="grid gap-6 lg:grid-cols-[340px_1fr]">
      <div
        className={`overflow-hidden rounded-[32px] border ${elementStyle.border} bg-[linear-gradient(180deg,#39435a_0%,#2b3347_100%)] shadow-[0_20px_60px_rgba(0,0,0,0.22)]`}
      >
        <img
          src={character.image}
          alt={character.name}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="relative overflow-hidden rounded-[32px] border border-[#d8c7a1]/20 bg-[linear-gradient(135deg,rgba(47,58,80,0.95)_0%,rgba(33,39,55,0.92)_100%)] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.22)] sm:p-8">
        <div
          className={`absolute inset-0 bg-gradient-to-br ${elementStyle.gradient}`}
        />

        <div className="relative space-y-6">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.22em] text-[#d9c28b]">
              Character Profile
            </p>

            <h1 className="text-3xl font-bold tracking-tight text-[#fffaf0] sm:text-4xl">
              {character.name}
            </h1>

            <p className="mt-3 flex items-center gap-2 text-base text-[#d6c8aa]">
              <StarRarity rarity={character.rarity} size="md" />

              <span>•</span>

              <span>
                Rating{" "}
                <span className={`font-semibold ${ratingStyle.text} ${ratingStyle.glow}`}>
                  {character.rating}
                </span>
              </span>
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Badge
              className={`${elementStyle.border} ${elementStyle.bg} ${elementStyle.text}`}
            >
              {formatLabel(character.elementType)} - {formatLabel(character.element)}
            </Badge>

            <Badge className="border-[#d8c7a1]/25 bg-[#d8c7a1]/10 text-[#eadcb8]">
              {formatLabel(character.weapon)}
            </Badge>

            <Badge className="border-[#d8c7a1]/25 bg-[#d8c7a1]/10 text-[#eadcb8]">
              {formatLabel(character.function)}
            </Badge>

            <Badge className="border-[#d8c7a1]/25 bg-[#d8c7a1]/10 text-[#eadcb8]">
              {formatLabel(character.region)}
            </Badge>
          </div>

          {character.description && (
            <div className="max-w-2xl">
              <p className="text-sm leading-7 text-[#ece2cb]/90">
                {character.description}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}