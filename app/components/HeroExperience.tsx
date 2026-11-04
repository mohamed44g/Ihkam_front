"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";

const ClassicOfficeScene = dynamic(() => import("./ClassicOfficeScene"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 grid place-items-center bg-[var(--ink)]" aria-hidden="true">
      <div className="relative h-[58vh] w-[min(72vw,520px)] border-x-[18px] border-t-[18px] border-[#4b2d1c] bg-gradient-to-b from-[#221710] to-[#090807] shadow-[0_0_0_2px_#c5a880,0_40px_120px_#000]">
        <div className="absolute left-1/2 top-20 h-px w-32 -translate-x-1/2 bg-[var(--gold)]" />
        <div className="absolute left-1/2 top-1/2 size-16 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--gold)]/50" />
      </div>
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
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const publishProgress = (progress: number) => {
        root.style.setProperty("--hero-progress", String(progress));
        window.dispatchEvent(new CustomEvent("justice-progress", { detail: progress }));
      };

      if (reducedMotion) {
        publishProgress(0.78);
        gsap.set("[data-scene='one']", { autoAlpha: 1 });
        return;
      }

      const context = gsap.context(() => {
        gsap.set("[data-scene='two'], [data-scene='three'], [data-scene='four']", {
          autoAlpha: 0,
          y: 38,
        });
        gsap.set("[data-room-detail]", { autoAlpha: 0, y: 18 });

        const timeline = gsap.timeline({
          defaults: { ease: "power3.inOut" },
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "+=650%",
            pin: true,
            scrub: 1.15,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => publishProgress(self.progress),
          },
        });

        timeline
          .to("[data-scene='one']", { autoAlpha: 0, scale: 0.94, duration: 0.26 }, 0.08)
          .to("[data-scene='two']", { autoAlpha: 1, y: 0, duration: 0.72 }, 1.02)
          .to("[data-scene='two'] [data-room-detail]", { autoAlpha: 1, y: 0, stagger: 0.1, duration: 0.46 }, 1.27)
          .to("[data-scene='two']", { autoAlpha: 0, x: -50, duration: 0.65 }, 2.08)
          .to("[data-scene='three']", { autoAlpha: 1, y: 0, duration: 0.72 }, 2.36)
          .to("[data-scene='three'] [data-room-detail]", { autoAlpha: 1, y: 0, stagger: 0.1, duration: 0.46 }, 2.61)
          .to("[data-scene='three']", { autoAlpha: 0, x: 50, duration: 0.65 }, 3.43)
          .to("[data-scene='four']", { autoAlpha: 1, y: 0, duration: 0.78 }, 3.72)
          .to("[data-scene='four'] [data-room-detail]", { autoAlpha: 1, y: 0, stagger: 0.1, duration: 0.5 }, 3.96)
          .to("[data-final-line]", { scaleX: 1, duration: 0.62 }, 4.24)
          .to({}, { duration: 1.15 });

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
      aria-label="جولة داخل مكتب v-office للمحاماة"
      className="hero-grain relative h-svh min-h-[700px] overflow-hidden bg-[var(--ink)] [--hero-progress:0]"
    >
      <ClassicOfficeScene />

      <div aria-hidden="true" className="office-vignette pointer-events-none absolute inset-0 z-[15]">
        <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-black/80 via-black/35 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
        <div className="absolute inset-y-0 left-0 w-[18vw] bg-gradient-to-r from-black/45 to-transparent" />
        <div className="absolute inset-y-0 right-0 w-[18vw] bg-gradient-to-l from-black/45 to-transparent" />
      </div>

      <header className="absolute inset-x-0 top-0 z-40 px-5 pt-5 sm:px-8 sm:pt-7 lg:px-14">
        <nav
          className="mx-auto grid max-w-[1500px] grid-cols-[1fr_auto] items-center border-b border-white/15 pb-5 md:grid-cols-[1fr_auto_1fr]"
          aria-label="التنقل الرئيسي"
        >
          <a href="#top" className="group flex items-center gap-3 justify-self-start" aria-label="v-office - الرئيسية">
            <span className="relative grid size-11 place-items-center border border-[var(--gold)]/70 bg-black/20 text-2xl text-[var(--sand)] backdrop-blur-sm transition-colors group-hover:bg-[var(--gold)] group-hover:text-[var(--ink)]">
              v
              <span className="absolute -left-1 -top-1 size-2 border-l border-t border-[var(--sand)]" />
            </span>
            <span>
              <strong dir="ltr" className="block text-sm tracking-[0.08em]">v-office</strong>
              <span className="block text-[8px] tracking-[0.15em] text-white/50">للمحاماة والاستشارات</span>
            </span>
          </a>

          <div className="hidden items-center gap-10 text-[11px] text-white/65 md:flex">
            <a className="transition-colors hover:text-[var(--sand)]" href="#practice-areas">مجالات الممارسة</a>
            <a className="transition-colors hover:text-[var(--sand)]" href="#about">عن المكتب</a>
            <a className="transition-colors hover:text-[var(--sand)]" href="#contact">تواصل معنا</a>
          </div>

          <a href="#contact" className="group flex items-center gap-3 justify-self-end text-[10px] font-semibold text-[var(--sand)] sm:text-xs">
            <span className="hidden sm:inline">احجز استشارة</span>
            <span className="grid size-10 place-items-center border border-[var(--gold)]/65 bg-black/20 backdrop-blur-sm transition-all group-hover:bg-[var(--gold)] group-hover:text-[var(--ink)]">↙</span>
          </a>
        </nav>
      </header>

      <div className="relative z-20 mx-auto h-full max-w-[1500px] px-5 sm:px-8 lg:px-14">
        <div data-scene="one" className="absolute inset-x-5 top-[50%] -translate-y-1/2 text-center will-change-transform sm:inset-x-8 lg:inset-x-14">
          <p className="mb-5 text-[9px] font-semibold tracking-[0.26em] text-[var(--sand)] sm:text-[11px]">
            مرحبًا بك في <span dir="ltr">v-office</span> • ادخل لتبدأ الحكاية
          </p>
          <h1 className="mx-auto max-w-5xl text-[clamp(4.2rem,9vw,9rem)] font-light leading-[0.88] tracking-[-0.055em]">
            كل قضية تبدأ
            <br />
            <span className="gold-text">
              من <span aria-label="بابٍ" className="relative inline-block pb-[0.12em]">باب<span aria-hidden="true" className="absolute bottom-[0.02em] left-[0.08em] h-[0.035em] w-[0.2em] -rotate-[18deg] rounded-full bg-[var(--sand)] after:absolute after:-bottom-[0.07em] after:left-0 after:h-full after:w-full after:rounded-full after:bg-[var(--sand)]" /></span> نفهمه.
            </span>
          </h1>
        </div>

        <article data-scene="two" className="absolute inset-x-5 top-[47%] -translate-y-1/2 will-change-transform sm:inset-x-8 lg:inset-x-14">
          <div className="mr-auto w-full max-w-[520px] border border-[var(--gold)]/30 bg-[rgba(8,10,12,.76)] p-6 shadow-[0_30px_90px_rgba(0,0,0,.45)] backdrop-blur-xl sm:p-8">
            <div data-room-detail className="mb-6 flex items-center justify-between border-b border-white/12 pb-4">
              <span className="text-[9px] tracking-[0.24em] text-[var(--sand)]">الباب الأول / غرفة الاستشارة</span>
              <span className="text-3xl font-light text-[var(--gold)]/70">01</span>
            </div>
            <h2 data-room-detail className="text-[clamp(3.2rem,6vw,5.8rem)] font-light leading-[0.92] tracking-[-0.045em]">
              نسمعك أولًا.
              <br />
              <span className="gold-text">ثم نرسم الطريق.</span>
            </h2>
            <p data-room-detail className="mt-6 max-w-md text-sm leading-7 text-white/58">
              نفهم التفاصيل والهدف والمخاطر قبل تقديم رأي قانوني واضح يمكن البناء عليه.
            </p>
            <div data-room-detail className="mt-7 flex gap-5 border-t border-white/12 pt-5 text-[9px] tracking-[0.15em] text-white/42">
              <span>استشارة</span><span>•</span><span>عقود</span><span>•</span><span>تخطيط</span>
            </div>
          </div>
        </article>

        <article data-scene="three" className="absolute inset-x-5 top-[51%] -translate-y-1/2 will-change-transform sm:inset-x-8 lg:inset-x-14">
          <div className="ml-auto w-full max-w-[540px] border border-[var(--gold)]/30 bg-[rgba(8,10,12,.76)] p-6 shadow-[0_30px_90px_rgba(0,0,0,.45)] backdrop-blur-xl sm:p-8">
            <div data-room-detail className="mb-6 flex items-center justify-between border-b border-white/12 pb-4">
              <span className="text-[9px] tracking-[0.24em] text-[var(--sand)]">الباب الثاني / غرفة القضايا</span>
              <span className="text-3xl font-light text-[var(--gold)]/70">02</span>
            </div>
            <h2 data-room-detail className="text-[clamp(3.2rem,6vw,5.8rem)] font-light leading-[0.92] tracking-[-0.045em]">
              نقرأ الدليل.
              <br />
              <span className="gold-text">ونبني الموقف.</span>
            </h2>
            <p data-room-detail className="mt-6 max-w-md text-sm leading-7 text-white/58">
              كل مستند له وزن، وكل تفصيلة لها توقيت. نرتّب المشهد حتى تصبح الحُجّة أكثر وضوحًا وقوة.
            </p>
            <div data-room-detail className="mt-7 grid grid-cols-3 gap-2 text-center text-[9px] text-white/48">
              <span className="border border-white/10 py-3">تحليل</span>
              <span className="border border-white/10 py-3">استراتيجية</span>
              <span className="border border-white/10 py-3">تمثيل</span>
            </div>
          </div>
        </article>

        <article data-scene="four" className="absolute inset-x-5 top-[43%] -translate-y-1/2 will-change-transform sm:inset-x-8 lg:inset-x-14">
          <div className="mr-auto w-full max-w-[560px] border border-[var(--gold)]/35 bg-[rgba(8,10,12,.8)] p-6 shadow-[0_30px_100px_rgba(0,0,0,.5)] backdrop-blur-xl sm:p-8">
            <div data-room-detail className="mb-6 flex items-center justify-between border-b border-white/12 pb-4">
              <span className="text-[9px] tracking-[0.24em] text-[var(--sand)]">الباب الثالث / مكتب الشراكة</span>
              <span className="text-3xl font-light text-[var(--gold)]/70">03</span>
            </div>
            <h2 data-room-detail className="text-[clamp(3.2rem,6vw,5.8rem)] font-light leading-[0.92] tracking-[-0.045em]">
              شريك قانوني
              <br />
              <span className="gold-text">يرى الصورة كاملة.</span>
            </h2>
            <p data-room-detail className="mt-6 max-w-md text-sm leading-7 text-white/58">
              من القرار الأول إلى النتيجة الأخيرة، نحمي مصالحك ونبقى بجانبك في كل خطوة.
            </p>
            <div data-room-detail className="relative mt-8 flex flex-col gap-5 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <span data-final-line className="absolute inset-x-0 top-0 h-px origin-right scale-x-0 bg-[var(--gold)]/60" />
              <a href="#practice-areas" className="group inline-flex w-fit items-center gap-5 bg-[var(--gold)] px-7 py-4 text-xs font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--sand)]">
                ابدأ استشارتك
                <span className="text-lg transition-transform group-hover:-translate-x-1">←</span>
              </a>
              <span className="text-[9px] tracking-[0.15em] text-white/35">الباب الأخير يقودك إلى خبراتنا</span>
            </div>
          </div>
        </article>
      </div>

      <aside aria-label="تقدم الجولة" className="absolute right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-4 sm:right-8 md:flex lg:right-14">
        <span className="text-sm font-medium text-[var(--sand)]">01</span>
        <span className="relative h-32 w-px bg-white/15"><span className="hero-progress absolute inset-0 bg-[var(--gold)]" /></span>
        <span className="text-sm text-white/30">04</span>
        <span className="mt-1 [writing-mode:vertical-rl] text-[8px] tracking-[0.22em] text-white/40">جولة داخل المكتب</span>
      </aside>

      <div className="absolute bottom-6 right-1/2 z-40 hidden translate-x-1/2 items-center gap-3 text-[8px] tracking-[0.18em] text-white/35 lg:flex">
        <span>SCROLL TO WALK</span><span className="animate-pulse text-[var(--gold)]">↓</span>
      </div>
    </section>
  );
}
