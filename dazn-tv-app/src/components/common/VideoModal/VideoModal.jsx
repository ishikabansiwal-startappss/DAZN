import "./VideoModal.css";

const DEFAULT_VIDEO_URL =
  "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4";

const VideoModal = ({ title, videoUrl = DEFAULT_VIDEO_URL, onClose }) => {
  return (
    <div className="video-modal" role="dialog" aria-modal="true" aria-label={title}>
      <button type="button" className="video-modal__backdrop" onClick={onClose}>
        <span className="sr-only">Close video</span>
      </button>

      <div className="video-modal__content">
        <div className="video-modal__header">
          <div>
            <span>Now playing</span>
            <h2>{title}</h2>
          </div>

          <button type="button" onClick={onClose}>
            Close
          </button>
        </div>

        <video controls autoPlay src={videoUrl}>
          <track kind="captions" />
        </video>
      </div>
    </div>
  );
};

export default VideoModal;
