import HeroExperience from "./components/HeroExperience";

const practiceAreas = [
  {
    number: "01",
    title: "القضايا التجارية",
    description:
      "حلول قانونية تحمي أعمالك وتدعم قراراتك في العقود والنزاعات والشراكات.",
  },
  {
    number: "02",
    title: "التحكيم وتسوية النزاعات",
    description:
      "تمثيل مهني واستراتيجية تفاوض دقيقة للوصول إلى أفضل نتيجة ممكنة.",
  },
  {
    number: "03",
    title: "الاستشارات المؤسسية",
    description:
      "رؤية قانونية استباقية تساعد المؤسسات على النمو بثقة وامتثال كامل.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-clip bg-[var(--ink)] text-[var(--ivory)]">
      <HeroExperience />

      <section
        id="practice-areas"
        aria-labelledby="practice-title"
        className="relative isolate bg-[var(--paper)] px-5 py-24 text-[var(--ink)] sm:px-8 lg:px-14 lg:py-32"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 opacity-45 [background-image:radial-gradient(circle_at_1px_1px,rgba(8,12,20,.12)_1px,transparent_0)] [background-size:28px_28px]"
        />

        <div className="mx-auto max-w-[1400px]">
          <div className="grid gap-10 border-b border-[var(--ink)]/15 pb-12 lg:grid-cols-[1fr_1.45fr] lg:items-end">
            <div>
              <p className="mb-4 flex items-center gap-3 text-xs font-bold tracking-[0.22em] text-[var(--bronze)]">
                <span className="h-px w-9 bg-current" />
                خبراتنا القانونية
              </p>
              <h2
                id="practice-title"
                className="font-display text-[clamp(2.8rem,6vw,6.6rem)] leading-[1.1] tracking-[-0.045em]"
              >
                <span className="block">خبرة تصنع</span>
                <span className="mt-[0.5em] block text-[var(--bronze)]">فارقًا حقيقيًا.</span>
              </h2>
            </div>
            <p className="max-w-xl text-base leading-8 text-[var(--ink)]/65 lg:justify-self-end lg:text-lg">
              نفهم أن كل قضية تحمل تفاصيلها الخاصة. لذلك نجمع بين التحليل
              الدقيق، والوضوح في التواصل، والتحرك الحاسم في الوقت المناسب.
            </p>
          </div>

          <div className="grid lg:grid-cols-3">
            {practiceAreas.map((area) => (
              <article
                key={area.number}
                className="group relative border-b border-[var(--ink)]/15 py-10 transition-colors duration-500 lg:border-b-0 lg:border-l lg:px-8 lg:py-14 first:lg:pr-0 last:lg:border-l-0"
              >
                <div className="mb-16 flex items-center justify-between">
                  <span className="font-display text-2xl text-[var(--bronze)]">
                    {area.number}
                  </span>
                  <span
                    aria-hidden="true"
                    className="grid size-11 place-items-center rounded-full border border-[var(--ink)]/20 transition-all duration-500 group-hover:rotate-45 group-hover:border-[var(--bronze)] group-hover:bg-[var(--bronze)] group-hover:text-white"
                  >
                    ↗
                  </span>
                </div>
                <h3 className="mb-5 text-2xl font-bold">{area.title}</h3>
                <p className="max-w-sm leading-7 text-[var(--ink)]/60">
                  {area.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
