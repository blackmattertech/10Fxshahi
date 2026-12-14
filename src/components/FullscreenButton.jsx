import { Maximize2, Minimize2 } from "lucide-react";

export default function FullscreenButton({ isFullscreen, onToggle, isSupported }) {
  return (
    <button
      type="button"
      className="nav-btn"
      onClick={onToggle}
      aria-pressed={isFullscreen}
      aria-label={isFullscreen ? "Exit full screen" : "Enter full screen"}
      title={
        isSupported
          ? isFullscreen
            ? "Exit full screen (Esc)"
            : "Full screen"
          : "Presentation maximize mode"
      }
    >
      {isFullscreen ? <Minimize2 size={14} strokeWidth={1.75} /> : <Maximize2 size={14} strokeWidth={1.75} />}
      <span className="label">{isFullscreen ? "Exit" : "Full Screen"}</span>
    </button>
  );
}
