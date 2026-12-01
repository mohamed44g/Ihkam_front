"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import type { AdminSectionKey } from "./admin-types";
import { apiClient } from "@/lib/api-client";

const OverviewSection = dynamic(() => import("./sections/OverviewSection"), { loading: () => <SectionLoading /> });
const UsersSection = dynamic(() => import("./sections/UsersSection"), { loading: () => <SectionLoading /> });
const ServicesSection = dynamic(() => import("./sections/ServicesSection"), { loading: () => <SectionLoading /> });
const RequestsSection = dynamic(() => import("./sections/RequestsSection"), { loading: () => <SectionLoading /> });
const AppointmentsSection = dynamic(() => import("./sections/AppointmentsSection"), { loading: () => <SectionLoading /> });
const RecordsSection = dynamic(() => import("./sections/RecordsSection"), { loading: () => <SectionLoading /> });

const navigation: Array<{ key: AdminSectionKey; label: string; icon: string }> = [
  { key: "overview", label: "نظرة عامة", icon: "grid" }, { key: "users", label: "المستخدمون والصلاحيات", icon: "users" },
  { key: "services", label: "الخدمات والأسعار", icon: "briefcase" }, { key: "requests", label: "طلبات الخدمات", icon: "file" },
  { key: "appointments", label: "المواعيد", icon: "calendar" }, { key: "payments", label: "المدفوعات", icon: "card" },
  { key: "attachments", label: "المرفقات", icon: "paperclip" }, { key: "settings", label: "إعدادات الموقع", icon: "settings" },
  { key: "audit", label: "سجل النشاط", icon: "history" },
];

export default function AdminDashboard() {
  const router = useRouter();
  const [active, setActive] = useState<AdminSectionKey>("overview");
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => { void apiClient.get("/admin/overview").catch(() => router.replace("/login")); }, [router]);
  const currentLabel = navigation.find((item) => item.key === active)?.label;
  const select = (key: AdminSectionKey) => { setActive(key); setMenuOpen(false); };

  return <main className="min-h-svh bg-[#f5f6f8] text-[#172033]" dir="rtl">
    <aside className={`fixed inset-y-0 right-0 z-50 flex w-72 flex-col border-l border-[#e4e7ec] bg-white transition-transform lg:translate-x-0 ${menuOpen ? "translate-x-0" : "translate-x-full"}`}>
      <div className="flex h-22 items-center justify-between border-b border-[#edf0f3] px-6">
        <Link href="/" className="flex items-center gap-3" aria-label="العودة إلى موقع إحكام"><span className="grid size-11 place-items-center rounded-xl bg-[#aa7b2f] text-xl font-bold text-white">إ</span><span><strong className="block text-lg">إحكام</strong><small className="text-[#788397]">لوحة الإدارة</small></span></Link>
        <button onClick={() => setMenuOpen(false)} className="rounded-lg p-2 text-[#667085] lg:hidden" aria-label="إغلاق القائمة"><Icon name="close" /></button>
      </div>
      <nav className="flex-1 overflow-y-auto p-4" aria-label="أقسام لوحة الإدارة"><p className="px-3 pb-3 pt-2 text-xs font-semibold text-[#98a2b3]">الإدارة والتشغيل</p><div className="space-y-1">{navigation.map((item) => <button key={item.key} onClick={() => select(item.key)} className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-right text-sm font-medium transition ${active === item.key ? "bg-[#172033] text-white shadow-sm" : "text-[#526078] hover:bg-[#f5f6f8] hover:text-[#172033]"}`}><Icon name={item.icon} /><span>{item.label}</span>{active === item.key && <span className="mr-auto size-1.5 rounded-full bg-[#d8b777]" />}</button>)}</div></nav>
      <div className="border-t border-[#edf0f3] p-4"><button onClick={() => { void apiClient.post("/auth/logout").finally(() => router.replace("/login")); }} className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-[#b42318] hover:bg-[#fff1f0]"><Icon name="logout" />تسجيل الخروج</button></div>
    </aside>
    {menuOpen && <button onClick={() => setMenuOpen(false)} className="fixed inset-0 z-40 bg-[#172033]/30 backdrop-blur-sm lg:hidden" aria-label="إغلاق القائمة" />}
    <div className="lg:mr-72">
      <header className="sticky top-0 z-30 flex h-22 items-center gap-4 border-b border-[#e4e7ec] bg-white/95 px-5 backdrop-blur md:px-8"><button onClick={() => setMenuOpen(true)} className="rounded-xl border border-[#e4e7ec] p-2.5 lg:hidden" aria-label="فتح القائمة"><Icon name="menu" /></button><div><p className="text-xs font-medium text-[#aa7b2f]">إدارة إحكام</p><h1 className="mt-1 text-xl font-semibold md:text-2xl">{currentLabel}</h1></div><div className="mr-auto flex items-center gap-3"><Link href="/" className="hidden rounded-xl border border-[#d8dde5] px-4 py-2.5 text-sm font-medium text-[#526078] hover:bg-[#f8f9fb] sm:block">عرض الموقع</Link><span className="grid size-10 place-items-center rounded-full bg-[#f1e8d8] font-semibold text-[#8a6225]">م</span></div></header>
      <div className="mx-auto max-w-[1600px] p-4 md:p-8">{active === "overview" && <OverviewSection onNavigate={select} />}{active === "users" && <UsersSection />}{active === "services" && <ServicesSection />}{active === "requests" && <RequestsSection />}{active === "appointments" && <AppointmentsSection />}{(["payments", "attachments", "settings", "audit"] as AdminSectionKey[]).includes(active) && <RecordsSection section={active} />}</div>
    </div>
  </main>;
}

function SectionLoading() { return <div className="grid min-h-80 place-items-center rounded-2xl border border-[#e4e7ec] bg-white"><div className="text-center"><span className="mx-auto block size-9 animate-spin rounded-full border-2 border-[#aa7b2f] border-t-transparent" /><p className="mt-4 text-sm text-[#667085]">جار تحميل البيانات…</p></div></div>; }

function Icon({ name }: { name: string }) {
  const paths: Record<string, ReactNode> = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></>,
    briefcase: <><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16M2 12h20"/></>, file: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h6"/></>,
    calendar: <><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></>, card: <><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></>,
    paperclip: <path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/>,
    settings: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.09A1.7 1.7 0 0 0 9 19.37a1.7 1.7 0 0 0-1.88.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.63 15a1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.63 9a1.7 1.7 0 0 0-.34-1.88l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.63 1.7 1.7 0 0 0 10 3.09V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.54 1.7 1.7 0 0 0 1.88-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.37 9 1.7 1.7 0 0 0 20.91 10H21a2 2 0 1 1 0 4h-.09A1.7 1.7 0 0 0 19.4 15z"/></>,
    history: <><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/></>, logout: <><path d="M10 17l5-5-5-5M15 12H3"/><path d="M21 19V5a2 2 0 0 0-2-2h-6"/></>, menu: <path d="M4 6h16M4 12h16M4 18h16"/>, close: <path d="M18 6 6 18M6 6l12 12"/>,
  };
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}
