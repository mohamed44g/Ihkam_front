"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const navigationItems = [
  { label: "الرئيسية", href: "/#top" }, { label: "من نحن", href: "/#about" }, { label: "خدماتنا", href: "/#services" }, { label: "لماذا تختارنا", href: "/#why-us" }, { label: "كيف نعمل", href: "/#how-it-works" }, { label: "الأسئلة الشائعة", href: "/#faq" }, { label: "تواصل معنا", href: "/#contact" },
];

export default function SiteNavigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [english, setEnglish] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);
  const toggleLanguage = () => {
    setEnglish((current) => !current);
    window.dispatchEvent(new CustomEvent("ihkam:toggle-language"));
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-[rgba(8,12,20,.96)] px-5 pt-5 backdrop-blur-md sm:px-8 sm:pt-7 lg:px-14">
      <nav
        className="relative mx-auto grid max-w-[1500px] grid-cols-[1fr_auto] items-center border-b border-white/15 pb-5 xl:grid-cols-[1fr_auto_1fr]"
        aria-label="التنقل الرئيسي"
      >
        <Link
          href="/#top"
          className="group block justify-self-start transition-opacity hover:opacity-85"
          aria-label="إحكام القانون للمحاماة والاستشارات القانونية - الرئيسية"
        >
          <Image
            src="/assets/branding/ehkam-law-firm-logo-light.png"
            alt="إحكام القانون للمحاماة والاستشارات القانونية"
            width={400}
            height={284}
            priority
            className="h-auto w-25 object-contain"
          />
        </Link>

        <div className="hidden items-center justify-center gap-x-6 text-xs text-white/70 xl:flex">
          {navigationItems.map((item) => (
            <a key={item.href} className="whitespace-nowrap transition-colors hover:text-[var(--sand)]" href={item.href}>
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3 justify-self-end">
          <button type="button" onClick={toggleLanguage} className="border border-white/20 px-3 py-2 text-[11px] text-[var(--sand)] transition-colors hover:border-[var(--gold)]" aria-label={english ? "Switch to Arabic" : "التبديل إلى الإنجليزية"}>{english ? "العربية" : "EN"}</button>
          <a href="/request" className="group flex items-center gap-3 text-xs font-semibold text-[var(--sand)] sm:text-sm">
            <span className="hidden sm:inline">احجز استشارتك</span>
            <span className="grid size-10 place-items-center border border-[var(--gold)]/65 bg-black/20 text-base transition-all group-hover:bg-[var(--gold)] group-hover:text-[var(--ink)]">↙</span>
          </a>
          <button
            type="button"
            className="grid size-10 place-items-center border border-white/20 bg-black/20 text-[var(--sand)] transition-colors hover:border-[var(--gold)] xl:hidden"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={isMenuOpen ? "إغلاق القائمة" : "فتح القائمة"}
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <span className="flex w-4 flex-col gap-1.5" aria-hidden="true">
              <span className={`h-px w-full bg-current transition-transform ${isMenuOpen ? "translate-y-[3.5px] rotate-45" : ""}`} />
              <span className={`h-px w-full bg-current transition-opacity ${isMenuOpen ? "opacity-0" : ""}`} />
              <span className={`h-px w-full bg-current transition-transform ${isMenuOpen ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>

        <div
          id="mobile-navigation"
          className={`absolute left-0 right-0 top-[calc(100%+0.75rem)] border border-[var(--gold)]/25 bg-[rgba(8,12,20,.98)] p-3 shadow-2xl backdrop-blur-xl transition-all duration-200 xl:hidden ${isMenuOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"}`}
        >
          <div className="grid gap-1">
            {navigationItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-4 py-3 text-sm text-white/80 transition-colors hover:bg-white/5 hover:text-[var(--sand)]"
                onClick={closeMenu}
              >
                {item.label}
              </a>
            ))}
            <a
              href="/request"
              className="mt-2 bg-[var(--gold)] px-4 py-3 text-center text-sm font-semibold text-[var(--ink)]"
              onClick={closeMenu}
            >
              احجز استشارتك
            </a>
            <button type="button" onClick={() => { toggleLanguage(); closeMenu(); }} className="mt-1 border border-white/20 px-4 py-3 text-sm text-[var(--sand)]">{english ? "العربية" : "English"}</button>
          </div>
        </div>
      </nav>
    </header>
  );
}
