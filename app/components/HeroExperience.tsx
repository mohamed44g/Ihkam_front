"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";

const JusticeScene = dynamic(() => import("./JusticeScene"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 grid place-items-center" aria-hidden="true">
      <div className="hero-ring size-[52vw] max-h-[640px] max-w-[640px] rounded-full" />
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
        window.dispatchEvent(
          new CustomEvent("justice-progress", { detail: progress }),
        );
      };

      if (reducedMotion) {
        publishProgress(1);
        gsap.set(root.querySelectorAll("[data-scene]"), { autoAlpha: 1 });
        return;
      }

      const context = gsap.context(() => {
        gsap.set("[data-scene='two'], [data-scene='three']", {
          autoAlpha: 0,
          y: 38,
        });
        gsap.set("[data-proof]", { autoAlpha: 0, y: 24 });

        const timeline = gsap.timeline({
          defaults: { ease: "power2.inOut" },
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "+=420%",
            pin: true,
            scrub: 1.15,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => publishProgress(self.progress),
          },
        });

        timeline
          .to("[data-scene='one']", { autoAlpha: 0, y: -44, duration: 0.7 }, 0.65)
          .to("[data-scene='two']", { autoAlpha: 1, y: 0, duration: 0.8 }, 0.95)
          .to("[data-proof]", { autoAlpha: 1, y: 0, stagger: 0.12, duration: 0.55 }, 1.22)
          .to("[data-scene='two']", { autoAlpha: 0, y: -38, duration: 0.65 }, 2.18)
          .to("[data-scene='three']", { autoAlpha: 1, y: 0, duration: 0.85 }, 2.48)
          .to("[data-final-line]", { scaleX: 1, duration: 0.7 }, 2.72)
          .to({}, { duration: 0.75 });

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
      className="hero-grain relative h-svh min-h-[650px] overflow-hidden bg-[var(--ink)] [--hero-progress:0]"
    >
      <JusticeScene />

      <div aria-hidden="true" className="absolute inset-0">
        <div className="hero-ring absolute left-1/2 top-[52%] size-[min(72vw,760px)] -translate-x-1/2 -translate-y-1/2 rounded-full" />
        <div className="hero-ring absolute left-1/2 top-[52%] size-[min(54vw,570px)] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60" />
        <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[var(--ink)] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[var(--ink)] to-transparent" />
      </div>

      <header className="absolute inset-x-0 top-0 z-30 px-5 pt-5 sm:px-8 sm:pt-7 lg:px-14">
        <nav
          className="mx-auto flex max-w-[1400px] items-center justify-between border-b border-white/10 pb-5"
          aria-label="التنقل الرئيسي"
        >
          <a href="#top" className="group flex items-center gap-3" aria-label="رُكن - الرئيسية">
            <span className="grid size-10 place-items-center border border-[var(--gold)]/50 font-display text-xl text-[var(--sand)] transition-colors group-hover:bg-[var(--gold)] group-hover:text-[var(--ink)]">
              ر
            </span>
            <span>
              <strong className="block text-sm tracking-[0.08em]">رُكــن</strong>
              <span className="block text-[9px] tracking-[0.14em] text-white/45">
                للمحاماة والاستشارات
              </span>
            </span>
          </a>

          <div className="hidden items-center gap-8 text-xs text-white/60 md:flex">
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
            className="border border-[var(--gold)]/55 px-4 py-3 text-[10px] font-bold text-[var(--sand)] transition-all hover:bg-[var(--gold)] hover:text-[var(--ink)] sm:px-5 sm:text-xs"
          >
            احجز استشارة
          </a>
        </nav>
      </header>

      <div className="relative z-20 mx-auto h-full max-w-[1400px] px-5 sm:px-8 lg:px-14">
        <div className="absolute inset-x-5 top-1/2 -translate-y-1/2 sm:inset-x-8 lg:inset-x-14">
          <div
            data-scene="one"
            className="mx-auto max-w-5xl text-center will-change-transform"
          >
            <p className="mb-5 text-[10px] font-bold tracking-[0.34em] text-[var(--sand)] sm:text-xs">
              عدالةٌ تُصان • حقوقٌ لا تُساوَم
            </p>
            <h1 className="font-display text-[clamp(3.7rem,9.4vw,9.4rem)] leading-[0.84] tracking-[-0.055em]">
              نرى ما وراء
              <br />
              <span className="gold-text">تفاصيل القضية.</span>
            </h1>
            <p className="mx-auto mt-7 max-w-lg text-sm leading-7 text-white/58 sm:text-base sm:leading-8">
              خبرة قانونية راسخة، رؤية واضحة، ودفاع مدروس يحوّل التعقيد إلى
              خطوات واثقة.
            </p>
          </div>

          <div
            data-scene="two"
            className="absolute inset-x-0 top-1/2 mx-auto max-w-6xl -translate-y-1/2 will-change-transform"
          >
            <div className="grid items-center gap-6 lg:grid-cols-[1fr_1.3fr_1fr]">
              <div data-proof className="glass-panel p-6 lg:order-1">
                <span className="mb-6 block font-display text-5xl text-[var(--gold)]">01</span>
                <h2 className="mb-3 text-lg font-bold">فهمٌ عميق</h2>
                <p className="text-sm leading-7 text-white/50">
                  نقرأ القضية من كل زاوية قبل أن نرسم الطريق.
                </p>
              </div>

              <div className="text-center lg:order-2">
                <p className="mb-4 text-[10px] tracking-[0.3em] text-[var(--sand)]">
                  منهجنا في العمل
                </p>
                <h2 className="font-display text-[clamp(3rem,6vw,6.3rem)] leading-[0.95] tracking-[-0.045em]">
                  الدقة تصنع
                  <br />
                  <span className="gold-text">الموقف الأقوى.</span>
                </h2>
              </div>

              <div data-proof className="glass-panel p-6 lg:order-3">
                <span className="mb-6 block font-display text-5xl text-[var(--gold)]">02</span>
                <h2 className="mb-3 text-lg font-bold">تحرّكٌ حاسم</h2>
                <p className="text-sm leading-7 text-white/50">
                  استراتيجية واضحة وتنفيذ دقيق في التوقيت الصحيح.
                </p>
              </div>
            </div>
          </div>

          <div
            data-scene="three"
            className="absolute inset-x-0 top-1/2 mx-auto max-w-4xl -translate-y-1/2 text-center will-change-transform"
          >
            <p className="mb-5 text-[10px] tracking-[0.32em] text-[var(--sand)] sm:text-xs">
              شريكك القانوني في كل خطوة
            </p>
            <h2 className="font-display text-[clamp(3.5rem,8vw,8rem)] leading-[0.88] tracking-[-0.05em]">
              حقك يستحق
              <br />
              <span className="gold-text">موقفًا لا يتراجع.</span>
            </h2>
            <div
              data-final-line
              className="mx-auto my-7 h-px w-32 origin-center scale-x-0 bg-[var(--gold)]"
            />
            <a
              href="#practice-areas"
              className="group inline-flex items-center gap-4 bg-[var(--gold)] px-6 py-4 text-xs font-bold text-[var(--ink)] transition-colors hover:bg-[var(--sand)] sm:px-8 sm:text-sm"
            >
              استكشف خبراتنا
              <span className="text-lg transition-transform group-hover:-translate-x-1">←</span>
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-7 right-5 z-30 hidden items-end gap-3 text-[9px] tracking-[0.2em] text-white/35 sm:right-8 md:flex lg:right-14">
        <span className="[writing-mode:vertical-rl]">مرّر لاكتشاف القصة</span>
        <span className="relative h-24 w-px bg-white/12">
          <span className="hero-progress absolute inset-0 bg-[var(--gold)]" />
        </span>
      </div>

      <div className="absolute bottom-7 left-5 z-30 hidden text-left text-[9px] tracking-[0.18em] text-white/30 sm:left-8 md:block lg:left-14">
        <span className="block">القاهرة، مصر</span>
        <span className="mt-1 block text-[var(--sand)]/65">EST. 2012</span>
      </div>
    </section>
  );
}
