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
    icon: "choose",
    title: "اختر الخدمة المناسبة",
    description: "تصفح الخدمات واطلع على تفاصيلها وتكلفتها.",
  },
  {
    number: "02",
    icon: "send",
    title: "أرسل تفاصيل طلبك",
    description:
      "أدخل بيانات التواصل ووضح موضوع الطلب وأرفق المستندات اللازمة.",
  },
  {
    number: "03",
    icon: "confirm",
    title: "أكد الطلب وأتم الدفع",
    description:
      "راجع تفاصيل الخدمة والتكلفة النهائية بعد قبول الطلب وأكمل الدفع عبر الوسائل المتاحة.",
  },
  {
    number: "04",
    icon: "deliver",
    title: "احصل على خدمتك القانونية",
    description:
      "استلم المخرج القانوني عبر وسيلة التسليم المحددة أو احضر الاستشارة في الموعد المؤكد.",
  },
] as const;

function JourneyIcon({ name }: { name: (typeof serviceJourney)[number]["icon"] }) {
  const props = { fill: "none", stroke: "currentColor", strokeLinecap: "round" as const, strokeLinejoin: "round" as const, strokeWidth: 1.5 };
  const paths = {
    choose: <><circle {...props} cx="21" cy="21" r="12" /><path {...props} d="m17 21 3 3 6-7M21 3v4M21 35v4M3 21h4M35 21h4" /></>,
    send: <><path {...props} d="M5 8.5 21 4l-4.5 32L12 22 5 8.5Z" /><path {...props} d="m12 22 10-9" /></>,
    confirm: <><rect {...props} x="8" y="5" width="26" height="34" rx="2" /><path {...props} d="M15 14h12M15 21h12m-12 7 4 4 8-9" /></>,
    deliver: <><path {...props} d="M7 12h23l5 6v15H7zM12 12V6h13v6M7 20h28M14 26h14" /><path {...props} d="m17 31 3 3 6-7" /></>,
  };
  return <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true" className="text-[var(--bronze)]">{paths[name]}</svg>;
}

function AudienceIcon({ company = false }: { company?: boolean }) {
  const props = { fill: "none", stroke: "currentColor", strokeLinecap: "round" as const, strokeLinejoin: "round" as const, strokeWidth: 1.5 };
  return company ? (
    <svg viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" className="text-[var(--bronze)]"><path {...props} d="M8 41V11l16-6 16 6v30M4 41h40M16 15h4m8 0h4m-16 8h4m8 0h4m-16 8h4m8 0h4M21 41V32h6v9" /></svg>
  ) : (
    <svg viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" className="text-[var(--bronze)]"><circle {...props} cx="24" cy="15" r="7" /><path {...props} d="M10 41v-5a14 14 0 0 1 28 0v5M18 29l6 6 6-6" /></svg>
  );
}

