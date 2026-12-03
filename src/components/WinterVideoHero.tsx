import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Play } from "lucide-react";

function errorName(error: unknown): string {
  if (typeof error === "object" && error !== null && "name" in error) {
    return String((error as { name?: unknown }).name);
  }
  return "";
}

export function WinterVideoHero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const hasStartedRef = useRef(false);
  const [failed, setFailed] = useState(false);
  const [manualPlay, setManualPlay] = useState(false);
  const [started, setStarted] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  const fallback = failed || (reducedMotion && !manualPlay);
  const canAutoPlay = !reducedMotion || manualPlay;
  const showControl = reducedMotion && !started;

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    const stage = stageRef.current;
    if (!video || !stage) return;

    let inView = true;
    let tabVisible = document.visibilityState === "visible";
    let focused = document.hasFocus();

    const attemptPlay = () => {
      if (fallback || !canAutoPlay || !tabVisible || !focused || !inView || !video.paused) return;
      video.play().catch((error) => {
        const name = errorName(error);
        if (name === "AbortError") return;
        if (name === "NotAllowedError") {
          if (!hasStartedRef.current) setFailed(true);
          return;
        }
        setFailed(true);
      });
    };

    const sync = () => {
      if (fallback || !canAutoPlay || !tabVisible || !focused || !inView) {
        video.pause();
        return;
      }
      attemptPlay();
    };

    const onVisibility = () => {
      tabVisible = document.visibilityState === "visible";
      sync();
    };
    const onFocus = () => {
      focused = true;
      sync();
    };
    const onBlur = () => {
      focused = false;
      sync();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        inView = entry.isIntersecting && entry.intersectionRatio >= 0.25;
        sync();
      },
      { threshold: [0, 0.25] },
    );
    observer.observe(stage);

    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("focus", onFocus);
    window.addEventListener("blur", onBlur);
    sync();

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("focus", onFocus);
      window.removeEventListener("blur", onBlur);
      video.pause();
    };
  }, [fallback, canAutoPlay]);

  const startPlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    setManualPlay(true);
    setFailed(false);
    video.play().catch((error) => {
      const name = errorName(error);
      if (name === "AbortError") return;
      setFailed(true);
      setManualPlay(false);
      setStarted(false);
    });
  };

  return (
    <section className="winter-hero" aria-label="Winter 2027 teaser">
      <div className="winter-hero-stage" ref={stageRef}>
        <div className="winter-hero-media">
          <video
            ref={videoRef}
            className={fallback ? "winter-hero-video is-hidden" : "winter-hero-video"}
            src="/winter-2027-teaser.mp4"
            autoPlay={!fallback}
            loop
            muted
            playsInline
            preload="auto"
            onError={() => {
              setFailed(true);
              setStarted(false);
            }}
            onPlaying={() => {
              hasStartedRef.current = true;
              setStarted(true);
              setFailed(false);
            }}
          />
          {fallback && (
            <img
              className="winter-hero-fallback"
              src="/winter-2027-poster.png"
              alt="Winter 2027 teaser"
            />
          )}
          {showControl && (
            <button type="button" className="winter-hero-play" onClick={startPlayback}>
              <Play size={22} aria-hidden="true" />
              Play teaser
            </button>
          )}
        </div>
        <a className="winter-hero-signup" href="#join">
          Sign Up <ArrowUpRight size={17} />
        </a>
      </div>
    </section>
  );
}
