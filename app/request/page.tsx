import { Suspense } from "react";
import Link from "next/link";
import ServiceRequestForm from "../components/ServiceRequestForm";

export default function ServiceRequestPage() {
  return (
    <main className="min-h-svh bg-[var(--paper)] px-5 py-14 text-[var(--ink)] sm:px-8 lg:px-14 lg:py-20" dir="rtl">
      <div className="mx-auto max-w-5xl">
        <Link href="/#services" className="text-sm font-semibold text-[var(--bronze)] underline underline-offset-8">العودة إلى الخدمات</Link>
        <p className="mt-14 text-sm font-semibold tracking-[0.18em] text-[var(--bronze)]">طلب خدمة أو حجز موعد</p>
        <h1 className="mt-5 max-w-4xl text-[clamp(3rem,7vw,6.5rem)] font-light leading-[1.04] tracking-[-0.045em]">اطلب خدمتك القانونية.</h1>
        <p className="mt-8 max-w-3xl text-lg leading-9 text-[var(--ink)]/70">أكمل البيانات التالية وأرفق المعلومات المرتبطة بموضوعك ليتمكن فريقنا من مراجعة الطلب وتحديد متطلبات التنفيذ.</p>
        <div className="mt-14"><Suspense fallback={<div className="h-160 animate-pulse bg-[var(--ink)]/5" aria-label="جار تحميل نموذج الطلب" />}><ServiceRequestForm /></Suspense></div>
      </div>
    </main>
  );
}
