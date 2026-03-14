export function filterCharacters(characters, filters) {
    const { search, element, weapon, region, rarity, functionType } = filters;

    return characters.filter((character) => {
        const matchesSearch = !search || character.name.toLowerCase().includes(search.toLowerCase());

        const matchesElement = !element || character.element === element;
        const matchesWeapon = !weapon || character.weapon === weapon;
        const matchesRegion = !region || character.region === region;
        const matchesRarity = !rarity || String(character.rarity) === String(rarity);
        const matchesFunction = !functionType || character.function === functionType;

        return (
            matchesSearch &&
            matchesElement &&
            matchesWeapon &&
            matchesRegion &&
            matchesRarity &&
            matchesFunction
        );
    });
}

export function getUniqueValues(items, key) {
    return [...new Set(items.map((item) => item[key]).filter(Boolean))].sort();
}