import HeroExperience from "./components/HeroExperience";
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
      <svg viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" className="block text-[var(--sand)]">
        <path {...commonProps} d="M24 6 39 12v10c0 9.5-6.4 17.6-15 20-8.6-2.4-15-10.5-15-20V12L24 6Z" />
        <path {...commonProps} d="m17.5 24 4.2 4.2 8.8-9" />
      </svg>
    );
  }

  if (name === "clarity") {
    return (
      <svg viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" className="block text-[var(--sand)]">
        <path {...commonProps} d="M8 14h32M8 24h22M8 34h16" />
        <circle {...commonProps} cx="34" cy="24" r="6" />
        <path {...commonProps} d="m38.5 28.5 4 4" />
      </svg>
    );
  }

  if (name === "ease") {
    return (
      <svg viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" className="block text-[var(--sand)]">
        <rect {...commonProps} x="9" y="7" width="30" height="34" rx="2" />
        <path {...commonProps} d="M17 16h14M17 24h14M17 32h7M33 32h.01" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" className="block text-[var(--sand)]">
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

      <section id="about" aria-labelledby="about-title" className="scroll-mt-24 bg-[var(--ink)] px-5 py-24 sm:px-8 lg:px-14 lg:py-32">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid gap-10 border-b border-white/15 pb-14 lg:grid-cols-[.75fr_1.25fr] lg:items-end">
            <p className="text-sm font-semibold tracking-[0.18em] text-[var(--sand)]">من نحن</p>
            <div>
              <h2 id="about-title" className="max-w-5xl text-[clamp(3rem,6vw,6.5rem)] font-light leading-[1.24] tracking-[-0.035em]">
                معرفة قانونية
                <span className="gold-text mt-[0.2em] block leading-[1.18]">تُترجم إلى حلول عملية.</span>
              </h2>
            </div>
          </div>

          <div className="mt-14 grid gap-10 lg:grid-cols-[1.1fr_.9fr] lg:gap-20">
            <div className="max-w-3xl space-y-7 text-lg leading-9 text-white/70">
              <p>
                شركة إحكام القانون للمحاماة والاستشارات القانونية، شركة سعودية متخصصة في تقديم خدمات المحاماة والاستشارات القانونية للأفراد والشركات والمنشآت، وفق الأنظمة والتشريعات المعمول بها في المملكة العربية السعودية.
              </p>
              <p>
                نعمل على فهم احتياجات عملائنا ودراسة تفاصيل كل موضوع قانوني، وتقديم الاستشارات وإعداد العقود والمذكرات والمستندات بما يتناسب مع طبيعة الطلب وأهدافه.
              </p>
              <p>
                ومن مقرنا في مدينة جدة، حي أبرق الرغامة، نقدم خدماتنا حضورياً وعن بُعد من خلال آلية عمل منظمة تجمع بين الممارسة القانونية المهنية وسهولة الوصول إلى الخدمات الرقمية.
              </p>
            </div>

            <div className="border-r border-[var(--gold)]/55 pr-6 sm:pr-8">
              <p className="text-sm font-semibold tracking-[0.16em] text-[var(--sand)]">جدة، حي أبرق الرغامة</p>
              <p className="mt-5 max-w-sm leading-8 text-white/60">خدمات قانونية حضورياً وعن بُعد، وفق آلية عمل واضحة وسهلة الوصول.</p>
              <a href="#services" className="mt-9 inline-flex bg-[var(--gold)] px-7 py-4 text-sm font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--sand)]">
                استكشف خدماتنا
              </a>
            </div>
          </div>

          <div className="mt-20 grid gap-px bg-white/15 md:grid-cols-2">
            <article className="bg-[var(--ink)] p-8 sm:p-10">
              <p className="text-sm font-semibold tracking-[0.18em] text-[var(--sand)]">رؤيتنا</p>
              <p className="mt-6 max-w-xl text-xl leading-9 text-white/75">
                أن نكون وجهة قانونية موثوقة للأفراد وقطاع الأعمال في المملكة العربية السعودية، من خلال خدمات تجمع بين المعرفة المتخصصة وجودة المخرجات وكفاءة التنفيذ.
              </p>
            </article>
            <article className="bg-[var(--ink)] p-8 sm:p-10">
              <p className="text-sm font-semibold tracking-[0.18em] text-[var(--sand)]">رسالتنا</p>
              <p className="mt-6 max-w-xl text-xl leading-9 text-white/75">
                تقديم خدمات قانونية دقيقة وعملية تساعد عملاءنا على فهم حقوقهم والتزاماتهم وتنظيم علاقاتهم التعاقدية واتخاذ قراراتهم على أسس قانونية واضحة.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section id="why-us" aria-labelledby="why-us-title" className="scroll-mt-24 bg-[#15120f] px-5 py-24 sm:px-8 lg:px-14 lg:py-32">
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-12 flex flex-col gap-5 border-b border-white/15 pb-10 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-4 text-sm font-semibold tracking-[0.18em] text-[var(--sand)]">لماذا تختارنا</p>
              <h2 id="why-us-title" className="text-[clamp(2.5rem,5vw,5.5rem)] font-light leading-tight">شراكة قانونية تقوم على الثقة.</h2>
            </div>
            <p className="max-w-lg leading-8 text-white/60">خبرة قانونية واضحة وسهلة الوصول، تبدأ بفهم طلبك وتحافظ على خصوصية تفاصيله.</p>
          </div>
          <div className="grid gap-px bg-white/15 sm:grid-cols-2 xl:grid-cols-4">
            {whyChooseUs.map((feature) => (
              <article key={feature.title} className="min-h-80 bg-[#15120f] p-8 sm:p-10">
                <div className="text-[var(--sand)]">
                  <WhyUsIcon name={feature.icon} />
                </div>
                <h3 className="mt-12 text-2xl font-semibold leading-snug text-[var(--ivory)]">{feature.title}</h3>
                <p className="mt-5 leading-8 text-white/60">{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" aria-labelledby="how-it-works-title" className="scroll-mt-24 bg-[var(--paper)] px-5 py-24 text-[var(--ink)] sm:px-8 lg:px-14 lg:py-32">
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

          <ol className="relative mt-14 grid gap-0 border border-[var(--ink)]/15 lg:grid-cols-4">
            {serviceJourney.map((step, index) => (
              <li key={step.number} className="relative min-h-[19rem] border-b border-[var(--ink)]/15 p-7 last:border-b-0 md:p-8 lg:min-h-[22rem] lg:border-b-0 lg:border-l lg:border-[var(--ink)]/15 lg:last:border-l-0">
                <span className="font-display text-5xl font-light leading-none text-[var(--bronze)]/80">{step.number}</span>
                <span aria-hidden="true" className="absolute left-7 top-10 h-px w-10 bg-[var(--bronze)]/60 md:left-8" />
                <h3 className="mt-16 max-w-[15rem] text-2xl font-semibold leading-snug">{step.title}</h3>
                <p className="mt-5 max-w-xs leading-8 text-[var(--ink)]/65">{step.description}</p>
                {index < serviceJourney.length - 1 && (
                  <span aria-hidden="true" className="absolute -bottom-px right-7 h-px w-8 bg-[var(--bronze)] lg:right-auto lg:-left-px lg:bottom-auto lg:top-1/2 lg:h-8 lg:w-px" />
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="audiences-title" className="bg-[#15120f] px-5 py-24 sm:px-8 lg:px-14 lg:py-32">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid gap-8 border-b border-white/15 pb-12 lg:grid-cols-[.9fr_1.1fr] lg:items-end">
            <div>
              <p className="mb-4 flex items-center gap-3 text-sm font-semibold tracking-[0.18em] text-[var(--sand)]">
                <span className="h-px w-9 bg-current" />
                نطاق خدماتنا
              </p>
              <h2 id="audiences-title" className="max-w-4xl text-[clamp(2.5rem,5vw,5.5rem)] font-light leading-[1.16] tracking-[-0.035em]">
                خدمات قانونية للأفراد وقطاع الأعمال
              </h2>
            </div>
            <p className="max-w-xl leading-8 text-white/60 lg:justify-self-end lg:text-lg">
              حلول قانونية عملية تناسب احتياجاتك الشخصية أو متطلبات منشأتك، وفق نطاق واضح ومخرجات محددة.
            </p>
          </div>

          <div className="mt-14 grid gap-px bg-white/15 lg:grid-cols-2">
            <article className="bg-[#15120f] p-8 sm:p-12">
              <p className="text-sm font-semibold tracking-[0.18em] text-[var(--sand)]">للأفراد</p>
              <h3 className="mt-12 text-[clamp(2rem,3vw,3rem)] font-light leading-tight text-[var(--ivory)]">للأفراد</h3>
              <p className="mt-7 max-w-xl text-lg leading-9 text-white/65">
                نساعدك على فهم حقوقك والتزاماتك ودراسة المسائل القانونية المرتبطة بشؤونك الشخصية والتعاقدية وإعداد المستندات اللازمة لاتخاذ قرارات مدروسة.
              </p>
            </article>
            <article className="bg-[#15120f] p-8 sm:p-12">
              <p className="text-sm font-semibold tracking-[0.18em] text-[var(--sand)]">للشركات والمنشآت</p>
              <h3 className="mt-12 text-[clamp(2rem,3vw,3rem)] font-light leading-tight text-[var(--ivory)]">للشركات والمنشآت</h3>
              <p className="mt-7 max-w-xl text-lg leading-9 text-white/65">
                ندعم أعمالك من خلال الاستشارات وصياغة العقود والاتفاقيات ومراجعة المستندات، بما يساعد على تنظيم العلاقات التعاقدية وإدارة المخاطر القانونية.
              </p>
            </article>
          </div>

          <div className="mt-16 grid gap-10 border border-[var(--gold)]/45 bg-[var(--ink)] px-7 py-10 sm:p-12 lg:grid-cols-[1.25fr_.75fr] lg:items-end">
            <div>
              <p className="text-sm font-semibold tracking-[0.18em] text-[var(--sand)]">لنبدأ من هنا</p>
              <h3 className="mt-5 max-w-3xl text-[clamp(2.25rem,4.5vw,4.7rem)] font-light leading-[1.16] tracking-[-0.035em]">
                اتخذ قرارك على أساس قانوني واضح
              </h3>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/65">
                تحدث مع فريقنا حول احتياجاتك القانونية واختر الخدمة المناسبة لطبيعة موضوعك.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-start">
              <a href="/request" className="inline-flex justify-center bg-[var(--gold)] px-7 py-4 text-sm font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--sand)]">
                احجز استشارتك
              </a>
              <a href="#contact" className="inline-flex justify-center border border-[var(--sand)]/70 px-7 py-4 text-sm font-semibold text-[var(--sand)] transition-colors hover:bg-[var(--sand)] hover:text-[var(--ink)]">
                تواصل معنا
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" aria-labelledby="faq-title" className="scroll-mt-24 bg-[var(--ink)] px-5 py-24 sm:px-8 lg:px-14 lg:py-32">
        <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="mb-4 text-sm font-semibold tracking-[0.18em] text-[var(--sand)]">الأسئلة الشائعة</p>
            <h2 id="faq-title" className="text-[clamp(2.5rem,5vw,5.5rem)] font-light leading-[1.08]">كل ما تحتاج معرفته قبل الطلب.</h2>
          </div>
          <div className="divide-y divide-white/15 border-y border-white/15">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-8 text-lg font-semibold text-[var(--ivory)] marker:hidden">
                  {faq.question}
                  <span aria-hidden="true" className="text-2xl font-light text-[var(--sand)] transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="max-w-2xl pt-5 leading-8 text-white/60">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" aria-labelledby="contact-title" className="scroll-mt-24 bg-[var(--gold)] px-5 py-24 text-[var(--ink)] sm:px-8 lg:px-14 lg:py-32">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid gap-8 border-b border-[var(--ink)]/20 pb-12 lg:grid-cols-[.9fr_1.1fr] lg:items-end">
            <div>
              <p className="mb-4 flex items-center gap-3 text-sm font-semibold tracking-[0.18em] text-[var(--ink)]/65">
                <span className="h-px w-9 bg-current" />
                تواصل معنا
              </p>
              <h2 id="contact-title" className="max-w-4xl text-[clamp(2.6rem,5.2vw,5.8rem)] font-light leading-[1.14] tracking-[-0.035em]">
                كيف يمكننا مساعدتك؟
              </h2>
            </div>
            <p className="max-w-2xl text-lg leading-9 text-[var(--ink)]/75 lg:justify-self-end">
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
            <div className="overflow-hidden border border-[var(--ink)]/25 bg-[var(--paper)]">
              <iframe
                title="موقع شركة إحكام القانون في جدة"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31398.558626789538!2d39.26641343853329!3d21.50204508714925!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x15c3cd6570e74809%3A0x5b571f7903ac61f8!2sAbruq%20Ar%20Rughamah%2C%20Jeddah!5e1!3m2!1sen!2ssa!4v1795454914120!5m2!1sen!2ssa"
                className="h-[28rem] w-full border-0"
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
            <aside className="border border-[var(--ink)]/25 p-7 sm:p-10">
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
