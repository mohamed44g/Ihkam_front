"use client";

import axios from "axios";
import Link from "next/link";
import { useEffect, useState } from "react";
import { apiClient } from "@/lib/api-client";
import type { LegalService, ServiceCategory, ServicesResponse } from "@/lib/services";

const serviceGroups: Array<{
  category: ServiceCategory;
  id: string;
  number: string;
  title: string;
  description: string;
}> = [
  {
    category: "consultation",
    id: "legal-consultations",
    number: "01",
    title: "الاستشارات القانونية",
    description: "جلسات متخصصة تساعدك على فهم موقفك القانوني وخياراتك المتاحة.",
  },
  {
    category: "legal_review",
    id: "legal-review",
    number: "02",
    title: "الدراسة والمراجعة القانونية",
    description: "دراسة للوقائع والمستندات قبل اتخاذ الخطوة القانونية التالية.",
  },
  {
    category: "legal_drafting",
    id: "legal-drafting",
    number: "03",
    title: "إعداد وصياغة المستندات",
    description: "صياغة قانونية دقيقة للعقود والمذكرات والخطابات.",
  },
];

const priceFormatter = new Intl.NumberFormat("ar-SA", {
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

function formatPrice(service: LegalService) {
  if (service.pricingType === "quote_on_request" || !service.basePrice) {
    return "يحدد بعد دراسة الطلب";
  }

  const prefix = service.pricingType === "starting_from" ? "يبدأ من" : "السعر";
  return `${prefix} ${priceFormatter.format(Number(service.basePrice))} ر.س`;
}

function ServiceIcon({ appointment }: { appointment: boolean }) {
  const props = { fill: "none", stroke: "currentColor", strokeLinecap: "round" as const, strokeLinejoin: "round" as const, strokeWidth: 1.5 };
  return appointment ? (
    <svg viewBox="0 0 48 48" width="26" height="26" aria-hidden="true">
      <path {...props} d="M10 25v-3a14 14 0 0 1 28 0v3M10 24H7a3 3 0 0 0-3 3v5a3 3 0 0 0 3 3h4V24Zm28 0h3a3 3 0 0 1 3 3v5a3 3 0 0 1-3 3h-4V24ZM38 35c-2 4-6 6-12 6h-4" />
      <rect {...props} x="17" y="37" width="7" height="5" rx="2" />
    </svg>
  ) : (
    <svg viewBox="0 0 48 48" width="26" height="26" aria-hidden="true">
      <path {...props} d="M12 5h17l8 8v14M29 5v9h8M12 5v38h14" />
      <path {...props} d="M19 20h11M19 26h8m4 13 3 3 8-9" />
      <circle {...props} cx="36" cy="36" r="9" />
    </svg>
  );
}

function ServiceCard({ service, index }: { service: LegalService; index: number }) {
  return (
    <article className="group flex min-h-full flex-col border-t border-[var(--ink)]/20 py-7 transition-colors hover:border-[var(--bronze)] sm:py-8" data-aos="fade-up" data-aos-delay={index * 100}>
      <div className="flex items-center gap-4">
        <span className="grid size-12 shrink-0 place-items-center rounded-full border border-[var(--bronze)]/35 text-[var(--bronze)] transition-colors group-hover:bg-[var(--bronze)] group-hover:text-white">
          <ServiceIcon appointment={service.requiresAppointment} />
        </span>
        <p className="text-xs font-semibold tracking-[0.12em] text-[var(--bronze)]">
          {service.requiresAppointment ? "استشارة بموعد" : "خدمة حسب الطلب"}
        </p>
      </div>

      <h3 className="mt-6 text-2xl font-bold leading-snug text-[var(--ink)]">{service.title}</h3>
      <p className="mt-3 leading-7 text-[var(--ink)]/65">
        {service.shortDescription ?? service.fullDescription}
      </p>

      <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-[var(--ink)]/12 py-4 text-sm">
        <div>
          <dt className="text-xs text-[var(--ink)]/50">السعر</dt>
          <dd className="mt-2 font-bold text-[var(--bronze)]">{formatPrice(service)}</dd>
        </div>
        <div className="border-r border-[var(--ink)]/10 pr-4">
          <dt className="text-xs text-[var(--ink)]/50">المدة</dt>
          <dd className="mt-2 font-medium leading-6 text-[var(--ink)]">{service.durationLabel ?? "تحدد بعد مراجعة الطلب"}</dd>
        </div>
      </dl>

      <div className="mt-auto flex items-center justify-between gap-3 pt-5">
        <Link
          href={`/request?service=${service.slug}`}
          className="text-sm text-[var(--ink)]/65 underline decoration-[var(--bronze)] underline-offset-4 transition-colors hover:text-[var(--bronze)]"
        >
          تفاصيل النطاق
        </Link>
        <Link
          href={`/services/${service.slug}`}
          className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[var(--ink)] transition-colors hover:text-[var(--bronze)]"
        >
          {service.ctaLabel ?? "اطلب الخدمة"}
          <span aria-hidden="true" className="text-lg transition-transform group-hover:-translate-x-1">←</span>
        </Link>
      </div>
    </article>
  );
}

export default function ServicesCatalog() {
  const [services, setServices] = useState<LegalService[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadServices() {
      try {
        const response = await apiClient.get<ServicesResponse>("/services", {
          signal: controller.signal,
        });
        setServices(response.data.data);
      } catch (caughtError) {
        if (axios.isCancel(caughtError)) return;

        setError("تعذر تحميل الخدمات حالياً. يرجى المحاولة مرة أخرى.");
      }
    }

    void loadServices();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!services.length) return;
    void import("aos").then(({ default: AOS }) => AOS.refreshHard());
  }, [services]);

  if (error) {
    return <p role="alert" className="mt-12 border border-red-900/20 bg-red-50 p-5 text-sm leading-7 text-red-900">{error}</p>;
  }

  if (!services.length) {
    return <div className="mt-12 h-80 animate-pulse border border-[var(--ink)]/10 bg-[var(--ink)]/5" aria-label="جار تحميل الخدمات" />;
  }

  return (
    <div id="consultations" className="mt-16 space-y-20">
      {serviceGroups.map((group) => {
        const categoryServices = services.filter((service) => service.category === group.category);

        return (
          <section key={group.category} id={group.id} className="scroll-mt-28">
            <div className="mb-8 flex flex-col gap-5 border-b border-[var(--ink)]/15 pb-5 sm:flex-row sm:items-end sm:justify-between" data-aos="fade-up">
              <div className="flex items-center gap-5">
                <span aria-hidden="true" className="font-display text-6xl font-light leading-none text-[var(--bronze)]/35">{group.number}</span>
                <div>
                <h3 className="text-3xl font-bold leading-tight text-[var(--ink)]">{group.title}</h3>
                </div>
              </div>
              <p className="max-w-xl leading-7 text-[var(--ink)]/60">{group.description}</p>
            </div>

            <div className="grid grid-cols-1 gap-x-8 gap-y-3 lg:grid-cols-3">
              {categoryServices.map((service, index) => (
                <ServiceCard key={service.id} service={service} index={index} />
              ))}
            </div>
          </section>
        );
      })}

      <div className="border-t border-[var(--ink)]/15 pt-7 text-sm leading-7 text-[var(--ink)]/65" data-aos="fade-up">
        <Link href="/services/scope" className="font-semibold text-[var(--bronze)] underline underline-offset-8">
          اطّلع على نطاق الخدمات القانونية والشروط قبل تأكيد الطلب
        </Link>
        <p className="mt-4">يُؤكّد السعر والمدة النهائيان بعد مراجعة المتطلبات وقبل تفعيل الدفع الإلكتروني.</p>
      </div>
    </div>
  );
}
