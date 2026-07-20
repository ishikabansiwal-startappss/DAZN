import ErrorBoundary from "./ErrorBoundary";
import AppRoutes from "./routes/AppRoutes";
import { VideoProvider } from "./context/VideoContext";

function App() {
  return (
    <ErrorBoundary>
      <VideoProvider>
        <AppRoutes />
      </VideoProvider>
    </ErrorBoundary>
  );
}

export default App;