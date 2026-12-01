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

function ServiceCard({ service }: { service: LegalService }) {
  return (
    <article className="flex min-h-full flex-col border border-[var(--ink)]/15 bg-white/45 p-6 shadow-[0_18px_48px_rgba(37,24,12,.06)] transition-transform duration-300 hover:-translate-y-1 hover:border-[var(--bronze)]/60 sm:p-7">
      <div className="flex items-start justify-between gap-4">
        <p className="text-xs font-semibold tracking-[0.16em] text-[var(--bronze)]">
          {service.requiresAppointment ? "موعد مسبق" : "خدمة قانونية"}
        </p>
        <span className="grid size-9 shrink-0 place-items-center border border-[var(--bronze)]/35 text-[var(--bronze)]">
          {service.allowsOnlinePayment ? "ر.س" : "—"}
        </span>
      </div>

      <h3 className="mt-8 text-2xl font-bold leading-snug text-[var(--ink)]">{service.title}</h3>
      <p className="mt-4 leading-7 text-[var(--ink)]/65">
        {service.shortDescription ?? service.fullDescription}
      </p>

      <dl className="mt-8 grid gap-4 border-y border-[var(--ink)]/12 py-5 text-sm">
        <div className="flex items-start justify-between gap-5">
          <dt className="text-[var(--ink)]/55">السعر</dt>
          <dd className="text-left font-bold text-[var(--bronze)]">{formatPrice(service)}</dd>
        </div>
        <div className="flex items-start justify-between gap-5">
          <dt className="text-[var(--ink)]/55">المدة</dt>
          <dd className="text-left font-medium text-[var(--ink)]">{service.durationLabel ?? "تحدد بعد مراجعة الطلب"}</dd>
        </div>
      </dl>

      <div className="mt-auto pt-6">
        <Link
          href={`/request?service=${service.slug}`}
          className="text-sm font-semibold text-[var(--ink)] underline decoration-[var(--bronze)] decoration-1 underline-offset-8 transition-colors hover:text-[var(--bronze)]"
        >
          تفاصيل نطاق العمل
        </Link>
        <Link
          href={`/services/${service.slug}`}
          className="mt-6 flex min-h-12 items-center justify-center bg-[var(--ink)] px-5 py-3 text-center text-sm font-semibold text-[var(--ivory)] transition-colors hover:bg-[var(--bronze)]"
        >
          {service.ctaLabel ?? "اطلب الخدمة"}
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
            <div className="mb-8 flex flex-col gap-3 border-b border-[var(--ink)]/15 pb-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm text-[var(--bronze)]">{group.number}</p>
                <h3 className="mt-3 text-3xl font-bold text-[var(--ink)]">{group.title}</h3>
              </div>
              <p className="max-w-xl leading-7 text-[var(--ink)]/60">{group.description}</p>
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
              {categoryServices.map((service) => <ServiceCard key={service.id} service={service} />)}
            </div>
          </section>
        );
      })}

      <div className="border-t border-[var(--ink)]/15 pt-7 text-sm leading-7 text-[var(--ink)]/65">
        <Link href="/services/scope" className="font-semibold text-[var(--bronze)] underline underline-offset-8">
          اطّلع على نطاق الخدمات القانونية والشروط قبل تأكيد الطلب
        </Link>
        <p className="mt-4">يُؤكّد السعر والمدة النهائيان بعد مراجعة المتطلبات وقبل تفعيل الدفع الإلكتروني.</p>
      </div>
    </div>
  );
}
