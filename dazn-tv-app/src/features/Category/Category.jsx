import { useParams, Link } from "react-router-dom";
import { useMemo } from "react";
import { FaArrowLeft } from "react-icons/fa";
import MediaCard from "../../components/common/MediaCard/MediaCard";
import mediaDetails from "../../data/mediaDetails";
import homeData from "../../data/homeData";

import "./Category.css";

const leagueToCompetition = {
  "Premier League": "Premier League",
  "Champions League": "UEFA Champions League",
  "La Liga": "La Liga",
  "Bundesliga": "Bundesliga",
  "Serie A": "Serie A",
  "Cricket": "ICC",
  "NBA": "NBA",
  "Tennis": "Grand Slam",
  "Boxing": "World Title Fight",
  "Highlights": "Highlights",
  "Trending": undefined,
  "Recently Added": undefined,
  "Continue Watching": undefined,
  "Live Football": undefined,
};

const Category = () => {
  const { id } = useParams();

  const category = useMemo(() => {
    const module = homeData.modules.find((m) => m.id === Number(id));
    return module || null;
  }, [id]);

  const title = category?.title?.replace(/^[^\s]+\s/, "") || "Browse";

  const items = useMemo(() => {
    const competition = leagueToCompetition[title];
    if (!competition) return mediaDetails;
    return mediaDetails.filter(
      (item) =>
        item.competition === competition ||
        item.genre === title ||
        item.competition?.includes(title)
    );
  }, [title]);

  return (
    <div className="category-page">
      <div className="category-page__header">
        <Link to="/" className="category-page__back">
          <FaArrowLeft /> Back to Home
        </Link>
        <h1 className="category-page__title">{title}</h1>
        <p className="category-page__count">
          {items.length} video{items.length !== 1 ? "s" : ""} available
        </p>
      </div>

      {items.length > 0 ? (
        <div className="category-page__grid">
          {items.map((item) => (
            <MediaCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="category-page__empty">
          <h2>No content yet</h2>
          <p>There are no videos in this category yet. Check back soon.</p>
          <Link to="/" className="category-page__home-link">
            Browse Home
          </Link>
        </div>
      )}
    </div>
  );
};

export default Category;