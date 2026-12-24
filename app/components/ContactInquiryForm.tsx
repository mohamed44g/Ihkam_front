"use client";

import { FormEvent, useState } from "react";

export default function ContactInquiryForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitted(true);
  }

  if (isSubmitted) {
    return (
      <div className="border-t border-[var(--bronze)]/40 py-8" role="status" aria-live="polite">
        <p className="text-sm font-semibold tracking-[0.18em] text-[var(--bronze)]">تم الاستلام</p>
        <h3 className="mt-5 text-3xl font-light leading-snug text-[var(--ink)]">شكراً لتواصلك مع شركة إحكام القانون للمحاماة.</h3>
        <p className="mt-5 max-w-xl leading-8 text-[var(--ink)]/65">تم استلام رسالتك بنجاح، وسيتواصل معك فريقنا خلال ساعات العمل.</p>
        <button
          type="button"
          onClick={() => setIsSubmitted(false)}
          className="mt-8 border-b border-[var(--bronze)] px-0 py-3 text-sm font-semibold text-[var(--ink)] transition-colors hover:text-[var(--bronze)]"
        >
          إرسال استفسار آخر
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="border-t border-[var(--ink)]/20 pt-7 sm:pt-10">
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="grid gap-3 text-sm font-medium text-[var(--ink)]">
          الاسم الكامل
          <input required name="fullName" autoComplete="name" className="h-12 border-b border-[var(--ink)]/25 bg-transparent px-0 text-base text-[var(--ink)] outline-none transition-colors placeholder:text-[var(--ink)]/35 focus:border-[var(--bronze)]" placeholder="الاسم الكامل" />
        </label>
        <label className="grid gap-3 text-sm font-medium text-[var(--ink)]">
          رقم الجوال
          <input required name="phone" type="tel" autoComplete="tel" dir="ltr" className="h-12 border-b border-[var(--ink)]/25 bg-transparent px-0 text-left text-base text-[var(--ink)] outline-none transition-colors placeholder:text-[var(--ink)]/35 focus:border-[var(--bronze)]" placeholder="+966 5X XXX XXXX" />
        </label>
        <label className="grid gap-3 text-sm font-medium text-[var(--ink)]">
          البريد الإلكتروني
          <input required name="email" type="email" autoComplete="email" dir="ltr" className="h-12 border-b border-[var(--ink)]/25 bg-transparent px-0 text-left text-base text-[var(--ink)] outline-none transition-colors placeholder:text-[var(--ink)]/35 focus:border-[var(--bronze)]" placeholder="name@example.com" />
        </label>
        <label className="grid gap-3 text-sm font-medium text-[var(--ink)]">
          موضوع الاستفسار
          <input required name="subject" className="h-12 border-b border-[var(--ink)]/25 bg-transparent px-0 text-base text-[var(--ink)] outline-none transition-colors placeholder:text-[var(--ink)]/35 focus:border-[var(--bronze)]" placeholder="موضوع الرسالة" />
        </label>
      </div>

      <label className="mt-7 grid gap-3 text-sm font-medium text-[var(--ink)]">
        تفاصيل الرسالة
        <textarea required name="message" rows={5} className="resize-y border-b border-[var(--ink)]/25 bg-transparent px-0 py-3 text-base leading-8 text-[var(--ink)] outline-none transition-colors placeholder:text-[var(--ink)]/35 focus:border-[var(--bronze)]" placeholder="كيف يمكننا مساعدتك؟" />
      </label>

      <label className="mt-7 flex cursor-pointer items-start gap-3 text-sm leading-7 text-[var(--ink)]/65">
        <input required type="checkbox" className="mt-1 h-4 w-4 accent-[var(--bronze)]" />
        <span>اطلعت على سياسة الخصوصية وأوافق على استخدام بياناتي للتواصل بشأن هذا الاستفسار.</span>
      </label>

      <button type="submit" className="mt-8 inline-flex border-b border-[var(--bronze)] px-0 py-3 text-sm font-semibold text-[var(--ink)] transition-colors hover:text-[var(--bronze)]">
        إرسال الاستفسار
      </button>
    </form>
  );
}
