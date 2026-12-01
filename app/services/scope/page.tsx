import Link from "next/link";

const scopes = [
  { title: "1. استشارة قانونية هاتفية", scope: "جلسة شفهية لموضوع محدد، والإجابة عن الاستفسارات وتوضيح الخيارات النظامية.", excluded: "مراجعة المستندات، إعداد الرأي المكتوب، صياغة المذكرات والتمثيل القانوني." },
  { title: "2. استشارة قانونية مرئية عن بُعد", scope: "جلسة مرئية لموضوع محدد والإجابة عن الاستفسارات وتوضيح الإجراءات المتاحة.", excluded: "الدراسة التفصيلية للمستندات، إعداد التقارير والعقود والمذكرات والتمثيل القانوني." },
  { title: "3. استشارة قانونية حضورية", scope: "جلسة حضورية لمناقشة الوقائع وتوضيح الموقف الأولي وتقديم التوصيات شفهياً.", excluded: "الدراسة التفصيلية للقضايا والمستندات وإعداد التقارير والمذكرات والعقود والتمثيل القانوني." },
  { title: "4. دراسة قضية أو موضوع قانوني", scope: "دراسة الوقائع والمستندات المتفق عليها وتحليل الأنظمة والمخاطر وإعداد تقرير بالنتائج والتوصيات.", excluded: "الترافع وحضور الجلسات ورفع الدعاوى وتقديم الطلبات ومتابعة الإجراءات." },
  { title: "5. مراجعة عقد أو مستند قانوني", scope: "مراجعة مستند واحد حتى [عدد الصفحات] صفحة، وبيان المخاطر واقتراح تعديلات.", excluded: "إعداد عقد جديد ومراجعة مستندات إضافية والتفاوض والتمثيل عند التوقيع." },
  { title: "6. رأي قانوني مكتوب", scope: "تحليل سؤال محدد والرجوع للأنظمة ذات الصلة وإعداد رد مكتوب بالتوصيات المناسبة.", excluded: "دراسة ملفات موسعة ومراجعة مستندات متعددة وإعداد المذكرات والتمثيل القانوني." },
  { title: "7. صياغة مذكرة قانونية", scope: "إعداد مذكرة واحدة وتنظيم الوقائع والنقاط القانونية والاستناد إلى الأنظمة ذات الصلة.", excluded: "تقديم المذكرة للجهة المختصة وحضور الجلسات والترافع ومتابعة القضية." },
  { title: "8. صياغة خطاب أو إنذار قانوني", scope: "إعداد خطاب واحد يتضمن الوقائع والمطالب والحقوق ذات الصلة.", excluded: "الإرسال نيابة عن العميل والتبليغ الرسمي والتواصل مع الطرف الآخر ومتابعة المطالبات." },
  { title: "9. صياغة عقد أو اتفاقية", scope: "صياغة عقد واحد وفق النوع والحجم المتفق عليهما، وتحديد الحقوق والالتزامات والمسؤوليات.", excluded: "التفاوض وإعداد اتفاقيات إضافية والتمثيل عند التوقيع والتوثيق أو التسجيل." },
];

export default function ServiceScopePage() {
  return (
    <main className="min-h-svh bg-[var(--paper)] px-5 py-14 text-[var(--ink)] sm:px-8 lg:px-14 lg:py-20" dir="rtl">
      <article className="mx-auto max-w-5xl">
        <Link href="/#services" className="text-sm font-semibold text-[var(--bronze)] underline underline-offset-8">العودة إلى الخدمات</Link>
        <p className="mt-14 text-sm font-semibold tracking-[0.18em] text-[var(--bronze)]">السياسات والأحكام</p>
        <h1 className="mt-5 text-[clamp(3rem,7vw,6.5rem)] font-light leading-[1.04] tracking-[-0.045em]">نطاق الخدمات القانونية.</h1>
        <p className="mt-8 max-w-3xl text-lg leading-9 text-[var(--ink)]/70">توضح هذه الصفحة الأعمال المشمولة في كل خدمة والأعمال التي تتطلب اتفاقاً مستقلاً. يحدد وصف الخدمة وعرض السعر المعتمد النطاق النهائي قبل الدفع.</p>

        <div className="mt-14 divide-y divide-[var(--ink)]/15 border-y border-[var(--ink)]/15">
          {scopes.map((service) => (
            <section key={service.title} className="grid gap-6 py-9 md:grid-cols-[.62fr_1.38fr]">
              <h2 className="text-2xl font-light leading-snug">{service.title}</h2>
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <p className="text-sm font-semibold text-[var(--bronze)]">نطاق الخدمة</p>
                  <p className="mt-3 leading-8 text-[var(--ink)]/75">{service.scope}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-[var(--bronze)]">أعمال تُطلب باتفاق مستقل</p>
                  <p className="mt-3 leading-8 text-[var(--ink)]/75">{service.excluded}</p>
                </div>
              </div>
            </section>
          ))}
        </div>

        <aside className="mt-10 border border-[var(--bronze)]/45 bg-[var(--sand)]/20 p-7 leading-8 text-[var(--ink)]/75">
          تخضع زيادة حجم المستندات أو تغيير الوقائع أو إضافة متطلبات جديدة لتحديد نطاق وتكلفة ومدة مستقلة بعد موافقة العميل.
        </aside>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/legal/terms" className="inline-flex border border-[var(--ink)]/60 px-7 py-4 text-sm font-semibold transition-colors hover:bg-[var(--ink)] hover:text-[var(--ivory)]">الشروط والأحكام</Link>
          <Link href="/request" className="inline-flex bg-[var(--ink)] px-7 py-4 text-sm font-semibold text-[var(--ivory)] transition-colors hover:bg-[var(--bronze)]">اطلب خدمة قانونية</Link>
        </div>
      </article>
    </main>
  );
}
