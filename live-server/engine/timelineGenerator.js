function addTimeline(match, event) {
  if (!event) return;

  match.timeline.unshift(event);

  if (match.timeline.length > 20)
    match.timeline.pop();
}

module.exports = addTimeline;