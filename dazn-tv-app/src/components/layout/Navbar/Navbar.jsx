import { useState, useCallback, useRef } from "react";
import { NavLink } from "react-router-dom";
import { FaSearch, FaBell, FaUser, FaTimes } from "react-icons/fa";
import navigation from "../../../config/navigation";
import mediaDetails from "../../../data/mediaDetails";
import analytics from "../../../utils/analytics";

import "./Navbar.css";

const Navbar = () => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const searchRef = useRef(null);

  const filteredResults = query.trim().length >= 2
    ? mediaDetails.filter(
        (item) =>
          item.title.toLowerCase().includes(query.toLowerCase()) ||
          item.competition?.toLowerCase().includes(query.toLowerCase()) ||
          item.genre?.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 8)
    : [];

  const handleSearchToggle = useCallback(() => {
    setSearchOpen((prev) => {
      if (!prev) {
        setTimeout(() => searchRef.current?.focus(), 100);
      } else {
        setQuery("");
      }
      return !prev;
    });
  }, []);

  const handleSearchChange = useCallback((e) => {
    const value = e.target.value;
    setQuery(value);
    if (value.trim().length >= 2) {
      analytics.search(value, filteredResults.length);
    }
  }, []);

  const handleClear = useCallback(() => {
    setQuery("");
    searchRef.current?.focus();
  }, []);

  const handleResultClick = useCallback(() => {
    setSearchOpen(false);
    setQuery("");
  }, []);

  return (
    <header className="navbar" role="banner">
      <div className="navbar__inner">
        <NavLink to="/" className="navbar__logo" aria-label="DAZN Home">
          DAZN
        </NavLink>

        <nav className="navbar__links" role="navigation" aria-label="Main navigation">
          {navigation.map((item) => (
            <NavLink
              key={item.id}
              to={item.path}
              className={({ isActive }) =>
                `nav-link ${isActive ? "nav-link--active" : ""}`
              }
              end={item.path === "/"}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="navbar__actions">
          <div className={`navbar__search ${searchOpen ? "navbar__search--open" : ""}`}>
            <FaSearch className="navbar__search-icon" />
            <input
              ref={searchRef}
              type="text"
              className="navbar__search-input"
              placeholder="Search sports, leagues..."
              value={query}
              onChange={handleSearchChange}
              aria-label="Search"
            />
            {query && (
              <button className="navbar__search-clear" onClick={handleClear} aria-label="Clear search">
                <FaTimes />
              </button>
            )}
            {!searchOpen && (
              <button className="navbar__search-toggle" onClick={handleSearchToggle} aria-label="Open search">
                <FaSearch />
              </button>
            )}
          </div>

          {searchOpen && (
            <button className="navbar__icon-btn" onClick={handleSearchToggle} aria-label="Close search">
              <FaTimes />
            </button>
          )}

          <button className="navbar__icon-btn" aria-label="Notifications">
            <FaBell />
          </button>

          <button className="navbar__icon-btn" aria-label="User profile">
            <FaUser />
          </button>
        </div>
      </div>

      {searchOpen && filteredResults.length > 0 && (
        <div className="navbar__search-results">
          <div className="navbar__search-results-inner">
            {filteredResults.map((item) => (
              <NavLink
                key={item.id}
                to={`/media/${item.id}`}
                className="navbar__search-result"
                onClick={handleResultClick}
              >
                <img src={item.thumbnail} alt="" className="navbar__search-result-img" />
                <div className="navbar__search-result-info">
                  <span className="navbar__search-result-title">{item.title}</span>
                  <span className="navbar__search-result-meta">{item.competition}</span>
                </div>
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;