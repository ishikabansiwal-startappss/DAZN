import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { FaPlay, FaInfoCircle } from "react-icons/fa";

import Button from "../../ui/Button/Button";
import mediaDetails from "../../../data/mediaDetails";
import { useVideo } from "../../../context/VideoContext";

import "./HeroBanner.css";

const HeroBanner = ({ hero }) => {
  const navigate = useNavigate();
  const { openVideo } = useVideo();

  if (!hero) return null;

  const mediaItem =
    mediaDetails.find((m) =>
      m.title
        .toLowerCase()
        .includes(hero.title.toLowerCase().split(" vs ")[0])
    ) || mediaDetails[0];

  const handleWatch = useCallback(() => {
    openVideo(mediaItem);
  }, [mediaItem, openVideo]);

  const handleInfo = useCallback(() => {
    navigate(`/media/${mediaItem.id}`);
  }, [mediaItem, navigate]);

  return (
    <section
      className="hero-banner"
      style={{
        backgroundImage: `url(${hero.image})`,
      }}
      aria-label={`Featured content: ${hero.title}`}
    >
      <div className="hero-banner__overlay" />

      <div className="hero-banner__content">
        {hero.isLive && (
          <span className="hero-banner__live-badge">
            LIVE NOW
          </span>
        )}

        <h1 className="hero-banner__title">
          {hero.title}
        </h1>

        {hero.subtitle && (
          <p className="hero-banner__subtitle">
            {hero.subtitle}
          </p>
        )}

        <p className="hero-banner__description">
          {hero.description}
        </p>

        <div className="hero-banner__actions">
          <Button
            variant="primary"
            size="lg"
            onClick={handleWatch}
            ariaLabel={`Watch ${hero.title}`}
          >
            <FaPlay />
            {" "}Watch Live
          </Button>

          <Button
            variant="secondary"
            size="lg"
            onClick={handleInfo}
            ariaLabel={`More info about ${hero.title}`}
          >
            <FaInfoCircle />
            {" "}More Info
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;