import { Link, useParams } from "react-router-dom";
import Header from "../components/layout/Header";
import PageContainer from "../components/layout/PageContainer";
import CharacterHeader from "../components/character/CharacterHeader";
import CharacterStats from "../components/character/CharacterStats";
import CharacterStrengthsWeaknesses from "../components/character/CharacterStrengthsWeaknesses";
import CharacterBuilds from "../components/character/CharacterBuilds";
import CharacterConstellations from "../components/character/CharacterConstellations";
import CharacterTalents from "../components/character/CharacterTalents";
import {
  getCharacterById,
  getCharacterBuilds,
  getConstellations,
  getTalents,
} from "../utils/character";

export default function CharacterDetails() {
  const { id } = useParams();
  const character = getCharacterById(id);

  if (!character) {
    return (
      <div className="min-h-screen bg-transparent text-[#f6f1e7]">
        <Header />

        <PageContainer>
          <div className="rounded-[28px] border border-[#d8c7a1]/20 bg-[#263046]/80 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.22)]">
            <h1 className="text-2xl font-bold text-[#fffaf0]">
              Personagem não encontrado
            </h1>

            <Link
              to="/"
              className="mt-4 inline-block text-[#d9c28b] underline underline-offset-4"
            >
              Voltar para a home
            </Link>
          </div>
        </PageContainer>
      </div>
    );
  }

  const builds = getCharacterBuilds(character);
  const constellations = getConstellations(character);
  const talents = getTalents(character);

  return (
    <div className="min-h-screen bg-transparent text-[#f6f1e7]">
      <Header />

      <PageContainer>
        <div className="mb-6">
          <Link
            to="/"
            className="inline-flex items-center rounded-full border border-[#d8c7a1]/20 bg-[#263046]/70 px-4 py-2 text-sm font-medium text-[#e6d7b0] transition hover:border-[#e2c98d] hover:bg-[#d8c7a1]/10"
          >
            ← Voltar
          </Link>
        </div>

        <div className="space-y-6">
          <CharacterHeader character={character} />
          <CharacterStats stats={character.stats} />
          <CharacterStrengthsWeaknesses
            strengths={character.strengths}
            weaknesses={character.weaknesses}
          />
          <CharacterBuilds builds={builds} element={character.element} />
          <CharacterConstellations
            constellations={constellations}
            imageCons={character.imageCons}
            element={character.element}
          />
          <CharacterTalents talents={talents} element={character.element} />
        </div>
      </PageContainer>
    </div>
  );
}