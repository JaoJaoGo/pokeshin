const LABEL_MAP = {
  hp: "HP",
  atk: "ATK",
  def: "DEF",

  hpPercent: "HP%",
  atkPercent: "ATK%",
  defPercent: "DEF%",

  critRate: "Taxa Crítica",
  critDamage: "Dano Crítico",
  energyRecharge: "Recarga de Energia",
  elementalMastery: "Proficiência Elemental",
  healingBonus: "Bônus de Cura",
  physicalDamageBonus: "Bônus de Dano Físico",

  subDps: "Sub DPS",
  mainDps: "Main DPS",

  "sub-dps": "Sub DPS",
  "main-dps": "Main DPS",
  support: "Support",
  healer: "Healer",
  shielder: "Shielder",
  buffer: "Buffer",
  debuffer: "Debuffer",
  driver: "Driver",
  battery: "Battery",

  anemo: "Anemo",
  pyro: "Pyro",
  hydro: "Hydro",
  electro: "Electro",
  cryo: "Cryo",
  geo: "Geo",
  dendro: "Dendro",

  sword: "Sword",
  claymore: "Claymore",
  polearm: "Polearm",
  catalyst: "Catalyst",
  bow: "Bow",

  vision: "Vision",
};

function toSpacedLabel(value) {
  return String(value)
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/[-_]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function titleCasePreservingShortcuts(value) {
  return value
    .split(" ")
    .map((word) => {
      const upperWord = word.toUpperCase();

      if (["HP", "ATK", "DEF", "DPS"].includes(upperWord)) {
        return upperWord;
      }

      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(" ");
}

export function formatLabel(value) {
  if (!value) return "-";

  const raw = String(value).trim();

  if (LABEL_MAP[raw]) {
    return LABEL_MAP[raw];
  }

  const normalizedLower = raw.toLowerCase();
  if (LABEL_MAP[normalizedLower]) {
    return LABEL_MAP[normalizedLower];
  }

  const spaced = toSpacedLabel(raw);
  return titleCasePreservingShortcuts(spaced);
}

export function formatStatLabel(value) {
  return formatLabel(value);
}