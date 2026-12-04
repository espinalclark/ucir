"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";
import { useIsClient } from "@/lib/hooks/useIsClient";

type Props = { src: string; poster?: string; label: string };

export function Globe({ src, poster, label }: Props) {
  const video = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();
  const isClient = useIsClient();

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !reduced) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.15 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [reduced, isClient]);

  return (
    <div
      role="img"
      aria-label={label}
      className="relative mx-auto mt-10 aspect-square w-[min(440px,80vw)] bg-cover bg-center mix-blend-screen [mask-image:radial-gradient(closest-side,#000_62%,transparent)]"
      style={poster ? { backgroundImage: `url(${poster})` } : undefined}
    >
      {isClient && (
        <video
          ref={video}
          src={src}
          poster={poster}
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          className="h-full w-full object-cover"
        />
      )}
    </div>
  );
}
