import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { FaPlay, FaHeart, FaRegHeart } from "react-icons/fa";

import { useFavorites } from "../../../hooks/useFavorites";
import { useVideo } from "../../../context/VideoContext";

import "./MediaCard.css";

const statusConfig = {
  LIVE: {
    label: "LIVE",
    className: "media-card__badge--live",
  },
  UPCOMING: {
    label: "UPCOMING",
    className: "media-card__badge--upcoming",
  },
  REPLAY: {
    label: "REPLAY",
    className: "media-card__badge--replay",
  },
};

const MediaCard = ({ item }) => {
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { openVideo } = useVideo();

  if (!item) return null;

  const favorite = isFavorite(item.id);
  const status = statusConfig[item.status] || statusConfig.REPLAY;

  const handleClick = useCallback(() => {
    navigate(`/media/${item.id}`);
  }, [navigate, item]);

  const handleFavoriteClick = useCallback(
    (e) => {
      e.stopPropagation();
      toggleFavorite(item.id);
    },
    [item.id, toggleFavorite]
  );

  const handlePlay = useCallback(
    (e) => {
      e.stopPropagation();
      openVideo(item);
    },
    [item, openVideo]
  );

  return (
    <article
      className="media-card"
      onClick={handleClick}
      role="button"
      tabIndex={0}
      aria-label={item.title}
      onKeyDown={(e) => e.key === "Enter" && handleClick()}
    >
      <div className="media-card__image-wrapper">
        <img
          src={item.thumbnail}
          alt={item.title}
          className="media-card__image"
        />

        {item.status === "LIVE" && (
          <span className={`media-card__badge ${status.className}`}>
            {status.label}
          </span>
        )}

        <button
          className="media-card__play-btn"
          onClick={handlePlay}
          aria-label={`Play ${item.title}`}
        >
          <FaPlay />
        </button>

        <button
          className={`media-card__fav-btn ${
            favorite ? "media-card__fav-btn--active" : ""
          }`}
          onClick={handleFavoriteClick}
          aria-label={
            favorite
              ? "Remove from favorites"
              : "Add to favorites"
          }
        >
          {favorite ? <FaHeart /> : <FaRegHeart />}
        </button>
      </div>

      <div className="media-card__body">
        <h3 className="media-card__title">{item.title}</h3>

        <p className="media-card__league">
          {item.league}
        </p>

        <div className="media-card__footer">
          <span
            className={`media-card__status media-card__status--${item.status?.toLowerCase()}`}
          >
            {item.status}
          </span>

          {item.duration && (
            <span className="media-card__duration">
              {item.duration}
            </span>
          )}
        </div>
      </div>
    </article>
  );
};

export default MediaCard;