import { Link } from "react-router-dom";
import {
  FaFutbol,
  FaBasketballBall,
  FaBaseballBall,
  FaRocket,
  FaTrophy,
  FaStar,
  FaFire,
  FaClock,
} from "react-icons/fa";
import Loader from "../../components/feedback/Loader/Loader";
import ErrorState from "../../components/feedback/ErrorState/ErrorState";
import { useHomeQuery } from "../../queries/useHomeQuery";
import ModuleRenderer from "./components/ModuleRenderer/ModuleRenderer";
import analytics from "../../utils/analytics";

import "./Home.css";

const categories = [
  { id: "premier-league", label: "Premier League", icon: FaFutbol },
  { id: "champions-league", label: "Champions League", icon: FaTrophy },
  { id: "la-liga", label: "La Liga", icon: FaFutbol },
  { id: "bundesliga", label: "Bundesliga", icon: FaFutbol },
  { id: "serie-a", label: "Serie A", icon: FaFutbol },
  { id: "nba", label: "NBA", icon: FaBasketballBall },
  { id: "tennis", label: "Tennis", icon: FaBaseballBall },
  { id: "boxing", label: "Boxing", icon: FaRocket },
  { id: "highlights", label: "Highlights", icon: FaStar },
  { id: "trending", label: "Trending", icon: FaFire },
  { id: "recent", label: "Recent", icon: FaClock },
];

const moduleIdMap = {
  "premier-league": 3,
  "champions-league": 4,
  "la-liga": 5,
  "bundesliga": 6,
  "serie-a": 7,
  cricket: 8,
  nba: 9,
  tennis: 10,
  boxing: 11,
  highlights: 12,
  trending: 14,
  recent: 15,
};

const Home = () => {
  const { data, isLoading, isError } = useHomeQuery();

  const handleCategoryClick = (label) => {
    analytics.filterApplied("category", label);
  };

  if (isLoading) return <Loader />;
  if (isError) return <ErrorState />;

  return (
    <div className="home">
      {data.modules.map((module) => {
        if (module.type === "hero") {
          return (
            <div key={module.id}>
              <ModuleRenderer module={module} />

              {/* Category Browsing Strip */}
              <section className="home__categories" aria-label="Browse by category">
                <div className="home__categories-inner">
                  {categories.map((cat) => {
                    const CategoryIcon = cat.icon;
                    const moduleId = moduleIdMap[cat.id];
                    return (
                      <Link
                        key={cat.id}
                        to={moduleId ? `/category/${moduleId}` : "/"}
                        className="home__category-chip"
                        onClick={() => handleCategoryClick(cat.label)}
                      >
                        <CategoryIcon className="home__category-icon" />
                        <span>{cat.label}</span>
                      </Link>
                    );
                  })}
                </div>
              </section>
            </div>
          );
        }

        return <ModuleRenderer key={module.id} module={module} />;
      })}
    </div>
  );
};

export default Home;