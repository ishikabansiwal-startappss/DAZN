import { createContext, useContext, useState } from "react";
import VideoModal from "../components/common/VideoModal/VideoModal";

const VideoContext = createContext();

export const VideoProvider = ({ children }) => {
  const [video, setVideo] = useState(null);

  const openVideo = (videoData) => {
    setVideo(videoData);
  };

  const closeVideo = () => {
    setVideo(null);
  };

  return (
    <VideoContext.Provider value={{ openVideo }}>
      {children}

      {video && (
        <VideoModal
          title={video.title}
          videoUrl={video.videoUrl}
          onClose={closeVideo}
        />
      )}
    </VideoContext.Provider>
  );
};

export const useVideo = () => useContext(VideoContext);