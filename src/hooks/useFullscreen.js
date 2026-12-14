import { useCallback, useEffect, useState } from "react";

function getFullscreenElement() {
  return (
    document.fullscreenElement ||
    document.webkitFullscreenElement ||
    document.mozFullScreenElement ||
    document.msFullscreenElement ||
    null
  );
}

async function requestFullscreen(element) {
  if (element.requestFullscreen) return element.requestFullscreen();
  if (element.webkitRequestFullscreen) return element.webkitRequestFullscreen();
  if (element.mozRequestFullScreen) return element.mozRequestFullScreen();
  if (element.msRequestFullscreen) return element.msRequestFullscreen();
  throw new Error("Fullscreen API unavailable");
}

async function exitFullscreen() {
  if (document.exitFullscreen) return document.exitFullscreen();
  if (document.webkitExitFullscreen) return document.webkitExitFullscreen();
  if (document.mozCancelFullScreen) return document.mozCancelFullScreen();
  if (document.msExitFullscreen) return document.msExitFullscreen();
  throw new Error("Fullscreen API unavailable");
}

export function useFullscreen(targetRef) {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isSupported, setIsSupported] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const supported = Boolean(
      document.documentElement.requestFullscreen ||
        document.documentElement.webkitRequestFullscreen ||
        document.documentElement.mozRequestFullScreen ||
        document.documentElement.msRequestFullscreen
    );
    setIsSupported(supported);

    const sync = () => {
      const active = getFullscreenElement();
      const target = targetRef?.current;
      setIsFullscreen(Boolean(active && (!target || active === target || target.contains(active))));
    };

    document.addEventListener("fullscreenchange", sync);
    document.addEventListener("webkitfullscreenchange", sync);
    document.addEventListener("mozfullscreenchange", sync);
    document.addEventListener("MSFullscreenChange", sync);
    sync();

    return () => {
      document.removeEventListener("fullscreenchange", sync);
      document.removeEventListener("webkitfullscreenchange", sync);
      document.removeEventListener("mozfullscreenchange", sync);
      document.removeEventListener("MSFullscreenChange", sync);
    };
  }, [targetRef]);

  const enter = useCallback(async () => {
    setError(null);
    const el = targetRef?.current || document.documentElement;
    try {
      await requestFullscreen(el);
      setIsFullscreen(true);
    } catch (err) {
      setIsSupported(false);
      setError(err?.message || "Unable to enter fullscreen");
      // Graceful fallback: maximize visual chrome via CSS class
      el.classList.add("is-fullscreen-fallback");
      setIsFullscreen(true);
    }
  }, [targetRef]);

  const exit = useCallback(async () => {
    setError(null);
    const el = targetRef?.current || document.documentElement;
    try {
      if (getFullscreenElement()) {
        await exitFullscreen();
      }
    } catch (err) {
      setError(err?.message || "Unable to exit fullscreen");
    } finally {
      el.classList.remove("is-fullscreen-fallback");
      setIsFullscreen(false);
    }
  }, [targetRef]);

  const toggle = useCallback(async () => {
    if (isFullscreen) await exit();
    else await enter();
  }, [enter, exit, isFullscreen]);

  return {
    isFullscreen,
    isSupported,
    error,
    enter,
    exit,
    toggle,
  };
}
