"use client";

import { useEffect } from "react";

export default function AosInitializer() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let refreshFrame = 0;
    let observer: MutationObserver | undefined;
    void import("aos").then(({ default: AOS }) => {
      if (cancelled) return;

      const animatePageContent = () => {
        const main = document.querySelector("main");
        if (!main) return;

        const animatedElements = main.querySelectorAll<HTMLElement>(
          "h1, h2, h3, h4, p, article, li, details, blockquote, a, button, form, label, input, textarea, select, iframe, img, svg",
        );

        animatedElements.forEach((element, index) => {
          if (element.closest("#top")) return;
          if (!element.hasAttribute("data-aos")) {
            const isVisual = element.matches("img, iframe, svg");
            element.dataset.aos = isVisual ? "zoom-in" : "fade-up";
          }
          if (!element.hasAttribute("data-aos-duration")) {
            element.dataset.aosDuration = "1050";
          }
          if (!element.hasAttribute("data-aos-delay")) {
            element.dataset.aosDelay = String((index % 4) * 70);
          }
        });
      };

      animatePageContent();
      AOS.init({
        duration: 1050,
        easing: "ease-out-cubic",
        offset: 100,
        once: true,
        mirror: false,
        anchorPlacement: "top-bottom",
      });

      observer = new MutationObserver(() => {
        cancelAnimationFrame(refreshFrame);
        refreshFrame = requestAnimationFrame(() => {
          animatePageContent();
          AOS.refreshHard();
        });
      });
      observer.observe(document.body, { childList: true, subtree: true });
    });

    return () => {
      cancelled = true;
      observer?.disconnect();
      cancelAnimationFrame(refreshFrame);
    };
  }, []);

  return null;
}
