import SectionCard from "../ui/SectionCard";
import {
  getBestArtifacts,
  getReplacementWeapons,
} from "../../utils/character";
import { formatLabel } from "../../utils/format";
import { getElementStyle } from "../../utils/elements";
import FormattedText from "../ui/FormattedText";
import StarRarity from "../ui/StarRarity";

function WeaponCard({ weapon, title }) {
  if (!weapon) return null;

  return (
    <div className="rounded-[24px] border border-[#d8c7a1]/15 bg-[#202737]/85 p-4 shadow-[0_12px_32px_rgba(0,0,0,0.18)]">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#d9c28b]">
        {title}
      </p>

      <div className="flex gap-4">
        <img
          src={weapon.image}
          alt={weapon.name}
          className="h-20 w-20 rounded-2xl object-cover"
        />

        <div className="space-y-1">
          <h4 className="text-lg font-semibold text-[#fffaf0]">{weapon.name}</h4>
          <p className="text-sm text-[#d6c8aa]">
            <StarRarity rarity={weapon.rarity} />
            {" • Base ATK: " + weapon.baseAtk}
          </p>
          <p className="text-sm text-[#d6c8aa]">
            {weapon.substat}: {weapon.value}
          </p>
          <p className="text-sm text-[#d6c8aa]">Refino {weapon.refinement}</p>
        </div>
      </div>

      <p className="mt-4 text-sm leading-6 text-[#ece2cb]">
        <FormattedText text={weapon.skillEffect} />
      </p>
    </div>
  );
}

function ArtifactCard({ artifact }) {
  return (
    <div className="rounded-[24px] border border-[#d8c7a1]/15 bg-[#202737]/85 p-4 shadow-[0_12px_32px_rgba(0,0,0,0.18)]">
      <div className="flex gap-4">
        <img
          src={artifact.image}
          alt={artifact.name}
          className="h-20 w-20 rounded-2xl object-cover"
        />

        <div>
          <h4 className="text-lg font-semibold text-[#fffaf0]">{artifact.name}</h4>
          <p className="mt-2 text-sm text-[#ece2cb]">
            <strong className="text-[#d9c28b]">2 peças:</strong> {artifact["2pc"]}
          </p>
          <p className="mt-1 text-sm text-[#ece2cb]">
            <strong className="text-[#d9c28b]">4 peças:</strong> {artifact["4pc"]}
          </p>
        </div>
      </div>
    </div>
  );
}

function InfoBox({ title, children }) {
  return (
    <div className="rounded-[24px] border border-[#d8c7a1]/15 bg-[#202737]/85 p-4 shadow-[0_12px_32px_rgba(0,0,0,0.18)]">
      <h3 className="mb-3 text-lg font-semibold text-[#fffaf0]">{title}</h3>
      {children}
    </div>
  );
}

export default function CharacterBuilds({ builds = [], element }) {
  if (!builds.length) return null;

  const elementStyle = getElementStyle(element);

  return (
    <div className="space-y-6">
      {builds.map((build) => {
        const replacementWeapons = getReplacementWeapons(build);
        const bestArtifacts = getBestArtifacts(build);

        return (
          <SectionCard
            key={build.key}
            title={
              <span className={elementStyle.text}>{formatLabel(build.key)}</span>
            }
          >
            <div className="space-y-6">
              <WeaponCard weapon={build.bestWeapon} title="Melhor Arma" />

              {replacementWeapons.length > 0 && (
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-[#fffaf0]">
                    Armas Substitutas
                  </h3>

                  <div className="grid gap-4 lg:grid-cols-3">
                    {replacementWeapons.map((weapon, weaponIndex) => (
                      <WeaponCard
                        key={`${weapon.name}-${weaponIndex}`}
                        weapon={weapon}
                        title={`Opção ${weaponIndex + 1}`}
                      />
                    ))}
                  </div>
                </div>
              )}

              {bestArtifacts.length > 0 && (
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-[#fffaf0]">
                    Melhores Artefatos
                  </h3>

                  <div className="grid gap-4">
                    {bestArtifacts.map((artifact, artifactIndex) => (
                      <ArtifactCard
                        key={`${artifact.name}-${artifactIndex}`}
                        artifact={artifact}
                      />
                    ))}
                  </div>
                </div>
              )}

              <div className="grid gap-4 lg:grid-cols-3">
                <InfoBox title="Main Stats">
                  <ul className="space-y-2 text-[#ece2cb]">
                    <li>
                      <strong className="text-[#d9c28b]">Areia:</strong>{" "}
                      {build.artifactMainStats?.sands}
                    </li>
                    <li>
                      <strong className="text-[#d9c28b]">Cálice:</strong>{" "}
                      {build.artifactMainStats?.goblet}
                    </li>
                    <li>
                      <strong className="text-[#d9c28b]">Tiara:</strong>{" "}
                      {build.artifactMainStats?.circlet}
                    </li>
                  </ul>
                </InfoBox>

                <InfoBox title="Substats">
                  <ul className="space-y-2 text-[#ece2cb]">
                    {build.artifactSubStats?.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </InfoBox>

                <InfoBox title="Prioridade de Talentos">
                  <ol className="space-y-2 text-[#ece2cb]">
                    {build.talentPriority?.map((item, idx) => (
                      <li key={idx}>
                        {idx + 1}. {item}
                      </li>
                    ))}
                  </ol>
                </InfoBox>
              </div>
            </div>
          </SectionCard>
        );
      })}
    </div>
  );
}