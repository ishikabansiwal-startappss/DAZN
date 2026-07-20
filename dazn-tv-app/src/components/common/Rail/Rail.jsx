import { useRef, useCallback } from "react";
import { Link } from "react-router-dom";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import MediaCard from "../MediaCard/MediaCard";
import analytics from "../../../utils/analytics";

import "./Rail.css";

const SCROLL_AMOUNT = 350;

const Rail = ({ title, items, moduleId }) => {
  const railRef = useRef(null);

  const scrollLeft = useCallback(() => {
    railRef.current?.scrollBy({
      left: -SCROLL_AMOUNT,
      behavior: "smooth",
    });
    analytics.railScroll(title, "left");
  }, [title]);

  const scrollRight = useCallback(() => {
    railRef.current?.scrollBy({
      left: SCROLL_AMOUNT,
      behavior: "smooth",
    });
    analytics.railScroll(title, "right");
  }, [title]);

  if (!items?.length) return null;

  return (
    <section className="rail" aria-label={title}>
      <div className="rail__header">
        <Link to={`/category/${moduleId}`} className="rail__title-link">
          <h2 className="rail__title">{title}</h2>
        </Link>

        <div className="rail__controls">
          <button
            className="rail__btn"
            onClick={scrollLeft}
            aria-label="Scroll left"
          >
            <FaChevronLeft />
          </button>

          <button
            className="rail__btn"
            onClick={scrollRight}
            aria-label="Scroll right"
          >
            <FaChevronRight />
          </button>
        </div>
      </div>

      <div className="rail__container" ref={railRef} role="list">
        {items.map((item) => (
          <div key={item.id} className="rail__item" role="listitem">
            <MediaCard item={item} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Rail;