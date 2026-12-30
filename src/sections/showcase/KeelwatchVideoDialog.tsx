import { useEffect, useRef, useState } from "react";
import { keelwatch } from "../../contants/keelwatch";
import "./keelwatch-video-dialog.css";

const KeelwatchVideoDialog = ({ onClose }: { onClose: () => void }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [videoUnavailable, setVideoUnavailable] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="video-dialog"
      aria-labelledby="keelwatch-video-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <div className="video-dialog-content">
        <div className="video-dialog-header">
          <h4 id="keelwatch-video-title">Keelwatch in 90 seconds</h4>
          <button type="button" className="site-button" onClick={() => dialogRef.current?.close()}>Close</button>
        </div>
        {videoUnavailable ? (
          <p className="video-dialog-fallback" role="status">
            The video could not be loaded here. <a className="site-link" href={keelwatch.demoUrl} target="_blank" rel="noreferrer">Watch it on GitHub</a>
          </p>
        ) : (
          <video src={keelwatch.videoSrc} width={1280} height={928} controls autoPlay muted playsInline onError={() => setVideoUnavailable(true)} />
        )}
        <p className="video-dialog-note">
          No sound; the captions are in the picture. Recorded in the local app with synthetic data. <a className="site-link" href={keelwatch.transcriptUrl} target="_blank" rel="noreferrer">Read the transcript</a>
        </p>
      </div>
    </dialog>
  );
};

export default KeelwatchVideoDialog;