function FirmIllustration() {
  return (
    <svg viewBox="0 0 360 300" role="img" aria-label="رسم خطي لميزان العدالة" className="h-auto w-full max-w-[360px] text-[var(--bronze)]">
      <circle cx="180" cy="150" r="118" fill="none" stroke="currentColor" strokeOpacity=".15" />
      <circle cx="180" cy="150" r="94" fill="none" stroke="currentColor" strokeOpacity=".24" />
      <path d="M180 61v155m-44 0h88m-71-132h54m-27-24v24m-55 30 55-30 55 30M106 120l-25 47h50l-25-47Zm148 0-25 47h50l-25-47Zm-148 47c4 15 46 15 50 0m48 0c4 15 46 15 50 0m-99 49h50" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" />
      <path d="M180 47v14" stroke="currentColor" strokeLinecap="round" strokeWidth="4" />
      <circle cx="180" cy="45" r="7" fill="currentColor" />
      <path d="M79 247h202" stroke="currentColor" strokeOpacity=".25" />
      <circle cx="98" cy="247" r="3" fill="currentColor" /><circle cx="262" cy="247" r="3" fill="currentColor" />
    </svg>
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
          <div className="grid gap-10 border-b border-[var(--ink)]/15 pb-12 lg:grid-cols-[1fr_1.45fr] lg:items-end">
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
          <div className="grid gap-10 border-b border-[var(--ink)]/15 pb-14 lg:grid-cols-[.75fr_1.25fr] lg:items-end">
            <p className="text-sm font-semibold tracking-[0.18em] text-[var(--bronze)]">من نحن</p>
            <div>
              <h2 id="about-title" className="max-w-5xl text-[clamp(3rem,6vw,6.5rem)] font-light leading-[1.24] tracking-[-0.035em]">
                معرفة قانونية
                <span className="mt-[0.2em] block leading-[1.18] text-[var(--bronze)]">تُترجم إلى حلول عملية.</span>
              </h2>
            </div>
          </div>

          <div className="mt-14 grid gap-10 lg:grid-cols-[1.1fr_.9fr] lg:gap-20">
            <div className="max-w-3xl">
              <p className="border-r-2 border-[var(--bronze)] pr-5 text-[clamp(1.35rem,2.1vw,1.85rem)] font-light leading-[1.9] text-[var(--ink)]">
                شركة سعودية متخصصة في المحاماة والاستشارات القانونية للأفراد والشركات والمنشآت، وفق الأنظمة المعمول بها في المملكة.
              </p>
              <p className="mt-7 text-lg leading-9 text-[var(--ink)]/65">
                نبدأ بفهم احتياج العميل وتفاصيل موضوعه، ثم نقدم الاستشارة أو نعد العقود والمذكرات والمستندات بما يلائم طبيعة الطلب وأهدافه.
              </p>
              <p className="mt-5 text-lg leading-9 text-[var(--ink)]/65">
                من مقرنا في جدة، حي أبرق الرغامة، نقدم خدماتنا حضورياً وعن بُعد ضمن آلية عمل منظمة وسهلة الوصول.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-[var(--ink)]/12 pt-5 text-sm font-medium text-[var(--ink)]/65">
                <span>المحاماة</span><span aria-hidden="true" className="size-1 rounded-full bg-[var(--bronze)]" />
                <span>الاستشارات</span><span aria-hidden="true" className="size-1 rounded-full bg-[var(--bronze)]" />
                <span>الخدمات القانونية الرقمية</span>
              </div>
            </div>

            <div className="relative flex flex-col items-center justify-center border-r border-[var(--bronze)]/25 pr-6 text-center sm:pr-8 lg:items-end lg:text-right">
              <FirmIllustration />
              <div className="mt-4 flex items-center gap-3 text-sm text-[var(--ink)]/60">
                <span className="h-px w-7 bg-[var(--bronze)]" />
                جدة، حي أبرق الرغامة
              </div>
              <a href="#services" className="mt-6 inline-flex items-center gap-3 border-b border-[var(--bronze)] pb-2 text-sm font-semibold text-[var(--ink)] transition-colors hover:text-[var(--bronze)]">
                استكشف خدماتنا <span aria-hidden="true">←</span>
              </a>
            </div>
          </div>

          <div className="mt-24">
            <div className="flex items-center gap-4">
              <span className="text-sm font-semibold tracking-[0.18em] text-[var(--bronze)]">رؤيتنا ورسالتنا</span>
              <span aria-hidden="true" className="h-px flex-1 bg-[var(--ink)]/15" />
              <span className="hidden text-xs tracking-[0.16em] text-[var(--ink)]/40 sm:inline">رؤيتنا في العمل القانوني</span>
            </div>
            <div className="mt-8 grid gap-0 border-y border-[var(--ink)]/15 md:grid-cols-2">
              <article className="relative py-8 md:pl-12 md:py-10">
                <div className="flex items-center justify-between gap-5">
                  <p className="text-sm font-semibold tracking-[0.18em] text-[var(--bronze)]">رؤيتنا</p>
                  <PurposeIcon />
                </div>
                <h3 className="mt-6 max-w-md text-[clamp(1.8rem,3vw,2.6rem)] font-light leading-tight">وجهة قانونية موثوقة</h3>
                <p className="mt-4 max-w-xl text-base leading-8 text-[var(--ink)]/65">
                  أن نكون وجهة قانونية موثوقة للأفراد وقطاع الأعمال في المملكة، بخدمات تجمع المعرفة المتخصصة وجودة المخرجات وكفاءة التنفيذ.
                </p>
              </article>
              <article className="relative border-t border-[var(--ink)]/15 py-8 md:border-r md:border-t-0 md:pr-12 md:py-10">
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
          <div className="mb-12 flex flex-col gap-5 border-b border-[var(--ink)]/15 pb-10 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-4 text-sm font-semibold tracking-[0.18em] text-[var(--bronze)]">لماذا تختارنا</p>
              <h2 id="why-us-title" className="text-[clamp(2.5rem,5vw,5.5rem)] font-light leading-tight">شراكة قانونية تقوم على الثقة.</h2>
            </div>
            <p className="max-w-lg leading-8 text-[var(--ink)]/65">خبرة قانونية واضحة وسهلة الوصول، تبدأ بفهم طلبك وتحافظ على خصوصية تفاصيله.</p>
          </div>
          <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 xl:grid-cols-4">
            {whyChooseUs.map((feature) => (
              <article key={feature.title} className="relative min-h-64 border-t border-[var(--ink)]/15 pt-6">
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
          <div className="grid gap-8 border-b border-[var(--ink)]/15 pb-12 lg:grid-cols-[.9fr_1.1fr] lg:items-end">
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
              <li key={step.number} className="relative min-h-64 pt-2">
                <div className="relative mb-7 flex h-11 items-center gap-3">
                  <span className="grid size-11 place-items-center rounded-full border border-[var(--bronze)]/50 bg-[#f4eee5] font-display text-xs font-semibold tracking-[0.08em] text-[var(--bronze)]">{step.number}</span>
                  {index < serviceJourney.length - 1 && <span aria-hidden="true" className="h-px flex-1 bg-[var(--bronze)]/30 lg:block" />}
                </div>
                <div className="absolute right-0 top-[4.4rem] text-[var(--bronze)]"><JourneyIcon name={step.icon} /></div>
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
          <div className="grid gap-8 border-b border-[var(--ink)]/15 pb-12 lg:grid-cols-[.9fr_1.1fr] lg:items-end">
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
            <article className="relative border-t border-[var(--ink)]/15 pt-7">
              <AudienceIcon />
              <p className="text-sm font-semibold tracking-[0.18em] text-[var(--bronze)]">للأفراد</p>
              <h3 className="mt-5 text-[clamp(2rem,3vw,3rem)] font-light leading-tight">حلول قانونية لحياتك</h3>
              <p className="mt-5 max-w-xl text-lg leading-9 text-[var(--ink)]/65">
                نساعدك على فهم حقوقك والتزاماتك ودراسة المسائل القانونية المرتبطة بشؤونك الشخصية والتعاقدية وإعداد المستندات اللازمة لاتخاذ قرارات مدروسة.
              </p>
            </article>
            <article className="relative border-t border-[var(--ink)]/15 pt-7 lg:border-r lg:pr-12">
              <AudienceIcon company />
              <p className="text-sm font-semibold tracking-[0.18em] text-[var(--bronze)]">للشركات والمنشآت</p>
              <h3 className="mt-5 text-[clamp(2rem,3vw,3rem)] font-light leading-tight">دعم قانوني لأعمالك</h3>
              <p className="mt-5 max-w-xl text-lg leading-9 text-[var(--ink)]/65">
                ندعم أعمالك من خلال الاستشارات وصياغة العقود والاتفاقيات ومراجعة المستندات، بما يساعد على تنظيم العلاقات التعاقدية وإدارة المخاطر القانونية.
              </p>
            </article>
          </div>

          <div className="mt-20 grid gap-8 border-t border-[var(--bronze)]/35 pt-9 lg:grid-cols-[1.25fr_.75fr] lg:items-end">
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
          <div>
            <p className="mb-4 text-sm font-semibold tracking-[0.18em] text-[var(--bronze)]">الأسئلة الشائعة</p>
            <h2 id="faq-title" className="text-[clamp(2.5rem,5vw,5.5rem)] font-light leading-[1.08]">كل ما تحتاج معرفته قبل الطلب.</h2>
          </div>
          <div className="grid gap-x-12 lg:grid-cols-2">
            {[faqs.slice(0, 7), faqs.slice(7)].map((column, columnIndex) => (
              <div key={columnIndex} className="divide-y divide-[var(--ink)]/15 border-y border-[var(--ink)]/15">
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
          <div className="grid gap-8 border-b border-[var(--ink)]/20 pb-12 lg:grid-cols-[.9fr_1.1fr] lg:items-end">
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
            <div>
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

            <div>
              <p className="text-sm font-semibold tracking-[0.18em] text-[var(--ink)]/60">أرسل استفسارك</p>
              <h3 className="mt-5 text-3xl font-light leading-snug">سنساعدك في الوصول إلى الخدمة المناسبة.</h3>
              <p className="mt-4 max-w-2xl leading-8 text-[var(--ink)]/70">أكمل النموذج التالي وسيتواصل معك الفريق المختص خلال ساعات العمل.</p>
              <div className="mt-8"><ContactInquiryForm /></div>
            </div>
          </div>

          <div className="mt-16 grid gap-8 lg:grid-cols-[1.35fr_.65fr]">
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
