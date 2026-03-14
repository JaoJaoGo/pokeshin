import characters from "../data/characters.json";

export function mapObjectToArray(data) {
  if (!data || typeof data !== "object") return [];
  return Object.keys(data)
    .sort((a, b) => Number(a) - Number(b))
    .map((key) => data[key]);
}

export function mapEntries(data) {
  if (!data || typeof data !== "object") return [];
  return Object.entries(data).map(([key, value]) => ({
    key,
    ...value,
  }));
}

export function getAllCharacters() {
  return characters;
}

export function getCharacterById(id) {
  return characters.find((character) => character.id === id) ?? null;
}

export function getCharacterBuilds(character) {
  return mapEntries(character?.builds);
}

export function getReplacementWeapons(build) {
  return mapObjectToArray(build?.replacementWeapons);
}

export function getBestArtifacts(build) {
  return mapObjectToArray(build?.bestArtifacts);
}

export function getConstellations(character) {
  return mapObjectToArray(character?.constellations);
}

export function getTalents(character) {
  return mapObjectToArray(character?.talents);
}