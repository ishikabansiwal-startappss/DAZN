import { useMemo } from "react";
import { useLiveSportsQuery } from "../../queries/useLiveSportsQuery";
import FixtureCard from "../../components/common/FixtureCard/FixtureCard";
import Loader from "../../components/feedback/Loader/Loader";
import ErrorState from "../../components/feedback/ErrorState/ErrorState";
import { FixtureCardSkeleton } from "../../components/feedback/Skeleton/Skeleton";

import "./Live.css";

const Live = () => {
  const { data = [], isLoading, isError, refetch } = useLiveSportsQuery();

  const { live, upcoming, finished } = useMemo(() => {
    return {
      live: data.filter((f) => f.status === "LIVE"),
      upcoming: data.filter((f) => f.status === "UPCOMING"),
      finished: data.filter((f) => f.status === "FINISHED"),
    };
  }, [data]);

  if (isLoading) {
    return (
      <div className="live-page">
        <div className="live-page__header">
          <h1 className="live-page__title">Live Sports</h1>
        </div>
        <div className="live-page__feed">
          {[1, 2, 3].map((i) => (
            <FixtureCardSkeleton key={i} />
          ))}
        </div>
      </div>
    );
  }

  if (isError) return <ErrorState onRetry={refetch} />;

  return (
    <div className="live-page">
      <div className="live-page__header">
        <h1 className="live-page__title">Live Sports</h1>
        <p className="live-page__subtitle">
          Follow the action as it happens
        </p>
      </div>

      <div className="live-page__feed">
        {live.length > 0 && (
          <section className="live-page__section">
            <h2 className="live-page__section-title">
              <span className="live-page__live-indicator" />
              Live Now
            </h2>
            {live.map((fixture) => (
              <FixtureCard key={fixture.id} fixture={fixture} />
            ))}
          </section>
        )}

        {upcoming.length > 0 && (
          <section className="live-page__section">
            <h2 className="live-page__section-title">Upcoming</h2>
            {upcoming.map((fixture) => (
              <FixtureCard key={fixture.id} fixture={fixture} />
            ))}
          </section>
        )}

        {finished.length > 0 && (
          <section className="live-page__section">
            <h2 className="live-page__section-title">Recent Results</h2>
            {finished.map((fixture) => (
              <FixtureCard key={fixture.id} fixture={fixture} />
            ))}
          </section>
        )}

        {data.length === 0 && (
          <div className="live-page__empty">
            <p>No fixtures available at the moment.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Live;