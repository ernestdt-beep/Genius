const categories = require("./categories");

function matchOpportunity(description) {
  const text = description.toLowerCase();

  const scored = categories.map((category) => {
    const matchedKeywords = category.keywords.filter((kw) => text.includes(kw));
    return {
      id: category.id,
      label: category.label,
      description: category.description,
      score: matchedKeywords.length,
      matchedKeywords
    };
  });

  scored.sort((a, b) => b.score - a.score);

  const topScore = scored[0].score;
  const matches = topScore > 0 ? scored.filter((c) => c.score === topScore) : [];

  return {
    matches,
    ranked: scored,
    confident: topScore > 0
  };
}

module.exports = { matchOpportunity };
