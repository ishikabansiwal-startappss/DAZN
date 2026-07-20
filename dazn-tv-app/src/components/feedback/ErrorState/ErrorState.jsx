import "./ErrorState.css";

const ErrorState = ({ message = "We're having trouble loading this content. Please try again.", onRetry }) => {
  return (
    <div className="error-state" role="alert">
      <div className="error-state-icon">!</div>
      <h2 className="error-state-title">Something went wrong</h2>
      <p className="error-state-message">{message}</p>
      {onRetry && (
        <button className="error-state-button" onClick={onRetry}>
          Try Again
        </button>
      )}
    </div>
  );
};

export default ErrorState;