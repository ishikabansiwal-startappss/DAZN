import { Link } from "react-router-dom";
import MediaCard from "../../components/common/MediaCard/MediaCard";
import { useFavorites } from "../../hooks/useFavorites";
import mediaDetails from "../../data/mediaDetails";
import "./Favorites.css";

const Favorites = () => {
  const { favoriteIds } = useFavorites();
  const favoriteItems = mediaDetails.filter((item) => favoriteIds.includes(item.id));

  return (
    <main className="favorites-page">
      <span className="favorites-label">My list</span>
      <h1>Favourite matches</h1>
      <p>
        Your saved live events, replays, highlights, and shows stay here on this device.
      </p>

      {favoriteItems.length > 0 ? (
        <section className="favorites-grid" aria-label="Favourite media">
          {favoriteItems.map((item) => (
            <MediaCard key={item.id} item={item} />
          ))}
        </section>
      ) : (
        <section className="favorites-empty">
          <h2>No favourites yet</h2>
          <p>Save matches from any card or detail page to build your list.</p>
          <Link to="/">Browse sport</Link>
        </section>
      )}
    </main>
  );
};

export default Favorites;
