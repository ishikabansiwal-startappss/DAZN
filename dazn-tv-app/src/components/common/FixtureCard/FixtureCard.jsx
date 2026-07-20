import { useCallback } from "react";
import { FaPlay } from "react-icons/fa";
import { useVideo } from "../../../context/VideoContext";

import "./FixtureCard.css";

const statusConfig = {
  LIVE: {
    label: "LIVE",
    className: "fixture-card__status--live",
  },
  UPCOMING: {
    label: "UPCOMING",
    className: "fixture-card__status--upcoming",
  },
  FINISHED: {
    label: "FT",
    className: "fixture-card__status--finished",
  },
  FT: {
    label: "FT",
    className: "fixture-card__status--finished",
  },
};

const FixtureCard = ({ fixture }) => {
  const { openVideo } = useVideo();

  if (!fixture) return null;

  const status =
    statusConfig[fixture.status] || statusConfig.UPCOMING;

  const handleWatch = useCallback(() => {
    openVideo({
      title: `${fixture.homeTeam} vs ${fixture.awayTeam}`,
      videoUrl:
        fixture.videoUrl ||
        "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    });
  }, [fixture, openVideo]);

  return (
    <article
      className="fixture-card"
      aria-label={`${fixture.homeTeam} vs ${fixture.awayTeam}`}
    >
      <div className="fixture-card__header">
        <span
          className={`fixture-card__status ${status.className}`}
        >
          {status.label}
        </span>

        <span className="fixture-card__league">
          {fixture.league || "Live Match"}
        </span>
      </div>

      <div className="fixture-card__center">
        <div className="fixture-card__team">
          <span className="fixture-card__team-name">
            {fixture.homeTeam}
          </span>
        </div>

        <div className="fixture-card__score-area">
          <div className="fixture-card__score">
            {fixture.homeScore} - {fixture.awayScore}
          </div>

          <span className="fixture-card__time">
            {fixture.minute
              ? `${fixture.minute}'`
              : fixture.time || "--"}
          </span>
        </div>

        <div className="fixture-card__team fixture-card__team--away">
          <span className="fixture-card__team-name">
            {fixture.awayTeam}
          </span>
        </div>
      </div>

      <div className="fixture-card__bottom">
        <span className="fixture-card__venue">
          {fixture.venue || "Live Stadium"}
        </span>

        <button
          className="fixture-card__watch-btn"
          onClick={handleWatch}
        >
          <FaPlay />
          Watch Live
        </button>
      </div>
    </article>
  );
};

export default FixtureCard;