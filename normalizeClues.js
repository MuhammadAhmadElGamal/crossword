export default function normalizeClues(cluesRaw) {
  if (!cluesRaw) {
    return [];
  }

  if (Array.isArray(cluesRaw)) {
    return cluesRaw.map((item) => {
      if (typeof item === 'string') {
        return { label: '', clue: item };
      }
      if (item && typeof item === 'object') {
        return {
          label: item.number ?? item.label ?? '',
          clue: item.clue ?? item.text ?? JSON.stringify(item),
        };
      }
      return { label: '', clue: String(item) };
    });
  }

  return Object.entries(cluesRaw).map(([label, clue]) => {
    if (typeof clue === 'string') {
      return { label, clue };
    }
    if (clue && typeof clue === 'object') {
      return { label, clue: clue.clue ?? clue.text ?? JSON.stringify(clue) };
    }
    return { label, clue: String(clue) };
  });
}
