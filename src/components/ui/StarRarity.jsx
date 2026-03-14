export default function StarRarity({ rarity = 4, size = "sm" }) {
  const count = Number(rarity) || 0;

  const color =
    count === 5
      ? "text-amber-300 drop-shadow-[0_0_6px_rgba(252,211,77,0.6)]"
      : "text-violet-300 drop-shadow-[0_0_6px_rgba(196,181,253,0.6)]";

  const sizeClass =
    size === "lg"
      ? "text-lg"
      : size === "md"
      ? "text-base"
      : "text-sm";

  return (
    <span className={`inline-flex ${sizeClass} ${color}`}>
      {Array.from({ length: count }).map((_, i) => (
        <span key={i}>★</span>
      ))}
    </span>
  );
}