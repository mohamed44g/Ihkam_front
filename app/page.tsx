import Image from "next/image";
import HeroExperience from "./components/CinematicHero";
import ContactInquiryForm from "./components/ContactInquiryForm";
import SiteNavigation from "./components/SiteNavigation";
import ServicesCatalog from "./components/ServicesCatalog";

const faqs = [
  {
    question: "كيف أطلب خدمة قانونية؟",
    answer: "اختر الخدمة واطلع على تفاصيلها ثم أكمل نموذج الطلب واتبع خطوات التأكيد والدفع.",
  },
  {
    question: "كيف أختار الخدمة المناسبة؟",
    answer: "اطلع على وصف الخدمات ومخرجاتها أو تواصل مع فريقنا لتحديد الأنسب.",
  },
  {
    question: "ما الفرق بين الاستشارة والرأي المكتوب؟",
    answer: "الاستشارة جلسة مباشرة تقدم فيها التوجيهات شفهياً، والرأي المكتوب إجابة قانونية موثقة عن مسألة محددة.",
  },
  {
    question: "ما الفرق بين الرأي المكتوب ودراسة القضية؟",
    answer: "يركز الرأي على سؤال محدد، بينما تشمل دراسة القضية تحليلاً أوسع للوقائع والمستندات وإعداد تقرير.",
  },
  {
    question: "هل يمكن طلب الخدمة من خارج جدة؟",
    answer: "نعم، تتوفر الاستشارات الهاتفية والمرئية وخدمات الدراسة والصياغة والمراجعة عن بُعد.",
  },
  {
    question: "كيف تحدد التكلفة؟",
    answer: "بحسب نوع الخدمة ونطاقها وحجم المستندات. يظهر السعر النهائي قبل الدفع.",
  },
  {
    question: "متى يبدأ التنفيذ؟",
    answer: "بعد قبول الطلب وإتمام الدفع واستلام المتطلبات.",
  },
  {
    question: "كيف أعرف مدة التنفيذ؟",
    answer: "تظهر المدة أو الموعد ضمن تفاصيل الطلب المعتمد.",
  },
  {
    question: "كيف أستلم المستندات؟",
    answer: "إلكترونياً عبر وسيلة التسليم المحددة وبالصيغة المتفق عليها.",
  },
  {
    question: "هل تشمل الخدمات الترافع؟",
    answer: "تقدم أعمال الترافع والتمثيل وحضور الجلسات بموجب اتفاق مستقل.",
  },
  {
    question: "هل يمكن طلب تعديل؟",
    answer: "تعالج الملاحظات المرتبطة بالنطاق المعتمد وفق شروط الخدمة، وتسعر الإضافات بشكل مستقل.",
  },
  {
    question: "كيف ألغي الطلب أو أغير الموعد؟",
    answer: "عبر قنوات التواصل الرسمية وفق سياسة الإلغاء والاسترداد.",
  },
  {
    question: "كيف تحمى معلوماتي؟",
    answer: "وفق متطلبات السرية المهنية ونظام حماية البيانات الشخصية.",
  },
  {
    question: "كيف أتابع طلبي؟",
    answer: "تواصل معنا عبر الهاتف أو واتساب أو البريد الإلكتروني مع ذكر رقم الطلب.",
  },
];

const whyChooseUs = [
  {
    title: "خبرة قانونية متخصصة",
    description:
      "نعتمد على المعرفة بالأنظمة السعودية ودراسة تفاصيل كل طلب لتقديم الحلول المناسبة لاحتياجات عملائنا.",
    icon: "expertise",
  },
  {
    title: "وضوح نطاق العمل والتكلفة",
    description:
      "نوضح تفاصيل الخدمة ومخرجاتها وتكلفتها والمدة المتوقعة لتنفيذها قبل تأكيد الطلب.",
    icon: "clarity",
  },
  {
    title: "سهولة الطلب وكفاءة التنفيذ",
    description:
      "نتيح طلب الخدمات وحجز الاستشارات وإرفاق المستندات والدفع إلكترونياً ضمن إجراءات منظمة.",
    icon: "ease",
  },
  {
    title: "سرية المعلومات والخصوصية",
    description:
      "نتعامل مع بيانات العملاء ومستنداتهم وفق متطلبات السرية المهنية وحماية البيانات الشخصية.",
    icon: "privacy",
  },
] as const;

