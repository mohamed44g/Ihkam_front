"use client";

import axios from "axios";
import Link from "next/link";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { apiClient } from "@/lib/api-client";
import type { LegalService, ServicesResponse } from "@/lib/services";

type SubmissionResult = {
  data: {
    requestNumber: string;
    status: string;
    nextStep: string;
  };
};

const inputClassName = "mt-2 min-h-12 w-full border border-[var(--ink)]/20 bg-white/65 px-4 py-3 text-base outline-none transition-colors placeholder:text-[var(--ink)]/35 focus:border-[var(--bronze)]";

export default function ServiceRequestForm() {
  const searchParams = useSearchParams();
  const [services, setServices] = useState<LegalService[]>([]);
  const [serviceSlug, setServiceSlug] = useState("");
  const [serviceOptionId, setServiceOptionId] = useState("");
  const [consultationDuration, setConsultationDuration] = useState("");
  const [clientType, setClientType] = useState<"individual" | "company">("individual");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [success, setSuccess] = useState<SubmissionResult["data"] | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadServices() {
      try {
        const response = await apiClient.get<ServicesResponse>("/services", { signal: controller.signal });
        setServices(response.data.data);
      } catch (error) {
        if (!axios.isCancel(error)) setLoadError("تعذر تحميل الخدمات حالياً. يرجى المحاولة مرة أخرى.");
      }
    }

    void loadServices();
    return () => controller.abort();
  }, []);

  const requestedServiceSlug = searchParams.get("service") ?? "";
  const activeServiceSlug = serviceSlug || (services.some((service) => service.slug === requestedServiceSlug) ? requestedServiceSlug : "");
  const selectedService = useMemo(
    () => services.find((service) => service.slug === activeServiceSlug) ?? null,
    [activeServiceSlug, services],
  );
  const needsAppointment = selectedService?.requiresAppointment ?? false;

  function changeService(nextSlug: string) {
    setServiceSlug(nextSlug);
    setServiceOptionId("");
    setConsultationDuration("");
    setSuccess(null);
  }

  async function submitRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedService) return;

    const form = new FormData(event.currentTarget);
    const preferredDate = String(form.get("preferredDate") ?? "");
    const preferredTime = String(form.get("preferredTime") ?? "");

    setIsSubmitting(true);
    setSubmitError(null);
    setSuccess(null);

    try {
      const response = await apiClient.post<SubmissionResult>("/service-requests", {
        serviceId: Number(selectedService.id),
        serviceOptionId: serviceOptionId ? Number(serviceOptionId) : undefined,
        clientType,
        organizationName: clientType === "company" ? String(form.get("organizationName") ?? "") : undefined,
        clientName: String(form.get("clientName") ?? ""),
        clientPhone: String(form.get("clientPhone") ?? ""),
        clientEmail: String(form.get("clientEmail") ?? ""),
        subjectTitle: String(form.get("subjectTitle") ?? ""),
        subjectDescription: String(form.get("subjectDescription") ?? ""),
        conflictParties: String(form.get("conflictParties") ?? "")
          .split("\n")
          .map((party) => party.trim())
          .filter(Boolean),
        preferredAppointmentAt: needsAppointment && preferredDate && preferredTime
          ? new Date(`${preferredDate}T${preferredTime}:00+03:00`).toISOString()
          : undefined,
        consultationDurationMinutes: needsAppointment ? Number(consultationDuration) : undefined,
        termsVersion: "2026-11-24",
        cancellationPolicyVersion: "2026-11-24",
        privacyPolicyVersion: "2026-11-24",
        dataAccuracyAccepted: true,
        scopeAndPricingAccepted: true,
      });
      setSuccess(response.data.data);
      event.currentTarget.reset();
      setClientType("individual");
      setServiceOptionId("");
      setConsultationDuration("");
      setServiceSlug("");
    } catch (error) {
      setSubmitError(axios.isAxiosError(error) && typeof error.response?.data?.message === "string"
        ? error.response.data.message
        : "تعذر إرسال الطلب حالياً. يرجى المحاولة مرة أخرى أو التواصل معنا.");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (loadError) return <p role="alert" className="border border-red-900/20 bg-red-50 p-5 leading-7 text-red-900">{loadError}</p>;

  return (
    <form onSubmit={submitRequest} className="space-y-12" noValidate={false}>
      <div className="grid gap-3 border-b border-[var(--ink)]/15 pb-7 sm:grid-cols-3">
        {["بيانات العميل", "تفاصيل الطلب", "الإقرارات"].map((step, index) => (
          <div key={step} className="flex items-center gap-3 text-sm">
            <span className="grid size-8 place-items-center rounded-full border border-[var(--bronze)] text-[var(--bronze)]">0{index + 1}</span>
            <span className="font-semibold">{step}</span>
          </div>
        ))}
      </div>

      <fieldset>
        <legend className="text-2xl font-light">البيانات الشخصية</legend>
        <div className="mt-7 grid gap-6 md:grid-cols-2">
          <label className="text-sm font-semibold">الاسم الكامل<input name="clientName" required autoComplete="name" defaultValue={searchParams.get("clientName") ?? ""} placeholder="أدخل اسمك الكامل" className={inputClassName} /></label>
          <label className="text-sm font-semibold">نوع العميل
            <select value={clientType} onChange={(event) => setClientType(event.target.value as "individual" | "company")} className={inputClassName}>
              <option value="individual">فرد</option><option value="company">شركة أو منشأة</option>
            </select>
          </label>
          {clientType === "company" && <label className="text-sm font-semibold md:col-span-2">اسم المنشأة<input name="organizationName" required placeholder="أدخل اسم المنشأة" className={inputClassName} /></label>}
          <label className="text-sm font-semibold">رقم الجوال<input name="clientPhone" required type="tel" autoComplete="tel" dir="ltr" defaultValue={searchParams.get("clientPhone") ?? ""} placeholder="+966 5X XXX XXXX" className={inputClassName} /></label>
          <label className="text-sm font-semibold">البريد الإلكتروني<input name="clientEmail" required type="email" autoComplete="email" dir="ltr" placeholder="name@example.com" className={inputClassName} /></label>
        </div>
      </fieldset>

      <fieldset className="border-y border-[var(--ink)]/15 py-12">
        <legend className="text-2xl font-light">تفاصيل الطلب</legend>
        <div className="mt-7 grid gap-6 md:grid-cols-2">
          <label className="text-sm font-semibold md:col-span-2">نوع الخدمة
            <select value={activeServiceSlug} onChange={(event) => changeService(event.target.value)} required className={inputClassName}>
              <option value="" disabled>اختر الخدمة القانونية المطلوبة</option>
              {services.map((service) => <option key={service.id} value={service.slug}>{service.title}</option>)}
            </select>
          </label>
          {selectedService?.options.length ? <label className="text-sm font-semibold md:col-span-2">الباقة المختارة
            <select value={serviceOptionId} onChange={(event) => setServiceOptionId(event.target.value)} className={inputClassName}>
              <option value="" disabled>اختر الباقة المناسبة</option>
              {selectedService.options.map((option) => <option key={option.id} value={option.id}>{option.label}</option>)}
            </select>
          </label> : null}
          <label className="text-sm font-semibold md:col-span-2">موضوع الطلب<input name="subjectTitle" required defaultValue={searchParams.get("subjectTitle") ?? ""} placeholder="أدخل عنواناً مختصراً" className={inputClassName} /></label>
          <label className="text-sm font-semibold md:col-span-2">وصف الطلب<textarea name="subjectDescription" required rows={6} defaultValue={searchParams.get("subjectDescription") ?? ""} placeholder="وضح تفاصيل الموضوع والاستفسارات" className={inputClassName} /></label>
          <label className="text-sm font-semibold md:col-span-2">أطراف الموضوع<textarea name="conflictParties" required rows={4} placeholder="أدخل أسماء الأطراف ذات الصلة، كل اسم في سطر" className={inputClassName} /></label>
          {needsAppointment ? <>
            <label className="text-sm font-semibold md:col-span-2">مدة الاستشارة
              <select value={consultationDuration} onChange={(event) => setConsultationDuration(event.target.value)} required className={inputClassName}>
                <option value="" disabled>اختر مدة الاستشارة</option><option value="30">30 دقيقة</option><option value="60">60 دقيقة</option>
              </select>
            </label>
            <label className="text-sm font-semibold">الموعد المناسب<input name="preferredDate" required type="date" min={new Date().toISOString().slice(0, 10)} className={inputClassName} /></label>
            <label className="text-sm font-semibold">الوقت المناسب<input name="preferredTime" required type="time" className={inputClassName} /></label>
          </> : null}
          <div className="md:col-span-2 border border-dashed border-[var(--ink)]/25 bg-white/30 p-5 text-sm leading-7 text-[var(--ink)]/65">
            <p className="font-semibold text-[var(--ink)]">المرفقات</p>
            <p className="mt-2">لن يظهر رفع الملفات في هذه المرحلة. نراجع أطراف الموضوع أولاً للتحقق من تعارض المصالح، ثم نتيح المرفقات الحساسة للطلب المقبول فقط.</p>
          </div>
        </div>
      </fieldset>

      <section className="border border-[var(--bronze)]/45 bg-[var(--sand)]/20 p-6 sm:p-8" aria-labelledby="request-notice-title">
        <h2 id="request-notice-title" className="text-xl font-bold">تنبيه قبل تأكيد الطلب</h2>
        <p className="mt-4 leading-8 text-[var(--ink)]/75">تقدم الخدمة بناءً على المعلومات والمستندات التي يزودنا بها العميل. يبدأ العمل بعد مراجعة الطلب وتأكيد قبوله واستلام الدفعة والمتطلبات اللازمة. وتخضع الأعمال الإضافية، بما فيها الترافع وحضور الجلسات وتقديم الطلبات ومتابعتها، لاتفاق مستقل.</p>
      </section>

      <fieldset>
        <legend className="text-2xl font-light">الموافقات</legend>
        <div className="mt-6 grid gap-4 text-sm leading-7 text-[var(--ink)]/80">
          <label className="flex items-start gap-3"><input required name="dataAccuracyAccepted" type="checkbox" className="mt-1 size-4 accent-[var(--bronze)]" /><span>أقر بصحة البيانات وبأحقيتي في مشاركة المستندات.</span></label>
          <label className="flex items-start gap-3"><input required name="scopeAndPricingAccepted" type="checkbox" className="mt-1 size-4 accent-[var(--bronze)]" /><span>أوافق على نطاق الخدمة والتكلفة والمدة المحددة.</span></label>
          <label className="flex items-start gap-3"><input required name="termsAccepted" type="checkbox" className="mt-1 size-4 accent-[var(--bronze)]" /><span>قرأت <Link href="/legal/terms" className="underline decoration-[var(--bronze)] underline-offset-4">الشروط والأحكام</Link> و<Link href="/legal/cancellation" className="underline decoration-[var(--bronze)] underline-offset-4">سياسة الإلغاء والاسترداد</Link> وأوافق عليها.</span></label>
          <label className="flex items-start gap-3"><input required name="privacyAccepted" type="checkbox" className="mt-1 size-4 accent-[var(--bronze)]" /><span>اطلعت على <Link href="/legal/privacy" className="underline decoration-[var(--bronze)] underline-offset-4">سياسة الخصوصية</Link>.</span></label>
        </div>
      </fieldset>

      {submitError ? <p role="alert" className="border border-red-900/20 bg-red-50 p-5 leading-7 text-red-900">{submitError}</p> : null}
      {success ? <div role="status" className="border border-emerald-800/25 bg-emerald-50 p-6 leading-8 text-emerald-950"><p className="font-bold">تم استلام طلبك بنجاح.</p><p className="mt-2">رقم الطلب: <span dir="ltr" className="font-semibold">{success.requestNumber}</span>. {success.nextStep}</p></div> : null}

      <div className="flex flex-col gap-3 sm:flex-row">
        <button disabled={isSubmitting || !selectedService} type="submit" className="min-h-13 bg-[var(--ink)] px-7 py-4 text-sm font-semibold text-[var(--ivory)] transition-colors hover:bg-[var(--bronze)] disabled:cursor-not-allowed disabled:opacity-50">{isSubmitting ? "جار إرسال الطلب…" : "متابعة الطلب والدفع"}</button>
        <button disabled={isSubmitting || !selectedService} type="submit" className="min-h-13 border border-[var(--ink)]/50 px-7 py-4 text-sm font-semibold transition-colors hover:bg-[var(--ink)] hover:text-[var(--ivory)] disabled:cursor-not-allowed disabled:opacity-50">إرسال الطلب للحصول على عرض سعر</button>
      </div>
    </form>
  );
}
