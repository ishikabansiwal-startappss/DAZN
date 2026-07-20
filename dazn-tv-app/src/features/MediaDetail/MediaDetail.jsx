import { useParams } from "react-router-dom";
import { FaPlay, FaHeart, FaRegHeart, FaCalendarAlt, FaClock } from "react-icons/fa";
import { useMediaDetailQuery } from "../../queries/useMediaDetailQuery";
import { useFavorites } from "../../hooks/useFavorites";
import Button from "../../components/ui/Button/Button";
import Loader from "../../components/feedback/Loader/Loader";
import ErrorState from "../../components/feedback/ErrorState/ErrorState";
import analytics from "../../utils/analytics";

import "./MediaDetail.css";

const MediaDetail = () => {
  const { id } = useParams();
  const { data: media, isLoading, isError } = useMediaDetailQuery(id);
  const { isFavorite, toggleFavorite } = useFavorites();

  if (isLoading) return <Loader />;
  if (isError) return <ErrorState />;
  if (!media) return <ErrorState message="Media not found" />;

  const favorite = isFavorite(media.id);

  const handlePlay = () => {
    analytics.videoStart(media.id, media.title);
  };

  const handleFavoriteToggle = () => {
    toggleFavorite(media.id);
    analytics.favoriteToggle(media.id, favorite ? "removed" : "added");
  };

  return (
    <div className="media-detail">
      <div
        className="media-detail__hero"
        style={{ backgroundImage: `url(${media.banner})` }}
      >
        <div className="media-detail__hero-gradient" />
        <div className="media-detail__hero-content">
          {media.isLive && (
            <span className="media-detail__live-badge">LIVE</span>
          )}
          <h1 className="media-detail__title">{media.title}</h1>
          <p className="media-detail__meta">
            {media.competition} &middot; {media.genre}
          </p>
          <div className="media-detail__actions">
            <Button variant="primary" size="lg" onClick={handlePlay}>
              <FaPlay /> Watch Now
            </Button>
            <Button
              variant="secondary"
              size="lg"
              onClick={handleFavoriteToggle}
              ariaLabel={favorite ? "Remove from favorites" : "Add to favorites"}
            >
              {favorite ? <FaHeart /> : <FaRegHeart />}
              {favorite ? "Remove from Favorites" : "Add to Favorites"}
            </Button>
          </div>
        </div>
      </div>

      <div className="media-detail__body">
        <div className="media-detail__info">
          <h2>About</h2>
          <p>{media.description}</p>

          <div className="media-detail__stats">
            <div className="media-detail__stat">
              <FaClock />
              <span>{media.duration}</span>
            </div>
            <div className="media-detail__stat">
              <FaCalendarAlt />
              <span>2026</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MediaDetail;