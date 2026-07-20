import { useState, useCallback, useRef, useEffect } from "react";
import { FaSearch, FaTimes } from "react-icons/fa";
import mediaDetails from "../../data/mediaDetails";
import analytics from "../../utils/analytics";

import "./SearchOverlay.css";

const SearchOverlay = ({ onClose }) => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  const handleSearch = useCallback(
    (e) => {
      const value = e.target.value;
      setQuery(value);

      if (value.trim().length < 2) {
        setResults([]);
        return;
      }

      const filtered = mediaDetails.filter(
        (item) =>
          item.title.toLowerCase().includes(value.toLowerCase()) ||
          item.competition?.toLowerCase().includes(value.toLowerCase()) ||
          item.genre?.toLowerCase().includes(value.toLowerCase())
      );

      setResults(filtered);
      analytics.search(value, filtered.length);
    },
    []
  );

  const handleResultClick = useCallback(
    (item) => {
      analytics.contentClick(item.id, "search_result", item.title);
      onClose();
    },
    [onClose]
  );

  return (
    <div className="search-overlay" role="dialog" aria-modal="true" aria-label="Search">
      <div className="search-overlay__backdrop" onClick={onClose} />

      <div className="search-overlay__panel">
        <div className="search-overlay__input-wrapper">
          <FaSearch className="search-overlay__icon" />
          <input
            ref={inputRef}
            type="text"
            className="search-overlay__input"
            placeholder="Search sports, leagues, events..."
            value={query}
            onChange={handleSearch}
            aria-label="Search"
          />
          <button
            className="search-overlay__close"
            onClick={onClose}
            aria-label="Close search"
          >
            <FaTimes />
          </button>
        </div>

        {results.length > 0 && (
          <div className="search-overlay__results" role="listbox">
            {results.map((item) => (
              <button
                key={item.id}
                className="search-overlay__result"
                onClick={() => handleResultClick(item)}
                role="option"
                aria-selected={false}
              >
                <img
                  src={item.thumbnail}
                  alt=""
                  className="search-overlay__result-img"
                />
                <div className="search-overlay__result-info">
                  <span className="search-overlay__result-title">
                    {item.title}
                  </span>
                  <span className="search-overlay__result-meta">
                    {item.competition} &middot; {item.genre}
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}

        {query.length >= 2 && results.length === 0 && (
          <div className="search-overlay__empty">
            <p>No results found for "{query}"</p>
          </div>
        )}

        {query.length < 2 && (
          <div className="search-overlay__hints">
            <p>Search for your favourite sports, leagues, or events</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchOverlay;