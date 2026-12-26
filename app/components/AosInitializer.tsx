"use client";

import { useEffect } from "react";

export default function AosInitializer() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    void import("aos").then(({ default: AOS }) => {
      if (cancelled) return;
      AOS.init({
        duration: 720,
        easing: "ease-out-cubic",
        offset: 80,
        once: true,
        mirror: false,
        anchorPlacement: "top-bottom",
      });
    });

    return () => { cancelled = true; };
  }, []);

  return null;
}
