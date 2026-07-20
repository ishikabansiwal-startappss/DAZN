const { chance, random } = require("../utils/random");

function generateEvent(match) {
  if (!chance(30)) return null;

  const types = [
    "GOAL",
    "YELLOW_CARD",
    "RED_CARD",
    "SUBSTITUTION",
  ];

  const type = types[random(0, types.length - 1)];

  const team =
    chance(50) ? match.homeTeam : match.awayTeam;

  if (type === "GOAL") {
    if (team === match.homeTeam)
      match.homeScore++;
    else
      match.awayScore++;
  }

  return {
    minute: match.minute,
    type,
    team,
  };
}

module.exports = generateEvent;