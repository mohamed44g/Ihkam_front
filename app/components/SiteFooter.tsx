import Link from "next/link";

const quickLinks = [
  { label: "الرئيسية", href: "/#top" },
  { label: "من نحن", href: "/#about" },
  { label: "الخدمات القانونية", href: "/#services" },
  { label: "الأسئلة الشائعة", href: "/#faq" },
  { label: "تواصل معنا", href: "/#contact" },
  { label: "دخول العميل", href: "/login" },
];

const policyLinks = [
  { label: "الشروط والأحكام", href: "/legal/terms" },
  { label: "نطاق الخدمات القانونية", href: "/services/scope" },
  { label: "سياسة الخصوصية", href: "/legal/privacy" },
  { label: "سياسة الإلغاء والاسترداد", href: "/legal/cancellation" },
  { label: "سياسة تنفيذ وتسليم الخدمات", href: "/legal/delivery" },
  { label: "الشكاوى والمقترحات", href: "/legal/complaints" },
];

const linkClassName =
  "text-base leading-7 text-[var(--ivory)]/65 transition-colors hover:text-[var(--gold)]";

export default function SiteFooter() {
  return (
    <footer className="bg-[var(--ink)] px-5 pb-7 pt-16 text-[var(--ivory)] sm:px-8 lg:px-14 lg:pt-20">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-12 border-b border-[var(--ivory)]/15 pb-14 lg:grid-cols-[1.25fr_.75fr_1fr_1fr]">
          <section aria-labelledby="footer-company-title">
            <p className="text-sm font-semibold tracking-[0.18em] text-[var(--gold)]">إحكام القانون</p>
            <h2 id="footer-company-title" className="mt-5 text-2xl font-light leading-snug">
              شركة إحكام القانون للمحاماة
            </h2>
            <p className="mt-5 max-w-sm text-base leading-8 text-[var(--ivory)]/65">
              خدمات المحاماة والاستشارات القانونية للأفراد والشركات، تشمل الاستشارات ودراسة القضايا ومراجعة العقود وصياغة المستندات وفق الأنظمة السعودية.
            </p>
          </section>

          <nav aria-label="روابط سريعة">
            <h2 className="text-sm font-semibold tracking-[0.16em] text-[var(--gold)]">روابط سريعة</h2>
            <ul className="mt-5 space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClassName}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="السياسات والأحكام">
            <h2 className="text-sm font-semibold tracking-[0.16em] text-[var(--gold)]">السياسات والأحكام</h2>
            <ul className="mt-5 space-y-2">
              {policyLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClassName}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <section aria-labelledby="footer-contact-title">
            <h2 id="footer-contact-title" className="text-sm font-semibold tracking-[0.16em] text-[var(--gold)]">
              تواصل معنا
            </h2>
            <address className="mt-5 not-italic text-base leading-8 text-[var(--ivory)]/65">
              <p>المملكة العربية السعودية، جدة، حي أبرق الرغامة.</p>
              <a href="tel:+966558007772" dir="ltr" className="mt-2 block w-fit transition-colors hover:text-[var(--gold)]">
                +966 55 800 7772
              </a>
              <a href="mailto:info@ihkam.com.sa" dir="ltr" className="mt-2 block w-fit transition-colors hover:text-[var(--gold)]">
                info@ihkam.com.sa
              </a>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Abruq%20Ar%20Rughamah%2C%20Jeddah"
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex border-b border-[var(--gold)] pb-1 text-sm font-semibold text-[var(--gold)]"
              >
                رابط خرائط جوجل
              </a>
            </address>
          </section>
        </div>

        <section aria-labelledby="official-data-title" className="grid gap-8 border-b border-[var(--ivory)]/15 py-10 md:grid-cols-2 xl:grid-cols-4">
          <div className="xl:col-span-2">
            <h2 id="official-data-title" className="text-sm font-semibold tracking-[0.16em] text-[var(--gold)]">البيانات الرسمية</h2>
            <p className="mt-4 max-w-xl text-base leading-8 text-[var(--ivory)]/65">شركة إحكام القانون للمحاماة والاستشارات القانونية.</p>
          </div>
          <dl className="space-y-2 text-sm leading-7 text-[var(--ivory)]/65">
            <div><dt className="inline font-semibold text-[var(--ivory)]">الرقم الموحد: </dt><dd dir="ltr" className="inline">7055406628</dd></div>
            <div><dt className="inline font-semibold text-[var(--ivory)]">السجل التجاري: </dt><dd className="inline">يُضاف عند توفره.</dd></div>
          </dl>
          <dl className="space-y-2 text-sm leading-7 text-[var(--ivory)]/65">
            <div><dt className="inline font-semibold text-[var(--ivory)]">الترخيص والجهة المرخصة: </dt><dd className="inline">تُضاف بعد اعتماد البيانات.</dd></div>
            <div><dt className="inline font-semibold text-[var(--ivory)]">الرقم الضريبي: </dt><dd className="inline">يُضاف عند انطباقه.</dd></div>
          </dl>
        </section>

        <div className="flex flex-col gap-4 py-7 text-sm leading-7 text-[var(--ivory)]/55 sm:flex-row sm:items-center sm:justify-between">
          <p>جميع الحقوق محفوظة © 2026 شركة إحكام القانون للمحاماة والاستشارات القانونية.</p>
          <p>تظهر شعارات وسائل الدفع بعد تفعيل الوسائل رسمياً.</p>
        </div>
      </div>

      <a
        href="https://wa.me/966558007772"
        target="_blank"
        rel="noreferrer"
        aria-label="تواصل عبر واتساب"
        className="fixed bottom-5 left-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-[var(--ink)] shadow-xl shadow-black/25 transition-transform hover:scale-105 md:hidden"
      >
        <svg viewBox="0 0 32 32" width="27" height="27" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M26 15.5a10 10 0 0 1-14.8 8.8L6 26l1.8-5A10 10 0 1 1 26 15.5Z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M12.2 11.4c.3-.8.6-.8 1-.8h.5c.2 0 .5.1.6.5l1.1 2.6c.1.3.1.5-.1.8l-.8 1c-.2.2-.3.4-.1.7.4.7 1 1.4 1.8 2.1.9.8 1.8 1.4 2.8 1.8.3.1.5.1.7-.1l1-1.2c.2-.2.4-.3.7-.2l2.4 1.1c.4.2.5.4.5.6v.5c0 .5-.3 1-.8 1.3-.5.3-1.2.5-2 .3-1.1-.2-2.8-.9-4.8-2.7-1.6-1.4-2.9-3.2-3.7-5.2-.3-.8-.3-1.5-.1-2.2Z" />
        </svg>
      </a>
    </footer>
  );
}
