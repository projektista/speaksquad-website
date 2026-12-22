import { useEffect, useRef } from "react";

type LoopVideoProps = {
  webm: string;
  mp4: string;
  poster: string;
  className?: string;
};

export function LoopVideo({ webm, mp4, poster, className }: LoopVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // O atributo muted do React nem sempre vale no iOS.
    video.muted = true;
    video.defaultMuted = true;

    if (typeof IntersectionObserver === "undefined") return;

    const prefersReducedMotion = () =>
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const savesData = () => Boolean((navigator as any).connection?.saveData);

    const tryPlay = () => {
      if (prefersReducedMotion() || savesData()) return;
      try {
        const result = video.play();
        if (result) result.catch(() => {});
      } catch {
        // Se o play falhar, o poster fica visível.
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) tryPlay();
          else video.pause();
        }
      },
      { rootMargin: "200px" },
    );

    observer.observe(video);

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) video.pause();
    };
    motionQuery.addEventListener("change", onMotionChange);

    return () => {
      observer.disconnect();
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <video
      ref={videoRef}
      muted
      loop
      playsInline
      preload="none"
      poster={poster}
      aria-hidden="true"
      tabIndex={-1}
      className={`block h-full w-full object-cover${className ? ` ${className}` : ""}`}
    >
      <source src={webm} type="video/webm" />
      <source src={mp4} type="video/mp4" />
    </video>
  );
}
