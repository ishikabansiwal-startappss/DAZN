import "./Skeleton.css";

const Skeleton = ({ variant = "rect", width, height, count = 1 }) => {
  const items = Array.from({ length: count }, (_, i) => i);

  return items.map((i) => (
    <div
      key={i}
      className={`skeleton skeleton--${variant}`}
      style={{ width, height }}
      aria-hidden="true"
    />
  ));
};

export const MediaCardSkeleton = () => (
  <div className="skeleton-card">
    <Skeleton variant="rect" width="100%" height="170px" />
    <div className="skeleton-card-body">
      <Skeleton variant="text" width="80%" height="16px" />
      <Skeleton variant="text" width="50%" height="14px" />
    </div>
  </div>
);

export const HeroBannerSkeleton = () => (
  <div className="skeleton-hero">
    <Skeleton variant="rect" width="100%" height="80vh" />
  </div>
);

export const FixtureCardSkeleton = () => (
  <div className="skeleton-fixture">
    <div className="skeleton-fixture-top">
      <Skeleton variant="text" width="80px" height="24px" />
      <Skeleton variant="text" width="120px" height="16px" />
    </div>
    <div className="skeleton-fixture-center">
      <Skeleton variant="text" width="100px" height="32px" />
      <Skeleton variant="text" width="60px" height="48px" />
      <Skeleton variant="text" width="100px" height="32px" />
    </div>
    <div className="skeleton-fixture-bottom">
      <Skeleton variant="text" width="140px" height="16px" />
      <Skeleton variant="text" width="100px" height="36px" />
    </div>
  </div>
);

export default Skeleton;