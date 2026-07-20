import { useMemo } from "react";
import FixtureCard from "../../components/common/FixtureCard/FixtureCard";
import Loader from "../../components/feedback/Loader/Loader";
import useSocket from "../../socket/useSocket";

import "./Fixtures.css";

const Fixtures = () => {
  const { matches } = useSocket();

  const { live, upcoming, finished } = useMemo(() => {
    return {
      live: matches.filter((match) => match.status === "LIVE"),
      upcoming: matches.filter((match) => match.status === "UPCOMING"),
      finished: matches.filter(
        (match) =>
          match.status === "FINISHED" ||
          match.status === "FT"
      ),
    };
  }, [matches]);

  if (!matches.length) {
    return (
      <div className="fixtures-page">
        <Loader />
      </div>
    );
  }

  return (
    <div className="fixtures-page">
      <div className="fixtures-page__header">
        <h1>Fixtures</h1>
        <p>Live fixtures powered by WebSockets</p>
      </div>

      <div className="fixtures-page__list">
        {live.length > 0 && (
          <section className="fixtures-page__section">
            <h2 className="fixtures-page__section-title">
              <span className="fixtures-page__live-dot" />
              Live Now
            </h2>

            {live.map((fixture) => (
              <FixtureCard
                key={fixture.id}
                fixture={fixture}
              />
            ))}
          </section>
        )}

        {upcoming.length > 0 && (
          <section className="fixtures-page__section">
            <h2 className="fixtures-page__section-title">
              Upcoming
            </h2>

            {upcoming.map((fixture) => (
              <FixtureCard
                key={fixture.id}
                fixture={fixture}
              />
            ))}
          </section>
        )}

        {finished.length > 0 && (
          <section className="fixtures-page__section">
            <h2 className="fixtures-page__section-title">
              Results
            </h2>

            {finished.map((fixture) => (
              <FixtureCard
                key={fixture.id}
                fixture={fixture}
              />
            ))}
          </section>
        )}

        {matches.length === 0 && (
          <div className="fixtures-page__empty">
            <p>No fixtures available.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Fixtures;