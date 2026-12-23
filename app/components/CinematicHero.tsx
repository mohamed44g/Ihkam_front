"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const JourneyWorld = dynamic(() => import("./JourneyWorld"), { ssr: false });

const chapters = [
  { title: "جدة، حيث تبدأ الحكاية", en: "Jeddah, where it begins", label: "JEDDAH CITY", body: "من المدينة التي نعرفها، نقترب من القرار الذي يصنع الفرق." },
  { title: "إحكام القانون", en: "Ahkam Law Firm", label: "AHKAM BUILDING", body: "وجهة قانونية تجمع الخبرة المهنية ووضوح الطريق." },
  { title: "على طاولة القرار", en: "The decision table", label: "THE DECISION TABLE", body: "ثلاثة ملفات، ولكل موضوع طريقته في الفهم والمعالجة." },
  { title: "خدمات تصنع الوضوح", en: "Legal services", label: "LEGAL SERVICES", body: "اختر ملفاً لتتعرف على مساره القانوني." },
  { title: "من نحن", en: "About Ahkam", label: "ABOUT AHKAM", body: "معرفة قانونية متخصصة، وسرية مهنية، ونطاق عمل واضح." },
  { title: "قرارك التالي يبدأ هنا", en: "Make your next decision", label: "FINAL DECISION", body: "أخبرنا بموضوعك، ونساعدك على اختيار الخطوة القانونية المناسبة." },
] as const;

const files = [
  { title: "تأسيس الشركات", en: "Company formation", body: "هيكلة أعمالك وخطوات التأسيس على أساس قانوني واضح.", href: "/#services", icon: "▥" },
  { title: "العقود والاتفاقيات", en: "Contracts & agreements", body: "صياغة ومراجعة البنود التي تنظم حقوق الأطراف والتزاماتهم.", href: "/#legal-drafting", icon: "✒" },
  { title: "إدارة النزاعات", en: "Dispute management", body: "دراسة الوقائع والخيارات قبل اتخاذ الخطوة التالية.", href: "/#legal-review", icon: "⚖" },
] as const;

