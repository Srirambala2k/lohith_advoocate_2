"use client";

import { useEffect, useRef } from "react";

export function HeroBackgroundVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Declarative `autoPlay` is unreliable on several mobile browsers
    // (data-saver modes, in-app browsers, bfcache restores). Nudge
    // playback imperatively and retry once more data is available.
    video.muted = true;
    const tryPlay = () => {
      video.play().catch(() => {});
    };
    tryPlay();
    video.addEventListener("loadeddata", tryPlay);
    document.addEventListener("visibilitychange", tryPlay);

    return () => {
      video.removeEventListener("loadeddata", tryPlay);
      document.removeEventListener("visibilitychange", tryPlay);
    };
  }, []);

  return (
    <video
      ref={videoRef}
      aria-hidden
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      poster="/images/madras-high-court.jpg"
      className="pointer-events-none absolute inset-0 h-full w-full object-cover"
    >
      <source src="/video/hero-background.mp4" type="video/mp4" />
    </video>
  );
}
