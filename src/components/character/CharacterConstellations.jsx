import SectionCard from "../ui/SectionCard";
import { getElementStyle } from "../../utils/elements";
import { getConstellationGlowLevel } from "../../utils/constellations";
import FormattedText from "../ui/FormattedText";

function ConstellationParticles({ rgb, intensity = 1 }) {
  const opacityBoost = Math.min(0.10 + intensity * 0.04, 0.32);

  const particles = [
    {
      className: "constellation-particle-a",
      style: {
        left: "8%",
        bottom: "18%",
        width: "10px",
        height: "10px",
        animationDelay: "0s",
        background: `radial-gradient(circle, rgba(${rgb}, ${opacityBoost}) 0%, rgba(${rgb}, 0) 75%)`,
        boxShadow: `0 0 18px rgba(${rgb}, ${opacityBoost})`,
      },
    },
    {
      className: "constellation-particle-b",
      style: {
        left: "18%",
        bottom: "62%",
        width: "6px",
        height: "6px",
        animationDelay: "0.8s",
        background: `radial-gradient(circle, rgba(${rgb}, ${opacityBoost + 0.03}) 0%, rgba(${rgb}, 0) 75%)`,
        boxShadow: `0 0 14px rgba(${rgb}, ${opacityBoost + 0.03})`,
      },
    },
    {
      className: "constellation-particle-c",
      style: {
        right: "12%",
        bottom: "24%",
        width: "12px",
        height: "12px",
        animationDelay: "0.4s",
        background: `radial-gradient(circle, rgba(${rgb}, ${opacityBoost + 0.02}) 0%, rgba(${rgb}, 0) 75%)`,
        boxShadow: `0 0 20px rgba(${rgb}, ${opacityBoost + 0.02})`,
      },
    },
    {
      className: "constellation-particle-a",
      style: {
        right: "22%",
        bottom: "66%",
        width: "7px",
        height: "7px",
        animationDelay: "1.2s",
        background: `radial-gradient(circle, rgba(${rgb}, ${opacityBoost}) 0%, rgba(${rgb}, 0) 75%)`,
        boxShadow: `0 0 16px rgba(${rgb}, ${opacityBoost})`,
      },
    },
    {
      className: "constellation-particle-b",
      style: {
        left: "56%",
        bottom: "20%",
        width: "8px",
        height: "8px",
        animationDelay: "1.6s",
        background: `radial-gradient(circle, rgba(${rgb}, ${opacityBoost + 0.01}) 0%, rgba(${rgb}, 0) 75%)`,
        boxShadow: `0 0 18px rgba(${rgb}, ${opacityBoost + 0.01})`,
      },
    },
  ];

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((particle, index) => (
        <span
          key={index}
          className={`absolute rounded-full blur-[1px] ${particle.className}`}
          style={particle.style}
        />
      ))}
    </div>
  );
}

export default function CharacterConstellations({
  constellations = [],
  imageCons,
  element,
}) {
  if (!constellations.length && !imageCons) return null;

  const elementStyle = getElementStyle(element);

  return (
    <SectionCard
      title={<span className={elementStyle.text}>Constelações</span>}
    >
      <div className="space-y-5">
        {imageCons && (
          <div
            className={`overflow-hidden rounded-[24px] border ${elementStyle.border} bg-[#202737]/85 p-4 shadow-[0_12px_32px_rgba(0,0,0,0.18)]`}
          >
            <img
              src={imageCons}
              alt="Imagem das constelações"
              className="mx-auto max-h-[500px] w-full object-contain"
            />
          </div>
        )}

        {constellations.length > 0 && (
          <div className="grid gap-4">
            {constellations.map((constellation, index) => {
              const glow = getConstellationGlowLevel(index, elementStyle);
              const intensity = index + 1;

              return (
                <div
                  key={`${constellation.name}-${index}`}
                  className={`relative overflow-hidden rounded-[24px] border bg-[#202737]/90 p-5 ${glow.animationClass} transition duration-300`}
                  style={{
                    ...glow.glowStyle,
                    ...glow.ringStyle,
                    "--constellation-rgb": elementStyle.rgb,
                  }}
                >
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={glow.overlayStyle}
                  />

                  <ConstellationParticles
                    rgb={elementStyle.rgb}
                    intensity={intensity}
                  />

                  <div className="relative">
                    <h3 className={`text-lg font-semibold ${elementStyle.text}`}>
                      C{index + 1} — {constellation.name}
                    </h3>

                    <p className="mt-2 leading-7 text-[#ece2cb]">
                      <FormattedText text={constellation.effect} />
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </SectionCard>
  );
}