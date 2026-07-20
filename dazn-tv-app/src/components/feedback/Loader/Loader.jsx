import "./Loader.css";

const Loader = ({ variant = "default" }) => {
  return (
    <div className={`loader-container loader--${variant}`} role="status" aria-label="Loading content">
      <div className="loader-spinner" />
      <span className="sr-only">Loading...</span>
    </div>
  );
};

export default Loader;