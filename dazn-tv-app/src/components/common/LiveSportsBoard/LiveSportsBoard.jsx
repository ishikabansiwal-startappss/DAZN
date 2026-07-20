import { useState } from "react";
import VideoModal from "../VideoModal/VideoModal";
import useSocket from "../../../websocket/useSocket";
import "./LiveSportsBoard.css";

export const fallbackLiveEvents = [
  {
    id: "fallback-1",
    title: "Liverpool vs Arsenal",
    sport: "Football",
    league: "Premier League",
    time: "8:00 PM",
    venue: "Anfield",
    status: "Fallback",
    score: null,
  },
  {
    id: "fallback-2",
    title: "Lakers vs Celtics",
    sport: "Basketball",
    league: "NBA",
    time: "9:30 PM",
    venue: "Crypto.com Arena",
    status: "Fallback",
    score: null,
  },
  {
    id: "fallback-3",
    title: "Grand Prix Live",
    sport: "Motorsport",
    league: "Formula 1",
    time: "6:00 PM",
    venue: "Race Circuit",
    status: "Fallback",
    score: null,
  },
];

const LiveSportsBoard = ({
  compact = false,
  emptyMessage = "No fixtures match these filters.",
  events: filteredEvents,
  grid = false,
  showWatchAction = false,
}) => {
  const [selectedEvent, setSelectedEvent] = useState(null);

  // Live socket data
  const { matches } = useSocket();

  const hasLiveData = matches.length > 0;

  const events =
    filteredEvents ||
    (hasLiveData ? matches : fallbackLiveEvents);

  const boardClassName = [
    "live-board",
    compact ? "live-board--compact" : "",
    grid ? "live-board--grid" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section className={boardClassName}>
      <div className="live-board__header">
        <div>
          <h2>Live Fixtures</h2>
          <p>Today's sports events</p>
        </div>

        <span
          className={
            hasLiveData
              ? "feed-status feed-status--online"
              : "feed-status"
          }
        >
          {hasLiveData ? "WebSocket Live" : "Fallback Data"}
        </span>
      </div>

      {events.length > 0 ? (
        <div className="live-board__grid">
          {events.map((event) => (
            <article key={event.id} className="live-event">
              {event.image && (
                <img
                  src={event.image}
                  alt={event.title}
                />
              )}

              <div className="live-event__body">
                <div className="live-event__topline">
                  <span>{event.sport || "Football"}</span>

                  <em
                    className={
                      event.status === "LIVE"
                        ? "status-live"
                        : ""
                    }
                  >
                    {event.status}
                  </em>
                </div>

                <h3>
                  {event.homeTeam
                    ? `${event.homeTeam} vs ${event.awayTeam}`
                    : event.title}
                </h3>

                <p>
                  {event.league || "Live Match"}
                </p>

                <div className="live-event__meta">
                  <span>
                    {event.minute
                      ? `${event.minute}'`
                      : event.time}
                  </span>

                  <span className="live-score">
                    {event.homeScore !== undefined
                      ? `${event.homeScore} - ${event.awayScore}`
                      : event.score || event.venue}
                  </span>
                </div>

                {showWatchAction && (
                  <button
                    className="live-event__watch"
                    onClick={() =>
                      setSelectedEvent({
                        ...event,
                        title: event.homeTeam
                          ? `${event.homeTeam} vs ${event.awayTeam}`
                          : event.title,
                        videoUrl:
                          event.videoUrl ||
                          "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
                      })
                    }
                  >
                    ▶ Watch Live
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className="live-board__empty">
          {emptyMessage}
        </p>
      )}

      {selectedEvent && (
        <VideoModal
          title={selectedEvent.title}
          videoUrl={selectedEvent.videoUrl}
          onClose={() => setSelectedEvent(null)}
        />
      )}
    </section>
  );
};

export default LiveSportsBoard;