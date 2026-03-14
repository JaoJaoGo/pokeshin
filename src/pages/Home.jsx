import { useMemo, useState } from "react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import PageContainer from "../components/layout/PageContainer";
import SearchBar from "../components/filters/SearchBar";
import CharacterFilters from "../components/filters/CharacterFilters";
import CharacterCard from "../components/character/CharacterCard";
import { getAllCharacters } from "../utils/character";
import { filterCharacters, getUniqueValues } from "../utils/filters";

export default function Home() {
  const characters = getAllCharacters();

  const [filters, setFilters] = useState({
    search: "",
    element: "",
    weapon: "",
    region: "",
    rarity: "",
    functionType: "",
  });

  function handleFilterChange(key, value) {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  }

  const filteredCharacters = useMemo(() => {
    return filterCharacters(characters, filters);
  }, [characters, filters]);

  const elements = getUniqueValues(characters, "element");
  const weapons = getUniqueValues(characters, "weapon");
  const regions = getUniqueValues(characters, "region");
  const rarities = getUniqueValues(characters, "rarity");
  const functions = getUniqueValues(characters, "function");

  return (
    <div className="min-h-screen bg-transparent text-[#f6f1e7]">
      <Header />

      <PageContainer>
        <section className="relative mb-8 overflow-hidden rounded-[32px] border border-[#d8c7a1]/20 bg-[linear-gradient(135deg,rgba(47,58,80,0.95)_0%,rgba(33,39,55,0.92)_100%)] px-6 py-10 shadow-[0_20px_80px_rgba(0,0,0,0.22)] sm:px-8 lg:px-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(226,201,141,0.14),transparent_30%)]" />

          <div className="relative space-y-6">
            <div className="max-w-3xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#d9c28b]">
                Arquivo Teyvat
              </p>

              <h1 className="text-4xl font-bold tracking-tight text-[#fffaf0] sm:text-5xl">
                Pokeshin
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-7 text-[#d6c8aa] sm:text-lg">
                Explore builds, stats, talentos e constelações dos personagens
                de Genshin.
              </p>
            </div>

            <SearchBar
              value={filters.search}
              onChange={(value) => handleFilterChange("search", value)}
            />
          </div>
        </section>

        <section className="mb-8">
          <CharacterFilters
            filters={filters}
            onChange={handleFilterChange}
            elements={elements}
            weapons={weapons}
            regions={regions}
            rarities={rarities}
            functions={functions}
          />
        </section>

        <section>
          <div className="mb-5 flex items-center justify-between gap-4">
            <h2 className="text-2xl font-semibold text-[#f6f1e7]">
              Personagens
            </h2>

            <p className="text-sm text-[#d2c2a0]">
              {filteredCharacters.length} personagem(ns) encontrado(s)
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredCharacters.map((character) => (
              <CharacterCard key={character.id} character={character} />
            ))}
          </div>
        </section>
      </PageContainer>

      <Footer />
    </div>
  );
}