"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";

const JusticeScene = dynamic(() => import("./JusticeScene"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 grid place-items-center" aria-hidden="true">
      <div className="hero-ring size-[72vw] max-h-[760px] max-w-[760px] rounded-full" />
    </div>
  ),
});

export default function HeroExperience() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let cancelled = false;
    let cleanup: (() => void) | undefined;

    async function mountScrollStory() {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);

      if (cancelled || !rootRef.current) return;

      gsap.registerPlugin(ScrollTrigger);
      const root = rootRef.current;
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      const publishProgress = (progress: number) => {
        root.style.setProperty("--hero-progress", String(progress));
        root.style.setProperty("--hero-step", String(Math.min(3, Math.floor(progress * 3.05))));
        window.dispatchEvent(
          new CustomEvent("justice-progress", { detail: progress }),
        );
      };

      if (reducedMotion) {
        publishProgress(1);
        gsap.set(root.querySelectorAll("[data-scene='one']"), { autoAlpha: 1 });
        return;
      }

      const context = gsap.context(() => {
        gsap.set("[data-scene='two'], [data-scene='three']", {
          autoAlpha: 0,
          y: 56,
        });
        gsap.set("[data-proof]", { autoAlpha: 0, x: 36 });
        gsap.set("[data-split-line]", { scaleX: 0 });

        const timeline = gsap.timeline({
          defaults: { ease: "power3.inOut" },
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "+=480%",
            pin: true,
            scrub: 1.05,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => publishProgress(self.progress),
          },
        });

        timeline
          .to("[data-scene='one']", { autoAlpha: 0, x: 90, duration: 0.75 }, 0.72)
          .to("[data-scene='two']", { autoAlpha: 1, y: 0, duration: 0.85 }, 1.0)
          .to("[data-proof]", { autoAlpha: 1, x: 0, stagger: 0.13, duration: 0.6 }, 1.3)
          .to("[data-split-line]", { scaleX: 1, stagger: 0.1, duration: 0.55 }, 1.48)
          .to("[data-scene='two']", { autoAlpha: 0, x: -90, duration: 0.7 }, 2.3)
          .to("[data-scene='three']", { autoAlpha: 1, y: 0, duration: 0.9 }, 2.62)
          .fromTo(
            "[data-final-word]",
            { clipPath: "inset(0 100% 0 0)" },
            { clipPath: "inset(0 0% 0 0)", stagger: 0.11, duration: 0.78 },
            2.83,
          )
          .to("[data-final-line]", { scaleX: 1, duration: 0.6 }, 3.04)
          .to({}, { duration: 0.85 });

        publishProgress(0);
      }, root);

      cleanup = () => {
        context.revert();
        publishProgress(0);
      };
    }

    void mountScrollStory();

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  return (
    <section
      id="top"
      ref={rootRef}
      aria-label="مقدمة رُكن للمحاماة"
      className="hero-grain relative h-svh min-h-[680px] overflow-hidden bg-[var(--ink)] [--hero-progress:0] [--hero-step:0]"
    >
      <JusticeScene />

      <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
        <div className="hero-grid absolute inset-0" />
        <div className="hero-ring absolute left-[34%] top-[53%] size-[min(78vw,900px)] -translate-x-1/2 -translate-y-1/2 rounded-full md:left-[30%]" />
        <div className="hero-ring absolute left-[34%] top-[53%] size-[min(58vw,670px)] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70 md:left-[30%]" />
        <p className="outline-word absolute -bottom-[3vw] left-1/2 -translate-x-1/2 whitespace-nowrap font-display text-[20vw] leading-none tracking-[-0.08em]">
          JUSTICE
        </p>
        <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[var(--ink)] via-[var(--ink)]/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[var(--ink)] via-[var(--ink)]/75 to-transparent" />
      </div>

      <header className="absolute inset-x-0 top-0 z-40 px-5 pt-5 sm:px-8 sm:pt-7 lg:px-14">
        <nav
          className="mx-auto grid max-w-[1500px] grid-cols-[1fr_auto] items-center border-b border-white/10 pb-5 md:grid-cols-[1fr_auto_1fr]"
          aria-label="التنقل الرئيسي"
        >
          <a href="#top" className="group flex items-center gap-3 justify-self-start" aria-label="رُكن - الرئيسية">
            <span className="relative grid size-11 place-items-center border border-[var(--gold)]/55 font-display text-2xl text-[var(--sand)] transition-colors group-hover:bg-[var(--gold)] group-hover:text-[var(--ink)]">
              ر
              <span className="absolute -left-1 -top-1 size-2 border-l border-t border-[var(--sand)]" />
            </span>
            <span>
              <strong className="block text-sm tracking-[0.1em]">رُكــن</strong>
              <span className="block text-[8px] tracking-[0.15em] text-white/42">
                للمحاماة والاستشارات
              </span>
            </span>
          </a>

          <div className="hidden items-center gap-10 text-[11px] text-white/55 md:flex">
            <a className="transition-colors hover:text-[var(--sand)]" href="#practice-areas">
              مجالات الممارسة
            </a>
            <a className="transition-colors hover:text-[var(--sand)]" href="#about">
              عن المكتب
            </a>
            <a className="transition-colors hover:text-[var(--sand)]" href="#contact">
              تواصل معنا
            </a>
          </div>

          <a
            href="#contact"
            className="group flex items-center gap-3 justify-self-end text-[10px] font-bold text-[var(--sand)] sm:text-xs"
          >
            <span className="hidden sm:inline">احجز استشارة</span>
            <span className="grid size-10 place-items-center border border-[var(--gold)]/55 transition-all group-hover:bg-[var(--gold)] group-hover:text-[var(--ink)]">
              ↙
            </span>
          </a>
        </nav>
      </header>

      <div className="relative z-20 mx-auto h-full max-w-[1500px] px-5 sm:px-8 lg:px-14">
        <div className="absolute inset-x-5 top-[51%] -translate-y-1/2 sm:inset-x-8 lg:inset-x-14">
          <div data-scene="one" className="will-change-transform">
            <div className="grid min-h-[500px] items-center lg:grid-cols-12">
              <div className="relative z-10 lg:col-span-8 lg:col-start-5">
                <div className="mb-6 flex items-center gap-4">
                  <span className="h-px w-12 bg-[var(--gold)]" />
                  <p className="text-[9px] font-bold tracking-[0.3em] text-[var(--sand)] sm:text-[11px]">
                    استراتيجية قانونية • موقف أقوى
                  </p>
                </div>
                <h1 className="font-display text-[clamp(4.5rem,10.8vw,10.8rem)] leading-[0.76] tracking-[-0.065em]">
                  عينٌ على
                  <br />
                  <span className="gold-text mr-[8vw] inline-block">كل تفصيلة.</span>
                </h1>

                <div className="mt-9 grid gap-7 border-t border-white/12 pt-6 sm:grid-cols-[1fr_auto] sm:items-end lg:mr-[8vw] lg:max-w-3xl">
                  <p className="max-w-lg text-sm leading-7 text-white/55 sm:text-base sm:leading-8">
                    لا نكتفي بقراءة القضية؛ نكشف ما وراءها، ونبني من كل تفصيلة
                    حُجّة تصنع الفارق.
                  </p>
                  <a
                    href="#practice-areas"
                    className="group inline-flex w-fit items-center gap-5 text-xs font-bold text-[var(--sand)]"
                  >
                    اكتشف منهجنا
                    <span className="grid size-11 place-items-center rounded-full border border-[var(--gold)]/45 transition-all group-hover:bg-[var(--gold)] group-hover:text-[var(--ink)]">
                      ←
                    </span>
                  </a>
                </div>
              </div>

              <div className="absolute bottom-4 left-0 hidden w-52 border-r border-[var(--gold)]/45 pr-5 text-[10px] leading-6 text-white/38 lg:block">
                <span className="mb-2 block font-display text-3xl text-[var(--gold)]">01</span>
                التحليل الدقيق ليس خطوة أولى فقط، بل أساس كل قرار.
              </div>
            </div>
          </div>

          <div
            data-scene="two"
            className="absolute inset-x-0 top-1/2 -translate-y-1/2 will-change-transform"
          >
            <div className="relative mr-auto max-w-3xl lg:w-[58%]">
              <span className="outline-number absolute -right-8 -top-28 font-display text-[13rem] leading-none sm:-right-20 sm:text-[20rem]">
                02
              </span>
              <p className="relative mb-5 flex items-center gap-3 text-[10px] tracking-[0.3em] text-[var(--sand)]">
                <span className="size-1.5 rotate-45 bg-[var(--gold)]" />
                من التفاصيل إلى الاستراتيجية
              </p>
              <h2 className="relative font-display text-[clamp(4rem,8vw,8rem)] leading-[0.8] tracking-[-0.055em]">
                نُحلل المشهد.
                <br />
                <span className="gold-text mr-[6vw] inline-block">ثم نسبق الخطوة.</span>
              </h2>

              <div className="relative mt-10 grid gap-6 sm:grid-cols-2">
                <article data-proof className="relative pt-5">
                  <span data-split-line className="absolute inset-x-0 top-0 h-px origin-right bg-[var(--gold)]/55" />
                  <div className="flex items-start justify-between gap-6">
                    <div>
                      <h3 className="mb-3 text-sm font-bold text-[var(--sand)]">نفهم ما لا يُقال</h3>
                      <p className="text-xs leading-6 text-white/45">
                        قراءة متعمقة للوقائع والمخاطر والفرص الخفية.
                      </p>
                    </div>
                    <span className="font-display text-3xl text-white/18">A</span>
                  </div>
                </article>
                <article data-proof className="relative pt-5">
                  <span data-split-line className="absolute inset-x-0 top-0 h-px origin-right bg-[var(--gold)]/55" />
                  <div className="flex items-start justify-between gap-6">
                    <div>
                      <h3 className="mb-3 text-sm font-bold text-[var(--sand)]">نتحرك قبل أن تتعقد</h3>
                      <p className="text-xs leading-6 text-white/45">
                        سيناريوهات محسوبة وقرار واضح في اللحظة المناسبة.
                      </p>
                    </div>
                    <span className="font-display text-3xl text-white/18">B</span>
                  </div>
                </article>
              </div>
            </div>
          </div>

          <div
            data-scene="three"
            className="absolute inset-x-0 top-1/2 -translate-y-1/2 will-change-transform"
          >
            <div className="relative mx-auto min-h-[500px] max-w-6xl">
              <span className="outline-number absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-display text-[18rem] leading-none sm:text-[30rem]">
                03
              </span>
              <p className="relative mx-auto mb-7 w-fit border border-[var(--gold)]/30 bg-[var(--ink)]/55 px-5 py-2 text-[9px] tracking-[0.3em] text-[var(--sand)] backdrop-blur-md">
                النتيجة تبدأ من موقف لا يتزعزع
              </p>
              <h2 className="relative font-display text-[clamp(4rem,9.4vw,9.8rem)] leading-[0.78] tracking-[-0.065em]">
                <span data-final-word className="block text-right">نبني الحُجّة.</span>
                <span data-final-word className="gold-text mt-3 block text-left">ونحسم الموقف.</span>
              </h2>

              <div className="relative mx-auto mt-12 flex max-w-xl flex-col items-center gap-6 sm:flex-row sm:justify-between">
                <span data-final-line className="absolute inset-x-0 -top-5 h-px origin-center scale-x-0 bg-[var(--gold)]/55" />
                <p className="max-w-xs text-center text-xs leading-6 text-white/48 sm:text-right">
                  تحدّث مع فريق يرى الصورة كاملة، ويحمي ما يهمك.
                </p>
                <a
                  href="#practice-areas"
                  className="group inline-flex items-center gap-5 bg-[var(--gold)] px-7 py-4 text-xs font-bold text-[var(--ink)] transition-colors hover:bg-[var(--sand)]"
                >
                  ابدأ من هنا
                  <span className="text-lg transition-transform group-hover:-translate-x-1">←</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <aside
        aria-label="تقدم قصة الهيرو"
        className="absolute right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-4 sm:right-8 md:flex lg:right-14"
      >
        <span className="font-display text-lg text-[var(--sand)]">01</span>
        <span className="relative h-28 w-px bg-white/12">
          <span className="hero-progress absolute inset-0 bg-[var(--gold)]" />
        </span>
        <span className="font-display text-lg text-white/25">03</span>
        <span className="mt-1 [writing-mode:vertical-rl] text-[8px] tracking-[0.22em] text-white/30">
          مرّر لاستكمال القصة
        </span>
      </aside>

      <div className="absolute bottom-6 left-5 z-40 hidden items-center gap-5 text-[8px] tracking-[0.2em] text-white/28 sm:left-8 md:flex lg:left-14">
        <span>CAIRO / EGYPT</span>
        <span className="h-px w-8 bg-white/18" />
        <span>EST. 2012</span>
        <span className="size-1 rounded-full bg-[var(--gold)] shadow-[0_0_12px_var(--gold)]" />
        <span className="text-[var(--sand)]/60">AVAILABLE</span>
      </div>

      <div className="absolute bottom-6 right-1/2 z-40 hidden translate-x-1/2 items-center gap-3 text-[8px] tracking-[0.18em] text-white/24 lg:flex">
        <span>SCROLL EXPERIENCE</span>
        <span className="inline-block animate-pulse text-[var(--gold)]">↓</span>
      </div>
    </section>
  );
}
