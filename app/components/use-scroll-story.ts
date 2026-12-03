"use client";

import { useEffect, useRef } from "react";
import { scrollToPosition } from "./scroll-motion";

/** Pin a desktop showcase while scrolling through its existing selectable tabs. */
export function useScrollStory(
  chapters: number,
  onChange: (index: number) => void,
) {
  const storyRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const navigate = useRef<((index: number) => void) | null>(null);

  useEffect(() => {
    const story = storyRef.current;
    const stage = stageRef.current;
    if (!story || !stage) return;
    const media = window.matchMedia(
      "(min-width: 1000px) and (min-height: 800px) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    let dispose = () => {};

    const configure = () => {
      dispose();
      if (!media.matches) return;
      let frame = 0;
      let manual = false;
      let disposed = false;
      let travel = 0;
      story.dataset.scrollStory = "active";

      const start = () =>
        window.scrollY + story.getBoundingClientRect().top - 104;
      const update = () => {
        frame = 0;
        if (disposed) return;
        const progress = Math.max(
          0,
          Math.min(1, (window.scrollY - start()) / Math.max(1, travel)),
        );
        stage.style.setProperty("--story-progress", `${progress * 100}%`);
        if (!manual) {
          onChange(Math.min(chapters - 1, Math.floor(progress * chapters)));
        }
      };
      const requestUpdate = () => {
        if (!disposed && !frame) frame = window.requestAnimationFrame(update);
      };
      const measure = () => {
        travel = Math.min(1500, window.innerHeight * 1.6);
        story.style.setProperty(
          "--story-height",
          `${stage.offsetHeight + travel}px`,
        );
        requestUpdate();
      };
      const resume = () => {
        manual = false;
        requestUpdate();
      };
      navigate.current = (index) => {
        manual = true;
        onChange(index);
        scrollToPosition(
          start() + travel * ((index + 0.12) / chapters),
          resume,
        );
      };

      const resize = new ResizeObserver(measure);
      resize.observe(stage);
      measure();
      window.addEventListener("scroll", requestUpdate, { passive: true });
      window.addEventListener("resize", measure);
      window.addEventListener("wheel", resume, { passive: true });

      dispose = () => {
        disposed = true;
        navigate.current = null;
        resize.disconnect();
        window.cancelAnimationFrame(frame);
        window.removeEventListener("scroll", requestUpdate);
        window.removeEventListener("resize", measure);
        window.removeEventListener("wheel", resume);
        delete story.dataset.scrollStory;
        story.style.removeProperty("--story-height");
        stage.style.removeProperty("--story-progress");
      };
    };
    configure();
    media.addEventListener("change", configure);
    return () => {
      media.removeEventListener("change", configure);
      dispose();
    };
  }, [chapters, onChange]);

  const selectChapter = (index: number) => {
    if (navigate.current) navigate.current(index);
    else onChange(index);
  };
  return { storyRef, stageRef, selectChapter };
}
