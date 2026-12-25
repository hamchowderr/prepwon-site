"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/** Recordings of the app in public/clips, each with a wide and a phone version. */
export type ClipName = "report" | "live-call" | "practice-call" | "follow-up";

/** From this width up the wide recording shows; below it, the one filmed on a phone. */
const WIDE = "(min-width: 761px)";
const LOOPS = "(prefers-reduced-motion: no-preference)";

/**
 * A short silent recording of the app that loops while it is on screen. Nothing
 * downloads before then except its still, which is also what a visitor who asks for
 * reduced motion sees until they press Play. `label` says what the recording shows.
 */
export function AppClip({ name, label }: { name: ClipName; label: string }) {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  /** What the visitor chose with the button. It wins over scrolling. */
  const chosen = useRef<"play" | "pause">(undefined);
  const onScreen = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const v = video.current;
    if (!v || !box.current) return;
    const loops = matchMedia(LOOPS);
    const wide = matchMedia(WIDE);
    const update = () => {
      const wanted = chosen.current ? chosen.current === "play" : loops.matches;
      if (onScreen.current && wanted) void v.play().catch(() => {});
      else v.pause();
    };
    const io = new IntersectionObserver(
      ([e]) => {
        onScreen.current = e!.isIntersecting;
        update();
      },
      { threshold: 0.3 },
    );
    // The other version has another shape, so it is fetched again when the window crosses the line.
    const swap = () => {
      setStarted(false);
      v.load();
      update();
    };
    io.observe(box.current);
    loops.addEventListener("change", update);
    wide.addEventListener("change", swap);
    return () => {
      io.disconnect();
      loops.removeEventListener("change", update);
      wide.removeEventListener("change", swap);
    };
  }, []);

  function toggle() {
    const v = video.current!;
    chosen.current = v.paused ? "play" : "pause";
    if (v.paused) void v.play().catch(() => {});
    else v.pause();
  }

  const file = (size: "wide" | "phone", ext: string) => `/clips/${name}-${size}.${ext}`;
  const Icon = playing ? Pause : Play;
  return (
    <div data-clip={name} className="mx-auto w-full max-w-[420px] min-[761px]:max-w-none">
      {/* Tapping the recording pauses it too; the button below is the way in for keyboards and screen readers. */}
      <div
        ref={box}
        onClick={toggle}
        className="relative aspect-[39/62] cursor-pointer overflow-hidden rounded-[18px] bg-[#16172a] [border:1px_solid_rgba(241,236,246,.14)] [box-shadow:0_40px_100px_-40px_rgba(0,0,0,.8)] min-[761px]:aspect-[16/10]"
      >
        <picture>
          <source media={WIDE} srcSet={file("wide", "webp")} />
          <img src={file("phone", "webp")} alt={label} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        </picture>
        <video
          ref={video}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
          onPlaying={() => {
            setStarted(true);
            setPlaying(true);
          }}
          onPause={() => setPlaying(false)}
          className={cn("absolute inset-0 h-full w-full object-cover", !started && "opacity-0")}
        >
          {/* The mp4 is smaller; the webm is for browsers without H.264. */}
          <source media={WIDE} src={file("wide", "mp4")} type="video/mp4" />
          <source media={WIDE} src={file("wide", "webm")} type="video/webm" />
          <source src={file("phone", "mp4")} type="video/mp4" />
          <source src={file("phone", "webm")} type="video/webm" />
        </video>
      </div>
      {/* Outside the frame, so it never covers part of the app. */}
      <div className="mt-[12px] flex justify-end">
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Pause The Recording" : "Play The Recording"}
          className="flex h-[44px] w-[44px] cursor-pointer items-center justify-center rounded-full bg-transparent text-[#f3efe7] [border:1px_solid_rgba(241,236,246,.18)] hover:[border-color:rgba(241,236,246,.4)]"
        >
          <Icon className="size-[16px]" fill="currentColor" strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
