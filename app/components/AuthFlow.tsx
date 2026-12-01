"use client";

import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { apiClient } from "@/lib/api-client";
import SiteNavigation from "./SiteNavigation";

const input = "mt-2 min-h-12 w-full border border-[var(--ink)]/20 bg-white/70 px-4 py-3 outline-none focus:border-[var(--bronze)]";

export default function AuthFlow({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const [step, setStep] = useState<"details" | "otp">("details");
  const [identifier, setIdentifier] = useState("");
  const [purpose, setPurpose] = useState("login");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function submitDetails(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setLoading(true); setError(null);
    const form = new FormData(event.currentTarget);
    try {
      const response = await apiClient.post(mode === "login" ? "/auth/login" : "/auth/register", mode === "login"
        ? { identifier: form.get("identifier"), password: form.get("password") }
        : { name: form.get("name"), email: form.get("email"), phone: form.get("phone"), password: form.get("password") });
      const data = response.data.data as { identifier?: string; purpose?: string; user?: { role: string } };
      if (data.user) { router.replace(data.user.role === "admin" ? "/dashboard" : "/profile"); return; }
      setIdentifier(data.identifier ?? ""); setPurpose(data.purpose ?? "email_verification"); setStep("otp");
    } catch (caught) {
      setError(axios.isAxiosError(caught) ? String(caught.response?.data?.message ?? "تعذر المتابعة.") : "تعذر المتابعة.");
    } finally { setLoading(false); }
  }

  async function submitOtp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setLoading(true); setError(null);
    const form = new FormData(event.currentTarget);
    try {
      const response = await apiClient.post("/auth/verify-otp", { identifier, purpose, code: form.get("code") });
      router.replace(response.data.data.user?.role === "admin" ? "/dashboard" : "/profile");
    } catch (caught) {
      setError(axios.isAxiosError(caught) ? String(caught.response?.data?.message ?? "رمز غير صحيح.") : "رمز غير صحيح.");
    } finally { setLoading(false); }
  }

  return <><SiteNavigation /><main className="grid min-h-svh place-items-center bg-[var(--paper)] px-5 pb-20 pt-24 text-[var(--ink)]"><div className="w-full max-w-lg border border-[var(--ink)]/15 bg-white/55 p-7 shadow-[0_24px_70px_rgba(37,24,12,.08)] sm:p-10"><Link href="/#top" className="text-sm font-semibold text-[var(--bronze)] underline underline-offset-8">العودة إلى الرئيسية</Link><p className="mt-10 text-sm font-semibold tracking-[.18em] text-[var(--bronze)]">بوابة العميل</p><h1 className="mt-4 text-5xl font-light">{mode === "login" ? "تسجيل الدخول" : "إنشاء حساب"}</h1>{step === "details" ? <form onSubmit={submitDetails} className="mt-10 space-y-5">{mode === "register" && <><label className="block">الاسم الكامل<input required name="name" maxLength={255} autoComplete="name" className={input} /></label><label className="block">رقم الجوال<input name="phone" type="tel" maxLength={32} autoComplete="tel" className={input} /></label></>}<label className="block">{mode === "login" ? "البريد الإلكتروني أو رقم الجوال" : "البريد الإلكتروني"}<input required name={mode === "login" ? "identifier" : "email"} type={mode === "login" ? "text" : "email"} maxLength={254} autoComplete="email" className={input} /></label><label className="block">كلمة المرور<input required name="password" type="password" minLength={mode === "register" ? 12 : 1} maxLength={128} autoComplete={mode === "login" ? "current-password" : "new-password"} className={input} /></label>{mode === "register" && <p className="text-xs leading-6 text-[var(--ink)]/60">استخدم 12 حرفاً على الأقل ويفضل عبارة مرور طويلة وفريدة.</p>}{error && <p role="alert" className="text-sm text-red-800">{error}</p>}<button disabled={loading} className="mt-4 w-full bg-[var(--ink)] px-6 py-4 text-sm font-semibold text-[var(--ivory)] disabled:opacity-50">{loading ? "جار المتابعة…" : mode === "login" ? "تسجيل الدخول" : "إنشاء الحساب"}</button></form> : <form onSubmit={submitOtp} className="mt-10 space-y-5"><p className="leading-8 text-[var(--ink)]/70">أدخل الرمز المكوّن من ستة أرقام. في بيئة التطوير فقط يظهر الرمز في Console الباك إند لحين ربط خدمة الرسائل.</p><label className="block">رمز التحقق<input required name="code" inputMode="numeric" pattern="[0-9]{6}" maxLength={6} autoComplete="one-time-code" className={input} /></label>{error && <p role="alert" className="text-sm text-red-800">{error}</p>}<button disabled={loading} className="mt-4 w-full bg-[var(--ink)] px-6 py-4 text-sm font-semibold text-[var(--ivory)] disabled:opacity-50">{loading ? "جار التحقق…" : "تأكيد الرمز"}</button></form>}<p className="mt-7 text-sm text-[var(--ink)]/65">{mode === "login" ? <>ليس لديك حساب؟ <Link href="/register" className="font-semibold text-[var(--bronze)]">أنشئ حساباً</Link></> : <>لديك حساب؟ <Link href="/login" className="font-semibold text-[var(--bronze)]">سجّل الدخول</Link></>}</p></div></main></>;
}
