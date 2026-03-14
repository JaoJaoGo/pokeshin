export const RATING_STYLES = {
  S: {
    text: "text-amber-300",
    softText: "text-amber-200",
    border: "border-amber-300/30",
    bg: "bg-amber-400/10",
    glow: "drop-shadow-[0_0_8px_rgba(252,211,77,0.55)]",
    label: "S",
  },
  A: {
    text: "text-emerald-300",
    softText: "text-emerald-200",
    border: "border-emerald-300/30",
    bg: "bg-emerald-400/10",
    glow: "drop-shadow-[0_0_8px_rgba(110,231,183,0.45)]",
    label: "A",
  },
  B: {
    text: "text-sky-300",
    softText: "text-sky-200",
    border: "border-sky-300/30",
    bg: "bg-sky-400/10",
    glow: "drop-shadow-[0_0_8px_rgba(125,211,252,0.4)]",
    label: "B",
  },
  C: {
    text: "text-slate-300",
    softText: "text-slate-200",
    border: "border-slate-300/25",
    bg: "bg-slate-400/10",
    glow: "drop-shadow-[0_0_6px_rgba(203,213,225,0.25)]",
    label: "C",
  },
  D: {
    text: "text-zinc-400",
    softText: "text-zinc-300",
    border: "border-zinc-400/20",
    bg: "bg-zinc-500/10",
    glow: "",
    label: "D",
  },
};

const DEFAULT_RATING_STYLE = {
  text: "text-[#d9c28b]",
  softText: "text-[#ece2cb]",
  border: "border-[#d8c7a1]/20",
  bg: "bg-[#d8c7a1]/10",
  glow: "",
  label: "-",
};

export function getRatingStyle(rating) {
  if (!rating) return DEFAULT_RATING_STYLE;
  return RATING_STYLES[String(rating).toUpperCase()] || DEFAULT_RATING_STYLE;
}