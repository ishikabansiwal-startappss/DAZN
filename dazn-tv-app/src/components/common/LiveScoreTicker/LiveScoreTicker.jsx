import { useMemo } from "react";
import { useLiveSportsQuery } from "../../../queries/useLiveSportsQuery";
import "./LiveScoreTicker.css";

const fallbackTickerEvents = [
  {
    id: "ticker-1",
    title: "Liverpool vs Arsenal",
    sport: "Soccer",
    league: "Premier League",
    time: "8:00 PM",
    score: "0 - 0",
    status: "Preview",
  },
  {
    id: "ticker-2",
    title: "Lakers vs Celtics",
    sport: "Basketball",
    league: "NBA",
    time: "9:30 PM",
    score: null,
    status: "Tonight",
  },
  {
    id: "ticker-3",
    title: "Grand Prix Live",
    sport: "Motorsport",
    league: "Formula 1",
    time: "6:00 PM",
    score: null,
    status: "Upcoming",
  },
];

const LiveScoreTicker = () => {
  const { data = [], isLoading } = useLiveSportsQuery();

  const tickerEvents = useMemo(() => {
    const events = data.length > 0 ? data : fallbackTickerEvents;

    return [...events, ...events].slice(0, 16);
  }, [data]);

  return (
    <section className="score-ticker" aria-label="Live score ticker">
      <div className="score-ticker__label">
        <span>{isLoading ? "Syncing" : "Live"}</span>
      </div>

      <div className="score-ticker__track">
        {tickerEvents.map((event, index) => (
          <div key={`${event.id}-${index}`} className="score-ticker__item">
            <strong>{event.title}</strong>
            <span>{event.score || event.time}</span>
            <em>{event.league}</em>
          </div>
        ))}
      </div>
    </section>
  );
};

export default LiveScoreTicker;
