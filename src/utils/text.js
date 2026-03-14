export function formatSkillEffect(text) {
  if (!text) {
    return {
      type: "text",
      intro: "",
      items: [],
    };
  }

  const str = String(text).trim();

  if (!str.includes(" - ")) {
    return {
      type: "text",
      intro: str,
      items: [],
    };
  }

  const parts = str.split(" - ").map((part) => part.trim()).filter(Boolean);

  if (parts.length <= 1) {
    return {
      type: "text",
      intro: str,
      items: [],
    };
  }

  return {
    type: "mixed",
    intro: parts[0],
    items: parts.slice(1),
  };
}