const serviceJourney = [
  {
    number: "01",
    title: "اختر الخدمة المناسبة",
    description: "تصفح الخدمات واطلع على تفاصيلها وتكلفتها.",
  },
  {
    number: "02",
    title: "أرسل تفاصيل طلبك",
    description:
      "أدخل بيانات التواصل ووضح موضوع الطلب وأرفق المستندات اللازمة.",
  },
  {
    number: "03",
    title: "أكد الطلب وأتم الدفع",
    description:
      "راجع تفاصيل الخدمة والتكلفة النهائية بعد قبول الطلب وأكمل الدفع عبر الوسائل المتاحة.",
  },
  {
    number: "04",
    title: "احصل على خدمتك القانونية",
    description:
      "استلم المخرج القانوني عبر وسيلة التسليم المحددة أو احضر الاستشارة في الموعد المؤكد.",
  },
] as const;

function AudienceIcon({ company = false }: { company?: boolean }) {
  const props = { fill: "none", stroke: "currentColor", strokeLinecap: "round" as const, strokeLinejoin: "round" as const, strokeWidth: 1.5 };
  return company ? (
    <svg viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" className="text-[var(--bronze)]"><path {...props} d="M8 41V11l16-6 16 6v30M4 41h40M16 15h4m8 0h4m-16 8h4m8 0h4m-16 8h4m8 0h4M21 41V32h6v9" /></svg>
  ) : (
    <svg viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" className="text-[var(--bronze)]"><circle {...props} cx="24" cy="15" r="7" /><path {...props} d="M10 41v-5a14 14 0 0 1 28 0v5M18 29l6 6 6-6" /></svg>
  );
}

function PurposeIcon({ mission = false }: { mission?: boolean }) {
  const props = { fill: "none", stroke: "currentColor", strokeLinecap: "round" as const, strokeLinejoin: "round" as const, strokeWidth: 1.5 };
  return mission ? (
    <svg viewBox="0 0 48 48" width="38" height="38" aria-hidden="true"><circle {...props} cx="24" cy="24" r="17" /><path {...props} d="M24 7v5m17 12h-5M24 41v-5M7 24h5m12-8v9l7 4" /></svg>
  ) : (
    <svg viewBox="0 0 48 48" width="38" height="38" aria-hidden="true"><path {...props} d="M5 24s7-12 19-12 19 12 19 12-7 12-19 12S5 24 5 24Z" /><circle {...props} cx="24" cy="24" r="6" /><path {...props} d="M24 5v3m19 16h-3M24 40v3M8 24H5" /></svg>
  );
}

