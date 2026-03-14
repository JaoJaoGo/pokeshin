export const ELEMENT_STYLES = {
  anemo: {
    label: "Anemo",
    text: "text-emerald-300",
    softText: "text-emerald-200",
    border: "border-emerald-300/25",
    bg: "bg-emerald-400/10",
    ring: "ring-emerald-300/20",
    gradient: "from-emerald-300/20 to-emerald-500/5",
    rgb: "94,234,212",
  },
  pyro: {
    label: "Pyro",
    text: "text-rose-300",
    softText: "text-rose-200",
    border: "border-rose-300/25",
    bg: "bg-rose-400/10",
    ring: "ring-rose-300/20",
    gradient: "from-rose-300/20 to-orange-500/5",
    rgb: "251,113,133",
  },
  hydro: {
    label: "Hydro",
    text: "text-sky-300",
    softText: "text-sky-200",
    border: "border-sky-300/25",
    bg: "bg-sky-400/10",
    ring: "ring-sky-300/20",
    gradient: "from-sky-300/20 to-blue-500/5",
    rgb: "125,211,252",
  },
  electro: {
    label: "Electro",
    text: "text-violet-300",
    softText: "text-violet-200",
    border: "border-violet-300/25",
    bg: "bg-violet-400/10",
    ring: "ring-violet-300/20",
    gradient: "from-violet-300/20 to-fuchsia-500/5",
    rgb: "196,181,253",
  },
  cryo: {
    label: "Cryo",
    text: "text-cyan-300",
    softText: "text-cyan-200",
    border: "border-cyan-300/25",
    bg: "bg-cyan-400/10",
    ring: "ring-cyan-300/20",
    gradient: "from-cyan-300/20 to-blue-400/5",
    rgb: "103,232,249",
  },
  geo: {
    label: "Geo",
    text: "text-amber-300",
    softText: "text-amber-200",
    border: "border-amber-300/25",
    bg: "bg-amber-400/10",
    ring: "ring-amber-300/20",
    gradient: "from-amber-300/20 to-yellow-500/5",
    rgb: "252,211,77",
  },
  dendro: {
    label: "Dendro",
    text: "text-lime-300",
    softText: "text-lime-200",
    border: "border-lime-300/25",
    bg: "bg-lime-400/10",
    ring: "ring-lime-300/20",
    gradient: "from-lime-300/20 to-green-500/5",
    rgb: "190,242,100",
  },
};

const DEFAULT_ELEMENT_STYLE = {
  label: "Unknown",
  text: "text-[#d9c28b]",
  softText: "text-[#ece2cb]",
  border: "border-[#d8c7a1]/20",
  bg: "bg-[#d8c7a1]/10",
  ring: "ring-[#d8c7a1]/20",
  gradient: "from-[#d8c7a1]/10 to-transparent",
  rgb: "216,199,161",
};

export function getElementStyle(element) {
  if (!element) return DEFAULT_ELEMENT_STYLE;
  return ELEMENT_STYLES[String(element).toLowerCase()] || DEFAULT_ELEMENT_STYLE;
}