export default function CinematicHero() {
  const root = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [fileIndex, setFileIndex] = useState(0);
  const [focusedFile, setFocusedFile] = useState<number | null>(null);
  const [english, setEnglish] = useState(false);
  const [lite, setLite] = useState(true);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const setupLite = requestAnimationFrame(() => setLite(reduce || window.matchMedia("(max-width: 767px)").matches || (navigator.hardwareConcurrency ?? 8) <= 4));
    let cancelled = false;
    let cleanup: (() => void) | undefined;
    async function setup() {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled || !root.current) return;
      gsap.registerPlugin(ScrollTrigger);
      const trigger = ScrollTrigger.create({
        trigger: root.current, start: "top top", end: reduce ? "+=300%" : "+=720%",
        pin: true, scrub: 1, anticipatePin: 1,
        onUpdate: self => setProgress(self.progress),
      });
      cleanup = () => trigger.kill();
    }
    void setup();
    return () => { cancelled = true; cancelAnimationFrame(setupLite); cleanup?.(); };
  }, []);

  useEffect(() => {
    const toggleLanguage = () => setEnglish((current) => !current);
    window.addEventListener("ihkam:toggle-language", toggleLanguage);
    return () => window.removeEventListener("ihkam:toggle-language", toggleLanguage);
  }, []);

  useEffect(() => {
    if (focusedFile === null) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnNavigation = () => setFocusedFile(null);
    window.addEventListener("hashchange", closeOnNavigation);
    return () => { document.body.style.overflow = previous; window.removeEventListener("hashchange", closeOnNavigation); };
  }, [focusedFile]);

  const active = Math.min(5, Math.floor(progress * 6));
  const openFile = active === 3 ? focusedFile : null;
  const chapter = chapters[active];
  const chosen = files[fileIndex];
  return <section ref={root} id="top" aria-label="رحلة إحكام القانونية" dir={english ? "ltr" : "rtl"} className="relative h-svh min-h-[600px] overflow-hidden bg-[#07131d] text-white">
    {lite ? <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `linear-gradient(90deg, rgba(7,19,29,.48), rgba(7,19,29,.12)), url(${active < 2 || active === 5 ? "/assets/jeddah-residential.webp" : "/assets/jeddah-facade.webp"})` }} />
      : <JourneyWorld progress={progress} selectedFile={fileIndex} lite={false} onSelect={index => { setFileIndex(index); if (active === 3) setFocusedFile(index); }} />}
    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06111d]/55 via-transparent to-[#06111d]/20" />
    <div className="absolute inset-x-5 top-28 z-20 mx-auto flex max-w-[1500px] items-center justify-between gap-3 sm:inset-x-8 lg:inset-x-14">
      <div className="flex items-center gap-3 text-[10px] tracking-[.2em] text-[#dcc39a]"><span className="h-px w-8 bg-[#c5a880]" />{chapter.label}</div>
      <div />
    </div>
    <div className="pointer-events-none absolute inset-x-5 bottom-[12%] z-20 mx-auto max-w-[1500px] sm:inset-x-8 lg:inset-x-14">
      <div className="pointer-events-auto max-w-[440px] p-5 [text-shadow:0_2px_14px_rgba(0,0,0,.8)]">
        <p className="mb-4 text-xs tracking-[.25em] text-[#d8bb8f]">{String(active + 1).padStart(2, "0")} / 06</p>
        <h1 className="text-[clamp(2rem,3.2vw,3.5rem)] font-light leading-[1.3]">{english ? chapter.en : chapter.title}</h1>
        <p className="mt-5 max-w-lg text-base leading-8 text-white/70 sm:text-lg">{english ? ["From Jeddah, we help you take an informed legal step.", "Professional legal advice with a clear path forward.", "Three files, each with its own path to understanding your matter.", "Select a file to explore the right legal approach.", "Specialist knowledge, professional discretion and a clear scope of work.", "Tell us about your matter and find the right next step."][active] : chapter.body}</p>
        {active === 3 && openFile === null && <div className="mt-6 grid max-w-xl gap-2 sm:grid-cols-3" role="group" aria-label={english ? "Legal files" : "الملفات القانونية"}>{files.map((file, index) => <button type="button" key={file.en} onClick={() => { setFileIndex(index); setFocusedFile(index); }} aria-pressed={fileIndex === index} className={`min-h-20 border p-3 text-start transition-all hover:-translate-y-1 hover:border-[#d8bb8f] ${fileIndex === index ? "border-[#d8bb8f] bg-[#a58050]/25" : "border-white/30 bg-[#07131d]/65"}`}><span className="me-2 text-xl text-[#d8bb8f]">{file.icon}</span><span className="text-sm">{english ? file.en : file.title}</span></button>)}</div>}
        {active === 3 && openFile !== null && <div key={fileIndex} className="mt-4 max-w-xl border-s-2 border-[#d8bb8f] bg-[#07131d]/90 p-5"><div className="flex items-center justify-between gap-4"><strong className="text-[#d8bb8f]">{english ? chosen.en : chosen.title}</strong><button type="button" onClick={() => setFocusedFile(null)} className="text-xs underline underline-offset-4">{english ? "Back to files" : "الرجوع للملفات"}</button></div><p className="mt-3 text-sm leading-7 text-white/80">{english ? chosen.en : chosen.body}</p><p className="mt-2 text-xs text-[#d8bb8f]">{fileIndex === 0 ? (english ? "Formation · registration · licensing" : "تأسيس · سجل تجاري · ترخيص") : fileIndex === 1 ? (english ? "Clauses · review · signature" : "بنود · مراجعة · توقيع") : (english ? "Study · options · resolution" : "دراسة · خيارات · تسوية")}</p><Link href={chosen.href} onClick={() => setFocusedFile(null)} className="mt-4 inline-block text-sm text-[#d8bb8f] underline underline-offset-4">{english ? "Explore services" : "استكشف الخدمة"}</Link></div>}
        {active === 4 && <div className="mt-6 grid gap-2 sm:grid-cols-3">{[
          ["فريق العمل", "خبرة مهنية وفق طبيعة كل طلب", "Team", "Professional care for each matter"],
          ["الخبرات", "استشارات ومراجعة وصياغة قانونية", "Expertise", "Advice, review and drafting"],
          ["قيمنا", "الدقة · السرية · الوضوح · النزاهة", "Values", "Accuracy · privacy · clarity · integrity"],
        ].map(card => <div key={card[0]} className="border border-[#d8bb8f]/60 bg-[#07131d]/80 p-3 text-sm"><strong className="block text-[#d8bb8f]">{english ? card[2] : card[0]}</strong><span className="mt-1 block text-white/75">{english ? card[3] : card[1]}</span></div>)}</div>}
        {active === 4 && <Link href="/#about" className="mt-5 inline-flex border border-[#d8bb8f] px-6 py-3 text-sm text-[#f2dfc1] hover:bg-[#d8bb8f] hover:text-[#07131d]">{english ? "Meet Ahkam" : "تعرّف على إحكام"}</Link>}
        {active === 5 && <form action="/request" method="get" className="mt-5 grid gap-2 border border-[#d8bb8f]/50 bg-[#07131d]/85 p-4 sm:grid-cols-2">
          <input name="clientName" required autoComplete="name" aria-label={english ? "Full name" : "الاسم الكامل"} placeholder={english ? "Full name" : "الاسم الكامل"} className="min-w-0 border border-white/25 bg-white/10 px-3 py-2 text-sm placeholder:text-white/50" />
          <input name="clientPhone" required type="tel" autoComplete="tel" dir="ltr" aria-label={english ? "Phone number" : "رقم الجوال"} placeholder={english ? "Phone number" : "رقم الجوال"} className="min-w-0 border border-white/25 bg-white/10 px-3 py-2 text-sm placeholder:text-white/50" />
          <select name="subjectTitle" required aria-label={english ? "Consultation type" : "نوع الاستشارة"} defaultValue="" className="min-w-0 border border-white/25 bg-[#13212b] px-3 py-2 text-sm sm:col-span-2"><option value="" disabled>{english ? "Choose consultation type" : "اختر نوع الاستشارة"}</option><option value="استشارة قانونية هاتفية">{english ? "Phone consultation" : "استشارة قانونية هاتفية"}</option><option value="استشارة قانونية مرئية عن بُعد">{english ? "Video consultation" : "استشارة قانونية مرئية عن بُعد"}</option><option value="استشارة قانونية حضورية">{english ? "In-person consultation" : "استشارة قانونية حضورية"}</option></select>
          <textarea name="subjectDescription" required rows={2} aria-label={english ? "Your matter" : "موضوع الاستشارة"} placeholder={english ? "Briefly describe your matter" : "نبذة عن موضوع الاستشارة"} className="min-w-0 border border-white/25 bg-white/10 px-3 py-2 text-sm placeholder:text-white/50 sm:col-span-2" />
          <button type="submit" className="bg-[#c5a880] px-5 py-3 text-sm font-semibold text-[#07131d] hover:bg-[#e6cda5] sm:col-span-2">{english ? "Continue your request" : "متابعة طلب الاستشارة"}</button>
        </form>}
      </div>
    </div>
    <div className="absolute inset-x-5 bottom-6 z-20 mx-auto flex max-w-[1500px] items-end justify-between gap-4 text-[11px] sm:inset-x-8 lg:inset-x-14">
      <div className="flex flex-wrap gap-3"><Link href="/#services" onClick={() => setFocusedFile(null)} className="border-b border-[#d8bb8f] pb-1 hover:text-[#d8bb8f]">{english ? "Services" : "الخدمات مباشرة"}</Link><Link href="/request" onClick={() => setFocusedFile(null)} className="border-b border-[#d8bb8f] pb-1 hover:text-[#d8bb8f]">{english ? "Book now" : "احجز استشارتك"}</Link></div>
      <div className="w-32 text-end sm:w-52"><span>{english ? "SCROLL TO EXPLORE" : "مرر لاستكشاف الرحلة"}</span><div className="mt-2 h-px bg-white/30"><div className="h-px bg-[#d8bb8f]" style={{ width: `${progress * 100}%` }} /></div></div>
    </div>
    <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer" className="absolute bottom-1 left-5 z-30 text-[9px] text-white/60 hover:text-white">© OpenStreetMap contributors</a>
  </section>;
}