function WhyUsIcon({ name }: { name: (typeof whyChooseUs)[number]["icon"] }) {
  const commonProps = {
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.5,
  };

  if (name === "expertise") {
    return (
      <svg viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" className="block text-[var(--bronze)]">
        <path {...commonProps} d="M24 6 39 12v10c0 9.5-6.4 17.6-15 20-8.6-2.4-15-10.5-15-20V12L24 6Z" />
        <path {...commonProps} d="m17.5 24 4.2 4.2 8.8-9" />
      </svg>
    );
  }

  if (name === "clarity") {
    return (
      <svg viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" className="block text-[var(--bronze)]">
        <path {...commonProps} d="M8 14h32M8 24h22M8 34h16" />
        <circle {...commonProps} cx="34" cy="24" r="6" />
        <path {...commonProps} d="m38.5 28.5 4 4" />
      </svg>
    );
  }

  if (name === "ease") {
    return (
      <svg viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" className="block text-[var(--bronze)]">
        <rect {...commonProps} x="9" y="7" width="30" height="34" rx="2" />
        <path {...commonProps} d="M17 16h14M17 24h14M17 32h7M33 32h.01" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" className="block text-[var(--bronze)]">
      <path {...commonProps} d="M24 6 39 12v10c0 9.5-6.4 17.6-15 20-8.6-2.4-15-10.5-15-20V12L24 6Z" />
      <path {...commonProps} d="M20 23v-3a4 4 0 1 1 8 0v3M18 23h12v9H18z" />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-clip bg-[var(--ink)] text-[var(--ivory)]">
      <SiteNavigation />
      <HeroExperience />

      <section
        id="services"
        aria-labelledby="services-title"
        className="relative isolate scroll-mt-24 bg-[var(--paper)] px-5 py-24 text-[var(--ink)] sm:px-8 lg:px-14 lg:py-32"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 opacity-45 [background-image:radial-gradient(circle_at_1px_1px,rgba(8,12,20,.12)_1px,transparent_0)] [background-size:28px_28px]"
        />

        <div className="mx-auto max-w-[1400px]">
          <div className="grid gap-10 border-b border-[var(--ink)]/15 pb-12 lg:grid-cols-[1fr_1.45fr] lg:items-end" data-aos="fade-up">
            <div>
              <p className="mb-4 flex items-center gap-3 text-xs font-bold tracking-[0.22em] text-[var(--bronze)]">
                <span className="h-px w-9 bg-current" />
                خدماتنا القانونية
              </p>
              <h2
                id="services-title"
                className="font-display text-[clamp(2.8rem,6vw,6.6rem)] leading-[1.1] tracking-[-0.045em]"
              >
                <span className="block">خدمات قانونية</span>
                <span className="mt-[0.5em] block text-[var(--bronze)]">تبدأ بفهمك.</span>
              </h2>
            </div>
            <p className="max-w-xl text-base leading-8 text-[var(--ink)]/65 lg:justify-self-end lg:text-lg">
              اختر الخدمة المناسبة، وعرّفنا بموضوعك، ثم نبدأ العمل بعد تأكيد
              الطلب واستلام المتطلبات اللازمة.
            </p>
          </div>

          <ServicesCatalog />
        </div>
      </section>

      <section id="about" aria-labelledby="about-title" className="scroll-mt-24 bg-[#fbf8f2] px-5 py-24 text-[var(--ink)] sm:px-8 lg:px-14 lg:py-32">
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-12 flex items-center justify-end gap-4" data-aos="fade-up">
            <p className="text-sm font-semibold tracking-[0.18em] text-[var(--ink)]">من نحن</p>
            <span aria-hidden="true" className="h-px w-12 bg-[var(--bronze)]" />
          </div>

          <div className="grid items-center gap-14 lg:grid-cols-[1fr_.95fr] lg:gap-20">
            <div className="max-w-3xl" data-aos="fade-up" data-aos-delay="100">
              <h2 id="about-title" className="text-[clamp(2.8rem,5vw,5.6rem)] font-semibold leading-[1.2] tracking-[-0.035em]">
                نبني قراراتك بثقة،
                <span className="mt-2 block text-[var(--bronze)]">ونصون حقوقك غدًا.</span>
              </h2>
              <p className="mt-8 border-r-2 border-[var(--bronze)] pr-5 text-lg leading-9 text-[var(--ink)]/75">
                شركة إحكام القانون للمحاماة والاستشارات القانونية شركة سعودية متخصصة في خدمة الأفراد وقطاع الأعمال وفق الأنظمة المعمول بها في المملكة.
              </p>
              <p className="mt-5 text-base leading-8 text-[var(--ink)]/65">
                ندرس تفاصيل كل موضوع ونفهم احتياج العميل قبل تقديم الاستشارة أو إعداد العقود والمذكرات والمستندات المناسبة.
              </p>
              <div className="mt-8 border-r-2 border-[var(--bronze)] bg-white/75 px-6 py-5 text-base font-medium leading-8 text-[var(--ink)]">
                جودة العمل القانوني تبدأ بفهم دقيق، وتواصل واضح، ومخرجات عملية.
              </div>
              <a href="#services" className="mt-7 inline-flex items-center gap-3 border-b border-[var(--bronze)] pb-2 text-sm font-semibold text-[var(--ink)] transition-colors hover:text-[var(--bronze)]">
                استكشف خدماتنا <span aria-hidden="true">←</span>
              </a>
            </div>

            <div className="relative mx-auto w-full max-w-[600px] lg:mx-0" data-aos="fade-left" data-aos-delay="180">
              <span aria-hidden="true" className="absolute -left-3 -top-3 z-0 h-28 w-28 border-l border-t border-[var(--gold)] sm:-left-5 sm:-top-5 sm:h-40 sm:w-40" />
              <div className="relative z-10 aspect-[4/5] overflow-hidden bg-[#d9d1c5] shadow-[0_25px_70px_rgba(28,20,12,.13)]">
                <Image
                  src="/assets/about-ehkam-office.jpg"
                  alt="مدخل مكتب شركة إحكام القانون للمحاماة والاستشارات القانونية"
                  width={1200}
                  height={1600}
                  sizes="(max-width: 1024px) 100vw, 44vw"
                  className="h-full w-full object-cover object-center"
                />
                <div className="absolute inset-x-0 bottom-0 grid grid-cols-3 bg-gradient-to-t from-[#080c14]/95 via-[#080c14]/85 to-transparent px-4 pb-6 pt-16 text-center text-white sm:px-7 sm:pb-8">
                  {["المعرفة", "السرية", "الوضوح"].map((value, index) => (
                    <div key={value} className={`px-2 text-sm font-semibold sm:text-base ${index ? "border-r border-white/25" : ""}`}>{value}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-24">
            <div className="flex items-center gap-4">
              <span className="text-sm font-semibold tracking-[0.18em] text-[var(--bronze)]">رؤيتنا ورسالتنا</span>
              <span aria-hidden="true" className="h-px flex-1 bg-[var(--ink)]/15" />
              <span className="hidden text-xs tracking-[0.16em] text-[var(--ink)]/40 sm:inline">رؤيتنا في العمل القانوني</span>
            </div>
            <div className="mt-8 grid gap-0 border-y border-[var(--ink)]/15 md:grid-cols-2">
              <article className="relative py-8 md:pl-12 md:py-10" data-aos="fade-up">
                <div className="flex items-center justify-between gap-5">
                  <p className="text-sm font-semibold tracking-[0.18em] text-[var(--bronze)]">رؤيتنا</p>
                  <PurposeIcon />
                </div>
                <h3 className="mt-6 max-w-md text-[clamp(1.8rem,3vw,2.6rem)] font-light leading-tight">وجهة قانونية موثوقة</h3>
                <p className="mt-4 max-w-xl text-base leading-8 text-[var(--ink)]/65">
                  أن نكون وجهة قانونية موثوقة للأفراد وقطاع الأعمال في المملكة، بخدمات تجمع المعرفة المتخصصة وجودة المخرجات وكفاءة التنفيذ.
                </p>
              </article>
              <article className="relative border-t border-[var(--ink)]/15 py-8 md:border-r md:border-t-0 md:pr-12 md:py-10" data-aos="fade-up" data-aos-delay="120">
                <div className="flex items-center justify-between gap-5">
                  <p className="text-sm font-semibold tracking-[0.18em] text-[var(--bronze)]">رسالتنا</p>
                  <PurposeIcon mission />
                </div>
                <h3 className="mt-6 max-w-md text-[clamp(1.8rem,3vw,2.6rem)] font-light leading-tight">حلول عملية على أساس قانوني</h3>
                <p className="mt-4 max-w-xl text-base leading-8 text-[var(--ink)]/65">
                  تقديم خدمات دقيقة وعملية تساعد العملاء على فهم حقوقهم والتزاماتهم، وتنظيم علاقاتهم التعاقدية، واتخاذ قرارات واضحة.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section id="why-us" aria-labelledby="why-us-title" className="scroll-mt-24 bg-white px-5 py-24 text-[var(--ink)] sm:px-8 lg:px-14 lg:py-32">
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-12 flex flex-col gap-5 border-b border-[var(--ink)]/15 pb-10 sm:flex-row sm:items-end sm:justify-between" data-aos="fade-up">
            <div>
              <p className="mb-4 text-sm font-semibold tracking-[0.18em] text-[var(--bronze)]">لماذا تختارنا</p>
              <h2 id="why-us-title" className="text-[clamp(2.5rem,5vw,5.5rem)] font-light leading-tight">شراكة قانونية تقوم على الثقة.</h2>
            </div>
            <p className="max-w-lg leading-8 text-[var(--ink)]/65">خبرة قانونية واضحة وسهلة الوصول، تبدأ بفهم طلبك وتحافظ على خصوصية تفاصيله.</p>
          </div>
          <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 xl:grid-cols-4">
            {whyChooseUs.map((feature, index) => (
              <article key={feature.title} className="relative min-h-64 border-t border-[var(--ink)]/15 pt-6" data-aos="fade-up" data-aos-delay={index * 100}>
                <span aria-hidden="true" className="absolute -top-px right-0 h-[2px] w-12 bg-[var(--bronze)]" />
                <div className="grid size-14 place-items-center rounded-full bg-[var(--paper)] text-[var(--bronze)]">
                  <WhyUsIcon name={feature.icon} />
                </div>
                <h3 className="mt-6 text-2xl font-semibold leading-snug">{feature.title}</h3>
                <p className="mt-4 leading-8 text-[var(--ink)]/65">{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" aria-labelledby="how-it-works-title" className="scroll-mt-24 bg-[#f4eee5] px-5 py-24 text-[var(--ink)] sm:px-8 lg:px-14 lg:py-32">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid gap-8 border-b border-[var(--ink)]/15 pb-12 lg:grid-cols-[.9fr_1.1fr] lg:items-end" data-aos="fade-up">
            <div>
              <p className="mb-4 flex items-center gap-3 text-sm font-semibold tracking-[0.18em] text-[var(--bronze)]">
                <span className="h-px w-9 bg-current" />
                كيف نعمل
              </p>
              <h2 id="how-it-works-title" className="max-w-3xl text-[clamp(2.5rem,5vw,5.5rem)] font-light leading-[1.16] tracking-[-0.035em]">
                كيف تحصل على خدمتك القانونية؟
              </h2>
            </div>
            <p className="max-w-xl leading-8 text-[var(--ink)]/65 lg:justify-self-end lg:text-lg">
              خطوات منظمة وواضحة، من اختيار الخدمة حتى تسلّم المخرج القانوني أو انعقاد الاستشارة.
            </p>
          </div>

          <ol className="relative mt-14 grid gap-x-9 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {serviceJourney.map((step, index) => (
              <li key={step.number} className="relative min-h-64 pt-2" data-aos="fade-up" data-aos-delay={index * 90}>
                <div className="relative mb-7 flex h-11 items-center gap-3">
                  <span className="grid size-11 place-items-center rounded-full border border-[var(--bronze)]/50 bg-[#f4eee5] font-display text-xs font-semibold tracking-[0.08em] text-[var(--bronze)]">{step.number}</span>
                  {index < serviceJourney.length - 1 && <span aria-hidden="true" className="hidden h-px flex-1 bg-[var(--bronze)]/30 lg:block" />}
                </div>
                <h3 className="mt-9 max-w-[15rem] text-2xl font-semibold leading-snug">{step.title}</h3>
                <p className="mt-4 max-w-xs leading-8 text-[var(--ink)]/65">{step.description}</p>
                {index < serviceJourney.length - 1 && (
                  <span aria-hidden="true" className="absolute left-0 top-[-2px] hidden h-[3px] w-10 bg-[var(--bronze)] lg:block" />
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="audiences-title" className="bg-[#fbf8f2] px-5 py-24 text-[var(--ink)] sm:px-8 lg:px-14 lg:py-32">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid gap-8 border-b border-[var(--ink)]/15 pb-12 lg:grid-cols-[.9fr_1.1fr] lg:items-end" data-aos="fade-up">
            <div>
              <p className="mb-4 flex items-center gap-3 text-sm font-semibold tracking-[0.18em] text-[var(--bronze)]">
                <span className="h-px w-9 bg-current" />
                نطاق خدماتنا
              </p>
              <h2 id="audiences-title" className="max-w-4xl text-[clamp(2.5rem,5vw,5.5rem)] font-light leading-[1.16] tracking-[-0.035em]">
                خدمات قانونية للأفراد وقطاع الأعمال
              </h2>
            </div>
            <p className="max-w-xl leading-8 text-[var(--ink)]/65 lg:justify-self-end lg:text-lg">
              حلول قانونية عملية تناسب احتياجاتك الشخصية أو متطلبات منشأتك، وفق نطاق واضح ومخرجات محددة.
            </p>
          </div>

          <div className="mt-14 grid gap-12 lg:grid-cols-2 lg:gap-20">
            <article className="relative border-t border-[var(--ink)]/15 pt-7" data-aos="fade-up">
              <AudienceIcon />
              <p className="text-sm font-semibold tracking-[0.18em] text-[var(--bronze)]">للأفراد</p>
              <h3 className="mt-5 text-[clamp(2rem,3vw,3rem)] font-light leading-tight">حلول قانونية لحياتك</h3>
              <p className="mt-5 max-w-xl text-lg leading-9 text-[var(--ink)]/65">
                نساعدك على فهم حقوقك والتزاماتك ودراسة المسائل القانونية المرتبطة بشؤونك الشخصية والتعاقدية وإعداد المستندات اللازمة لاتخاذ قرارات مدروسة.
              </p>
            </article>
            <article className="relative border-t border-[var(--ink)]/15 pt-7 lg:border-r lg:pr-12" data-aos="fade-up" data-aos-delay="120">
              <AudienceIcon company />
              <p className="text-sm font-semibold tracking-[0.18em] text-[var(--bronze)]">للشركات والمنشآت</p>
              <h3 className="mt-5 text-[clamp(2rem,3vw,3rem)] font-light leading-tight">دعم قانوني لأعمالك</h3>
              <p className="mt-5 max-w-xl text-lg leading-9 text-[var(--ink)]/65">
                ندعم أعمالك من خلال الاستشارات وصياغة العقود والاتفاقيات ومراجعة المستندات، بما يساعد على تنظيم العلاقات التعاقدية وإدارة المخاطر القانونية.
              </p>
            </article>
          </div>

          <div className="mt-20 grid gap-8 border-t border-[var(--bronze)]/35 pt-9 lg:grid-cols-[1.25fr_.75fr] lg:items-end" data-aos="fade-up">
            <div>
              <p className="text-sm font-semibold tracking-[0.18em] text-[var(--bronze)]">لنبدأ من هنا</p>
              <h3 className="mt-5 max-w-3xl text-[clamp(2.25rem,4.5vw,4.7rem)] font-light leading-[1.16] tracking-[-0.035em]">
                اتخذ قرارك على أساس قانوني واضح
              </h3>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--ink)]/65">
                تحدث مع فريقنا حول احتياجاتك القانونية واختر الخدمة المناسبة لطبيعة موضوعك.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-start">
              <a href="/request" className="inline-flex justify-center border-b border-[var(--bronze)] px-1 py-3 text-sm font-semibold transition-colors hover:text-[var(--bronze)]">
                احجز استشارتك
              </a>
              <a href="#contact" className="inline-flex justify-center border-b border-[var(--ink)]/30 px-1 py-3 text-sm font-semibold transition-colors hover:border-[var(--bronze)] hover:text-[var(--bronze)]">
                تواصل معنا
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" aria-labelledby="faq-title" className="scroll-mt-24 bg-white px-5 py-24 text-[var(--ink)] sm:px-8 lg:px-14 lg:py-32">
        <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[.8fr_1.2fr]">
            <div data-aos="fade-up">
            <p className="mb-4 text-sm font-semibold tracking-[0.18em] text-[var(--bronze)]">الأسئلة الشائعة</p>
            <h2 id="faq-title" className="text-[clamp(2.5rem,5vw,5.5rem)] font-light leading-[1.08]">كل ما تحتاج معرفته قبل الطلب.</h2>
          </div>
          <div className="grid gap-x-12 lg:grid-cols-2">
            {[faqs.slice(0, 7), faqs.slice(7)].map((column, columnIndex) => (
              <div key={columnIndex} className="divide-y divide-[var(--ink)]/15 border-y border-[var(--ink)]/15" data-aos="fade-up" data-aos-delay={columnIndex * 120}>
            {column.map((faq) => (
              <details key={faq.question} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-8 text-lg font-semibold marker:hidden">
                  {faq.question}
                  <span aria-hidden="true" className="text-2xl font-light text-[var(--bronze)] transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="max-w-2xl pt-5 leading-8 text-[var(--ink)]/65">{faq.answer}</p>
              </details>
            ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" aria-labelledby="contact-title" className="scroll-mt-24 bg-[#f4eee5] px-5 py-24 text-[var(--ink)] sm:px-8 lg:px-14 lg:py-32">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid gap-8 border-b border-[var(--ink)]/20 pb-12 lg:grid-cols-[.9fr_1.1fr] lg:items-end" data-aos="fade-up">
            <div>
              <p className="mb-4 flex items-center gap-3 text-sm font-semibold tracking-[0.18em] text-[var(--bronze)]">
                <span className="h-px w-9 bg-current" />
                تواصل معنا
              </p>
              <h2 id="contact-title" className="max-w-4xl text-[clamp(2.6rem,5.2vw,5.8rem)] font-light leading-[1.14] tracking-[-0.035em]">
                كيف يمكننا مساعدتك؟
              </h2>
            </div>
            <p className="max-w-2xl text-lg leading-9 text-[var(--ink)]/70 lg:justify-self-end">
              تواصل مع فريق شركة إحكام القانون للمحاماة للاستفسار عن الخدمات أو متابعة طلب قائم أو ترتيب موعد استشارة قانونية.
            </p>
          </div>

          <div className="mt-14 grid gap-14 lg:grid-cols-[.85fr_1.15fr]">
            <div data-aos="fade-up">
              <p className="text-sm font-semibold tracking-[0.18em] text-[var(--ink)]/60">بيانات التواصل</p>
              <h3 className="mt-5 text-3xl font-light leading-snug">شركة إحكام القانون للمحاماة والاستشارات القانونية</h3>

              <dl className="mt-10 divide-y divide-[var(--ink)]/15 border-y border-[var(--ink)]/15">
                <div className="grid gap-2 py-5 sm:grid-cols-[10rem_1fr]">
                  <dt className="text-sm font-semibold text-[var(--ink)]/60">العنوان</dt>
                  <dd>المملكة العربية السعودية، جدة، حي أبرق الرغامة</dd>
                </div>
                <div className="grid gap-2 py-5 sm:grid-cols-[10rem_1fr]">
                  <dt className="text-sm font-semibold text-[var(--ink)]/60">الهاتف وواتساب</dt>
                  <dd><a href="tel:+966558007772" dir="ltr" className="font-semibold underline decoration-[var(--bronze)] underline-offset-4">+966 55 800 7772</a></dd>
                </div>
                <div className="grid gap-2 py-5 sm:grid-cols-[10rem_1fr]">
                  <dt className="text-sm font-semibold text-[var(--ink)]/60">البريد الإلكتروني</dt>
                  <dd><a href="mailto:info@ihkam.com.sa" dir="ltr" className="font-semibold underline decoration-[var(--bronze)] underline-offset-4">info@ihkam.com.sa</a></dd>
                </div>
                <div className="grid gap-2 py-5 sm:grid-cols-[10rem_1fr]">
                  <dt className="text-sm font-semibold text-[var(--ink)]/60">الرقم الموحد</dt>
                  <dd dir="ltr" className="font-semibold">7055406628</dd>
                </div>
                <div className="grid gap-2 py-5 sm:grid-cols-[10rem_1fr]">
                  <dt className="text-sm font-semibold text-[var(--ink)]/60">ترخيص المحاماة</dt>
                  <dd>سيتم إضافته بعد اعتماد بيانات الجهة المرخّصة.</dd>
                </div>
                <div className="grid gap-2 py-5 sm:grid-cols-[10rem_1fr]">
                  <dt className="text-sm font-semibold text-[var(--ink)]/60">ساعات العمل</dt>
                  <dd>سيتم تحديثها عند اعتماد أيام وساعات العمل الرسمية.</dd>
                </div>
              </dl>

              <div className="mt-8 flex flex-wrap gap-3">
                <a href="tel:+966558007772" className="inline-flex bg-[var(--ink)] px-6 py-3 text-sm font-semibold text-[var(--ivory)] transition-colors hover:bg-[#2a2119]">اتصل بنا</a>
                <a href="https://wa.me/966558007772" target="_blank" rel="noreferrer" className="inline-flex border border-[var(--ink)]/70 px-6 py-3 text-sm font-semibold transition-colors hover:bg-[var(--ink)] hover:text-[var(--ivory)]">تواصل عبر واتساب</a>
                <a href="https://www.google.com/maps/search/?api=1&query=Abruq%20Ar%20Rughamah%2C%20Jeddah" target="_blank" rel="noreferrer" className="inline-flex border border-[var(--ink)]/70 px-6 py-3 text-sm font-semibold transition-colors hover:bg-[var(--ink)] hover:text-[var(--ivory)]">احصل على الاتجاهات</a>
              </div>
            </div>

            <div data-aos="fade-up" data-aos-delay="120">
              <p className="text-sm font-semibold tracking-[0.18em] text-[var(--ink)]/60">أرسل استفسارك</p>
              <h3 className="mt-5 text-3xl font-light leading-snug">سنساعدك في الوصول إلى الخدمة المناسبة.</h3>
              <p className="mt-4 max-w-2xl leading-8 text-[var(--ink)]/70">أكمل النموذج التالي وسيتواصل معك الفريق المختص خلال ساعات العمل.</p>
              <div className="mt-8"><ContactInquiryForm /></div>
            </div>
          </div>

          <div className="mt-16 grid gap-8 lg:grid-cols-[1.35fr_.65fr]" data-aos="fade-up">
              <div className="overflow-hidden border-y border-[var(--ink)]/20 bg-[var(--paper)]">
              <iframe
                title="موقع شركة إحكام القانون في جدة"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31398.558626789538!2d39.26641343853329!3d21.50204508714925!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x15c3cd6570e74809%3A0x5b571f7903ac61f8!2sAbruq%20Ar%20Rughamah%2C%20Jeddah!5e1!3m2!1sen!2ssa!4v1795454914120!5m2!1sen!2ssa"
                className="h-[28rem] w-full border-0"
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
            <aside className="border-t border-[var(--ink)]/20 pt-7 sm:pt-10">
              <p className="text-sm font-semibold tracking-[0.18em] text-[var(--ink)]/60">الشكاوى والمقترحات</p>
              <p className="mt-6 text-xl leading-9">يمكنك إرسال شكوى أو مقترح عبر قنوات التواصل الرسمية مع توضيح الموضوع ورقم الطلب إن وجد، ليتم تسجيله ومراجعته والتواصل معك بشأنه.</p>
              <a href="mailto:info@ihkam.com.sa?subject=%D8%B4%D9%83%D9%88%D9%89%20%D8%A3%D9%88%20%D9%85%D9%82%D8%AA%D8%B1%D8%AD" className="mt-8 inline-flex border border-[var(--ink)]/70 px-6 py-3 text-sm font-semibold transition-colors hover:bg-[var(--ink)] hover:text-[var(--ivory)]">أرسل شكوى أو مقترحاً</a>
            </aside>
          </div>
        </div>
      </section>

    </main>
  );
}
