const generateEvent = require("./eventGenerator");
const addTimeline = require("./timelineGenerator");

function updateMatch(match) {
  if (match.status !== "LIVE")
    return null;

  match.minute++;

  const event = generateEvent(match);

  if (event)
    addTimeline(match, event);

  if (match.minute >= 90)
    match.status = "FT";

  return event;
}

module.exports = updateMatch;