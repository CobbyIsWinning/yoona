"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

let scroller: Lenis | null = null;

export function scrollToPosition(top: number, onComplete?: () => void) {
  if (scroller) {
    scroller.scrollTo(top, { duration: 1.05, onComplete });
  } else {
    window.scrollTo({ top, behavior: "instant" });
    onComplete?.();
  }
}

export function ScrollMotion() {
  const pathname = usePathname();

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const configure = () => {
      scroller?.destroy();
      scroller = preference.matches
        ? null
        : new Lenis({
            autoRaf: true,
            lerp: 0.1,
            smoothWheel: true,
            syncTouch: false,
            anchors: true,
            stopInertiaOnNavigate: true,
            prevent: (node) => Boolean(node.closest("[data-lenis-prevent]")),
          });
    };
    configure();
    preference.addEventListener("change", configure);
    return () => {
      preference.removeEventListener("change", configure);
      scroller?.destroy();
      scroller = null;
    };
  }, []);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let dispose = () => {};

    const configure = () => {
      dispose();
      if (preference.matches || !window.IntersectionObserver) return;

      const prepared = new Set<HTMLElement>();
      const delays = new Map<HTMLElement, number>();
      const animations = new Map<HTMLElement, Animation>();
      const reveal = (element: HTMLElement) => {
        if (element.dataset.motionState !== "pending") return;
        delete element.dataset.motionState;
        const animation = element.animate(
          [
            { opacity: 0, translate: "0 28px" },
            { opacity: 1, translate: "0 0" },
          ],
          {
            duration: 850,
            delay: delays.get(element) ?? 0,
            easing: "cubic-bezier(0.16, 1, 0.3, 1)",
            fill: "backwards",
          },
        );
        animations.set(element, animation);
        animation.onfinish = () => animations.delete(element);
      };
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            reveal(entry.target as HTMLElement);
            observer.unobserve(entry.target);
          }
        },
        { threshold: 0.05, rootMargin: "0px 0px -6% 0px" },
      );

      const prepare = (element: HTMLElement, delay = 0) => {
        if (prepared.has(element)) return;
        prepared.add(element);
        // Above-the-fold content and restored scroll positions remain visible.
        if (element.getBoundingClientRect().top < window.innerHeight * 0.92)
          return;
        delays.set(element, delay);
        element.dataset.motionState = "pending";
        observer.observe(element);
      };

      document
        .querySelectorAll<HTMLElement>('[data-motion="reveal"]')
        .forEach((element) => prepare(element));
      document
        .querySelectorAll<HTMLElement>('[data-motion="stagger"]')
        .forEach((group) => {
          Array.from(group.children).forEach((child, index) => {
            if (child instanceof HTMLElement)
              prepare(child, Math.min(index, 3) * 85);
          });
        });

      const imageFrames = Array.from(
        document.querySelectorAll<HTMLElement>("[data-scroll-image]"),
      );
      const visibleImages = new Set<HTMLElement>();
      const imageObserver = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting)
            visibleImages.add(entry.target as HTMLElement);
          else visibleImages.delete(entry.target as HTMLElement);
        }
        requestUpdate();
      });
      const hero = document.querySelector<HTMLElement>(".press-hero");
      const cards = Array.from(
        hero?.querySelectorAll<HTMLElement>(".press-float") ?? [],
      );
      let frame = 0;
      const update = () => {
        frame = 0;
        if (window.innerWidth > 800) {
          for (const element of visibleImages) {
            const rect = element.getBoundingClientRect();
            const progress = Math.max(
              0,
              Math.min(
                1,
                (window.innerHeight - rect.top) /
                  (window.innerHeight + rect.height),
              ),
            );
            const shift = (0.5 - progress) * Math.min(32, rect.height * 0.05);
            element.style.setProperty("--image-drift", `${shift.toFixed(2)}px`);
          }
          if (hero && hero.dataset.paused !== "true") {
            const rect = hero.getBoundingClientRect();
            const progress = Math.max(0, Math.min(1, -rect.top / rect.height));
            cards.forEach((card, index) => {
              const direction = [0, 1, 4].includes(index) ? -1 : 1;
              card.style.setProperty(
                "--scroll-card-x",
                `${direction * progress * 75}px`,
              );
              card.style.setProperty(
                "--scroll-card-y",
                `${-progress * (40 + index * 10)}px`,
              );
            });
          }
        }
      };
      function requestUpdate() {
        if (!frame) frame = window.requestAnimationFrame(update);
      }
      imageFrames.forEach((element) => imageObserver.observe(element));
      window.addEventListener("scroll", requestUpdate, { passive: true });
      window.addEventListener("resize", requestUpdate);
      requestUpdate();

      const revealFocused = (event: FocusEvent) => {
        if (!(event.target instanceof Node)) return;
        for (const element of prepared) {
          if (element.contains(event.target)) {
            delete element.dataset.motionState;
            animations.get(element)?.cancel();
            observer.unobserve(element);
          }
        }
      };
      document.addEventListener("focusin", revealFocused);

      dispose = () => {
        observer.disconnect();
        imageObserver.disconnect();
        window.cancelAnimationFrame(frame);
        window.removeEventListener("scroll", requestUpdate);
        window.removeEventListener("resize", requestUpdate);
        document.removeEventListener("focusin", revealFocused);
        animations.forEach((animation) => animation.cancel());
        prepared.forEach((element) => delete element.dataset.motionState);
        imageFrames.forEach((element) =>
          element.style.removeProperty("--image-drift"),
        );
        cards.forEach((card) => {
          card.style.removeProperty("--scroll-card-x");
          card.style.removeProperty("--scroll-card-y");
        });
      };
    };

    configure();
    preference.addEventListener("change", configure);
    return () => {
      preference.removeEventListener("change", configure);
      dispose();
    };
  }, [pathname]);

  return null;
}
