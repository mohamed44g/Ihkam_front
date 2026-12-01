import Link from "next/link";

type PolicySection = {
  title: string;
  paragraphs: string[];
};

type LegalPolicyPageProps = {
  eyebrow: string;
  title: string;
  intro: string;
  sections: PolicySection[];
  action?: {
    label: string;
    href: string;
  };
};

export default function LegalPolicyPage({ eyebrow, title, intro, sections, action }: LegalPolicyPageProps) {
  return (
    <main className="min-h-svh bg-[var(--paper)] px-5 py-14 text-[var(--ink)] sm:px-8 lg:px-14 lg:py-20" dir="rtl">
      <article className="mx-auto max-w-4xl">
        <Link href="/#top" className="text-sm font-semibold text-[var(--bronze)] underline underline-offset-8">
          العودة إلى الرئيسية
        </Link>
        <p className="mt-14 text-sm font-semibold tracking-[0.18em] text-[var(--bronze)]">{eyebrow}</p>
        <h1 className="mt-5 text-[clamp(3rem,7vw,6.5rem)] font-light leading-[1.04] tracking-[-0.045em]">{title}</h1>
        <p className="mt-8 max-w-3xl text-lg leading-9 text-[var(--ink)]/70">{intro}</p>

        <div className="mt-14 divide-y divide-[var(--ink)]/15 border-y border-[var(--ink)]/15">
          {sections.map((section) => (
            <section key={section.title} className="py-9">
              <h2 className="text-2xl font-light leading-snug">{section.title}</h2>
              <div className="mt-4 space-y-4 leading-8 text-[var(--ink)]/75">
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          {action ? <a href={action.href} className="inline-flex bg-[var(--ink)] px-7 py-4 text-sm font-semibold text-[var(--ivory)] transition-colors hover:bg-[var(--bronze)]">{action.label}</a> : null}
          <Link href="/#contact" className="inline-flex border border-[var(--ink)]/60 px-7 py-4 text-sm font-semibold transition-colors hover:bg-[var(--ink)] hover:text-[var(--ivory)]">تواصل معنا</Link>
        </div>
      </article>
    </main>
  );
}
