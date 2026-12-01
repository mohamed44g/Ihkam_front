"use client";

import axios from "axios";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { apiClient } from "@/lib/api-client";
import type { LegalService } from "@/lib/services";

type ServiceResponse = { data: LegalService };

function ServiceDetailsContent() {
  const { slug } = useParams<{ slug: string }>();
  const [service, setService] = useState<LegalService | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadService() {
      try {
        const response = await apiClient.get<ServiceResponse>(`/services/${slug}`, {
          signal: controller.signal,
        });
        setService(response.data.data);
      } catch (caughtError) {
        if (axios.isCancel(caughtError)) return;
        setError("تعذر العثور على الخدمة المطلوبة.");
      }
    }

    if (slug) void loadService();
    return () => controller.abort();
  }, [slug]);

  if (error) {
    return <main className="grid min-h-svh place-items-center bg-[var(--ink)] px-5 text-[var(--ivory)]"><p>{error}</p></main>;
  }

  if (!service) {
    return <main className="grid min-h-svh place-items-center bg-[var(--ink)] text-[var(--ivory)]">جار تحميل تفاصيل الخدمة…</main>;
  }

  return (
    <main className="min-h-svh bg-[var(--paper)] px-5 py-14 text-[var(--ink)] sm:px-8 lg:px-14 lg:py-20" dir="rtl">
      <article className="mx-auto max-w-5xl">
        <Link href="/#services" className="text-sm font-semibold text-[var(--bronze)] underline underline-offset-8">العودة إلى الخدمات</Link>
        <p className="mt-14 text-sm font-semibold tracking-[0.18em] text-[var(--bronze)]">{service.requiresAppointment ? "خدمة بالحجز" : "خدمة قانونية"}</p>
        <h1 className="mt-5 text-[clamp(3rem,7vw,6.5rem)] font-light leading-[1.02] tracking-[-0.045em]">{service.title}</h1>
        <p className="mt-8 max-w-3xl text-lg leading-9 text-[var(--ink)]/70">{service.fullDescription ?? service.shortDescription}</p>

        <div className="mt-14 grid gap-px bg-[var(--ink)]/15 md:grid-cols-3">
          {[
            ["طريقة التنفيذ", service.executionMethod ?? "تحدد بعد مراجعة الطلب"],
            ["المدة", service.durationLabel ?? "تحدد بعد مراجعة الطلب"],
            ["المخرجات", service.deliverables ?? "تحدد ضمن نطاق العمل"],
          ].map(([label, value]) => (
            <div key={label} className="bg-[var(--paper)] p-7">
              <p className="text-sm text-[var(--bronze)]">{label}</p>
              <p className="mt-4 leading-8">{value}</p>
            </div>
          ))}
        </div>

        <section className="mt-16 grid gap-10 border-y border-[var(--ink)]/15 py-12 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold">يشمل نطاق الخدمة</h2>
            <ul className="mt-6 space-y-3 leading-7 text-[var(--ink)]/70">{service.includes.map((item) => <li key={item}>— {item}</li>)}</ul>
          </div>
          <div>
            <h2 className="text-2xl font-bold">لا يشمل نطاق الخدمة</h2>
            <ul className="mt-6 space-y-3 leading-7 text-[var(--ink)]/70">{service.excludes.map((item) => <li key={item}>— {item}</li>)}</ul>
          </div>
        </section>

        <section id="request" className="mt-12 border border-[var(--bronze)]/45 bg-[var(--sand)]/25 p-7 sm:p-10">
          <h2 className="text-2xl font-bold">قبل تأكيد الطلب</h2>
          <p className="mt-4 max-w-3xl leading-8 text-[var(--ink)]/75">
            السعر والمدة النهائيان يؤكدان بعد مراجعة متطلبات موضوعك وقبل تفعيل الدفع الإلكتروني. لا يتم تفعيل الشراء أو تحصيل أي مبلغ قبل ذلك.
          </p>
          <Link href={`/request?service=${service.slug}`} className="mt-7 inline-flex bg-[var(--ink)] px-7 py-4 text-sm font-semibold text-[var(--ivory)] transition-colors hover:bg-[var(--bronze)]">
            {service.ctaLabel ?? "اطلب الخدمة"}
          </Link>
        </section>
      </article>
    </main>
  );
}

export default function ServiceDetailsPage() {
  return (
    <Suspense fallback={<main className="grid min-h-svh place-items-center bg-[var(--ink)] text-[var(--ivory)]">جار تحميل تفاصيل الخدمة…</main>}>
      <ServiceDetailsContent />
    </Suspense>
  );
}
