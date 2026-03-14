function getOpacityByLevel(level) {
  const map = {
    1: {
      glowA: 0.08,
      glowB: 0.05,
      overlay: 0.02,
      ring: 0.08,
    },
    2: {
      glowA: 0.14,
      glowB: 0.12,
      overlay: 0.04,
      ring: 0.14,
    },
    3: {
      glowA: 0.18,
      glowB: 0.16,
      overlay: 0.05,
      ring: 0.18,
    },
    4: {
      glowA: 0.24,
      glowB: 0.20,
      overlay: 0.06,
      ring: 0.24,
    },
    5: {
      glowA: 0.30,
      glowB: 0.24,
      overlay: 0.07,
      ring: 0.30,
    },
    6: {
      glowA: 0.42,
      glowB: 0.30,
      overlay: 0.09,
      ring: 0.38,
    },
  };

  return map[level] || map[1];
}

export function getConstellationGlowLevel(index, elementStyle) {
  const constellationNumber = index + 1;
  const opacity = getOpacityByLevel(constellationNumber);

  const rgb = elementStyle?.rgb || "216,199,161";

  return {
    glowStyle: {
      boxShadow: `
        0 0 ${18 + constellationNumber * 8}px rgba(${rgb}, ${opacity.glowA}),
        0 0 ${28 + constellationNumber * 14}px rgba(${rgb}, ${opacity.glowB})
      `,
    },
    ringStyle: {
      boxShadow: `inset 0 0 0 1px rgba(${rgb}, ${opacity.ring})`,
    },
    overlayStyle: {
      background: `rgba(${rgb}, ${opacity.overlay})`,
    },
    animationClass: `animate-constellation-glow-${constellationNumber}`,
  };
}