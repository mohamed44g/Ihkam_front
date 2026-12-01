# تقرير تأمين مشروع إحكام

تاريخ المراجعة: 24 نوفمبر 2026  
النطاق: واجهة Next.js، واجهة NestJS API، PostgreSQL، وتدفقات الحسابات والطلبات والإدارة المنفذة حالياً.

> هذا التقرير لا يمنح ضماناً بأن النظام «آمن 100%». الحالة **تم واختُبر** تعني أن الحماية موجودة واختُبرت في الكود الحالي. الحالة **جزئي** تعني أن جزءاً تطبيقياً عولج، لكن الإغلاق الكامل يعتمد على البنية التحتية أو مزود خارجي أو ميزة لم تنفذ بعد.

## القائمة الأولى: الثغرات المحتملة وحالتها

### OWASP Top 10:2025

| الفئة | أمثلة الخطر في إحكام | الحالة الحالية |
| --- | --- | --- |
| A01 Broken Access Control | IDOR/BOLA، دخول العميل للوحة الإدارة، تعديل موارد لا يملكها | **تم واختُبر في المسارات المنفذة**: ربط الطلبات أصبح بـ`user_id` من الجلسة وليس بالبريد المرسل، وكل إدارة تتطلب دور `admin`. نحتاج صلاحيات أدق إذا فُعّلت أدوار staff/lawyer بمهام مختلفة. |
| A02 Security Misconfiguration | Swagger في الإنتاج، CORS مفتوح، headers ناقصة، body غير محدود، أخطاء تعرض تفاصيل | **تم تطبيقياً**: Swagger للتطوير فقط، CORS allowlist، حدود body، security headers، وإخفاء `X-Powered-By`. **متبقي إنتاجياً**: ضبط TLS وreverse proxy وfirewall وبيئة الأسرار. |
| A03 Software Supply Chain Failures | مكتبات مصابة/قديمة، dependency confusion، CI غير محمي | **جزئي**: lockfiles موجودة و`npm audit --omit=dev` = صفر ثغرات في المشروعين. متبقي: فحص CI مستمر، SBOM، تحديثات آلية، وتثبيت صلاحيات نشر الحزم. |
| A04 Cryptographic Failures | token قابل للسرقة، تخزين سري ضعيف، HTTP، نسخ احتياطية غير مشفرة | **تم في التطبيق**: جلسات عشوائية 256-bit، لا يُخزن إلا SHA-256 لها، وكلمات المرور بـscrypt وسalt. **متبقي إنتاجياً**: HTTPS إلزامي، SSL لـPostgreSQL، تشفير النسخ الاحتياطية وإدارة الأسرار. |
| A05 Injection | SQLi، XSS، command/template injection، إدخال أنواع تسبب أخطاء | **تم للمسارات الحالية**: SQL parameterized، React escaping، لا `eval` أو shell execution، تحقق runtime وأطوال قصوى. CSP موجودة لكن `unsafe-inline` ما زالت مستخدمة؛ strict nonce CSP تحسين لاحق. |
| A06 Insecure Design | ربط الطلب بالبريد، قبول السعر من العميل، رفع ملف قبل conflict check، سباقات الدفع | **تمت أهم قواعد الطلب**: السعر واسم الخدمة snapshot من DB، لا يقبل مبلغاً من العميل، ورفع الملفات الحساسة غير متاح قبل المراجعة. **متبقي**: تصميم الدفع والرفع النهائي واختبارات abuse cases. |
| A07 Authentication Failures | brute force، enumeration، OTP replay، session theft/fixation، دخول قبل التحقق | **تم واختُبر بدرجة قوية**: HttpOnly server sessions، lockout، rate limit، رسائل عامة، مقارنة ثابتة الزمن، OTP أحادي الاستخدام وحد محاولات، ومنع login قبل التحقق. **متبقي**: MFA إلزامي للأدمن، password reset آمن، وسياسة جلسات متزامنة. |
| A08 Software or Data Integrity Failures | webhook مزور/مكرر، build artifact غير موثوق، تحديث غير موقع | **جزئي**: audit logs وقيود DB وlockfiles. متبقي جوهري قبل الدفع: توقيع webhook، idempotency، raw body، وربط المبلغ ببيانات الطلب في الخادم. |
| A09 Security Logging & Alerting Failures | لا سجل لمحاولات الدخول أو تغييرات الإدارة، لا تنبيه للهجمات | **جزئي**: `auth_security_events` لمحاولات الدخول والقفل وOTP والخروج، و`admin_audit_logs` لتغييرات الإدارة. متبقي: SIEM/تنبيهات، retention، dashboard للحوادث وحماية السجلات خارج الخادم. |
| A10 Mishandling Exceptional Conditions | 500 من payload مشوه، rollback ناقص، resource exhaustion | **تم للمسارات المختبرة**: تحقق runtime، معاملات DB، body/rate limits، shutdown hooks واختبارات smoke. متبقي: exception filter موحد، tracing، واختبارات ضغط وفشل خدمات خارجية. |

### OWASP API Security Top 10:2023

| الخطر | الحالة/الحل |
| --- | --- |
| API1 BOLA | **تم**: ownership من session `user_id`؛ العميل لا يختار المالك. |
| API2 Broken Authentication | **تم بدرجة قوية**: جلسات server-side وlockout وOTP controls؛ MFA للأدمن متبقي. |
| API3 Broken Object Property Authorization | **تم للمسارات الحالية**: DTO allowlists ولا يتم تمرير body مباشرة للاستعلام. |
| API4 Unrestricted Resource Consumption | **جزئي**: body limits وrate limits وحدود قوائم/نصوص؛ يلزم Redis أو API gateway عند تعدد النسخ واختبار حمل. |
| API5 Broken Function Authorization | **تم واختُبر**: endpoints الإدارة تتطلب admin، وعميل الاختبار يحصل على 403. |
| API6 Sensitive Business Flows | **جزئي**: intake محدود ومراجعة تعارض المصالح؛ يلزم anti-automation أدق عند تفعيل الدفع والرسائل والملفات. |
| API7 SSRF | **غير معرض حالياً** لأنه لا يوجد server-side URL fetch. عند إضافته يجب allowlist ومنع private IP/DNS rebinding. |
| API8 Security Misconfiguration | **تم تطبيقياً/متبقي نشر** كما في A02. |
| API9 Improper Inventory Management | **جزئي**: prefix `/api/v1` وعقد API وSwagger dev-only. يلزم retirement policy وجرد بيئات production/staging. |
| API10 Unsafe Consumption of APIs | **لم يبدأ**: قبل SMS/payment يجب timeouts، schema validation، signature verification، وعدم الثقة في رد المزود. |

### قائمة أوسع للمخاطر المحتملة

هذه ليست أسماء CVEs ثابتة؛ هي عائلات المخاطر التي يجب استمرار اختبارها مع كل ميزة جديدة:

1. **الحقن:** SQL/NoSQL/OS command/LDAP/template/header/email/log injection، وHTTP parameter pollution.
2. **XSS:** stored، reflected، DOM-based، وحقن روابط `javascript:` أو HTML من إعدادات الإدارة.
3. **الوصول:** IDOR/BOLA، BFLA، privilege escalation، mass assignment، insecure direct file access، وtenant isolation.
4. **المصادقة:** credential stuffing، brute force، enumeration، weak/default passwords، OTP replay، reset poisoning، MFA fatigue، SIM swap.
5. **الجلسات:** fixation، hijacking، token leak في URL/log/localStorage، عدم الإلغاء، cookies بلا Secure/HttpOnly/SameSite.
6. **المتصفح والبروتوكول:** CSRF، CORS، clickjacking، open redirect، CSP bypass، MIME sniffing، host-header injection، cache poisoning، request smuggling.
7. **الخادم:** SSRF، XXE، insecure deserialization، prototype pollution، path traversal، LFI/RFI، ReDoS، memory/CPU exhaustion.
8. **الملفات:** امتداد/MIME مزيف، malware، zip bomb، polyglot، overwrite، public bucket، metadata leak، وdownload بلا authorization.
9. **الدفع:** price tampering، webhook forgery/replay، duplicate charge، race conditions، ضعف idempotency، refund abuse، وعدم مطابقة العملة/المبلغ.
10. **منطق العمل:** تجاوز conflict check، طلب موعد ماضٍ، تغيير الخدمة بعد التسعير، إعادة استخدام العرض، abuse للكوبونات أو الحجز.
11. **البيانات والخصوصية:** PII في logs، over-fetching، retention غير محدد، نسخ احتياطية مكشوفة، exports غير محمية، ضعف deletion/access requests.
12. **التوريد والنشر:** dependency confusion، typosquatting، أسرار في Git/CI، Docker base image قديمة، صلاحيات cloud واسعة، artifact غير موقع.
13. **البنية التحتية:** TLS/DNS/firewall/SSH/DB exposure، لوحات إدارة عامة، default accounts، backups غير مختبرة، غياب WAF/monitoring.
14. **التوافر:** DDoS، bot abuse، connection pool exhaustion، oversized payload، pagination غير محدودة، وغياب circuit breakers.
15. **الأطراف الخارجية:** خرائط وSMS وبريد ودفع وتحليلات؛ تسرب بيانات أو callback غير موثق أو timeout/retry غير مضبوط.

## القائمة الثانية: ما تم حله وكيف تم التحقق

| الحماية المنفذة | كيف عولجت | دليل التحقق |
| --- | --- | --- |
| سرقة token من `localStorage` | استبدلت بجلسة opaque عشوائية في cookie `HttpOnly`, `SameSite=Strict` و`Secure` في الإنتاج؛ DB تحفظ hash فقط | HTTP smoke أثبت عدم وجود token في JSON ووجود خصائص cookie |
| session revocation | جدول `auth_sessions` و`revoked_at`، وlogout يلغي الجلسة في الخادم | HTTP وDB smoke أثبتا أن الجلسة الملغاة تعطي 401 |
| CSRF | double-submit cookie/header + فحص Origin للطلبات unsafe ذات الجلسة | logout بدون header يعطي 403 ومع header ينجح |
| CORS | allowlist من `CORS_ORIGIN` مع `credentials=true` ولا wildcard | HTTP smoke تحقق من origin وcredentials |
| BOLA/ربط الطلب بحساب آخر | أزيل البحث عن صاحب الطلب بالبريد؛ `user_id` يؤخذ فقط من الجلسة، وبريد الطلب يجب أن يطابق الحساب | مراجعة الكود وDB smoke |
| تجاوز صلاحية الإدارة | `requireAdmin` على كل admin endpoint؛ لا يكفي إخفاء الواجهة | عميل عادي على admin endpoint يحصل على 403 |
| brute force/credential stuffing | 10 محاولات auth لكل IP/15 دقيقة، وقفل حساب بعد 5 فشل/15 دقيقة | الكود، migration، security event logging |
| account enumeration | رسالة دخول عامة وdummy scrypt حتى للمستخدم غير الموجود | مراجعة مسار login |
| تجاوز OTP | OTP hash، صلاحية 10 دقائق، إلغاء القديم، حد 5 محاولات، consumed timestamp، logging في development فقط | migration ومسار verify؛ login قبل verification مرفوض |
| SQL injection | كل القيم غير الموثوقة تمر كـ`$1..$n` ولا تُدمج في SQL؛ القوائم الحساسة allowlist | بحث ومراجعة خدمات auth/admin/requests |
| malformed payload و500 | تحقق runtime للأنواع قبل `.trim()`، حدود أطوال، allowlists للحالات والأدوار، وقت موعد صالح | build/lint/tests وDB smoke |
| السعر القديم يتغير | حفظ اسم الخدمة والسعر والباقة كـsnapshot داخل الطلب | DB schema واختبارات إنشاء الطلبات |
| price tampering | الخادم يقرأ السعر من catalogue ولا يقبل amount/currency من العميل | service request service وعقد API |
| headers/clickjacking/MIME | CSP، frame-ancestors/X-Frame-Options، nosniff، referrer/permissions policies، HSTS production | HTTP smoke وNext/Nest config |
| resource exhaustion الأساسية | JSON 64KB، form 32KB، حدود نصوص وأطراف، rate limits، pool limits، cap لذاكرة rate buckets | main config وvalidation |
| تسرب Swagger | Swagger يعمل في development فقط | bootstrap config |
| auditability | سجل أحداث auth وسجل تغييرات admin مع actor/action/entity | migration وadmin service |
| supply-chain vulnerabilities المعروفة | تدقيق production dependencies | `npm audit --omit=dev`: صفر في frontend وصفر في backend بتاريخ التقرير |

## نتائج الاختبارات المنفذة

- Backend build: ناجح.
- Backend lint: ناجح.
- Backend tests: 1/1 ناجح.
- Database smoke: schema، catalogue، dashboard، كل قراءات الإدارة، كتابات إدارية داخل rollback، profile، وإلغاء الجلسة: ناجح.
- HTTP security smoke: opaque HttpOnly session، CSRF، CORS، RBAC، headers، revocation: ناجح.
- Frontend production build (Next.js 16.4.5): ناجح بعد وضع dynamic service params داخل `Suspense`.
- Frontend lint: ناجح.
- TypeScript `tsc --noEmit`: ناجح.
- Production dependency audit: صفر ثغرات معروفة في frontend وbackend وقت الاختبار.

## المتطلبات الإلزامية قبل الإنتاج

1. **P0 — النشر:** HTTPS فقط، reverse proxy مضبوط، `TRUST_PROXY` حسب البنية، HSTS بعد التأكد، PostgreSQL SSL، وقاعدة البيانات غير مكشوفة للعامة.
2. **P0 — الأسرار:** Secret manager، كلمات مرور مستقلة قوية، تدوير الأسرار، منع `.env` من Git وCI logs.
3. **P0 — الدفع:** لا يُفعّل قبل signature verification، raw webhook storage، idempotency، replay window، server-side amount/currency، وتسوية/استرداد auditable.
4. **P0 — الملفات:** private object storage، أسماء generated، content sniffing، size/type allowlist، antivirus/quarantine، signed short-lived downloads، authorization لكل ملف.
5. **P0 — حساب الإدارة:** MFA إلزامي، re-auth للعمليات الحساسة، وعدم مشاركة الحسابات. يفضل فصل أدوار admin/staff/lawyer بمصفوفة صلاحيات.
6. **P1 — التوسع:** نقل rate limiting إلى Redis/API gateway قبل أكثر من instance؛ limiter الحالي in-memory لكل نسخة.
7. **P1 — المراقبة:** alerts لمحاولات الدخول والقفل و5xx وwebhooks، SIEM أو log store منفصل، correlation IDs، وسياسة retention.
8. **P1 — استعادة الكوارث:** backup مشفر، صلاحيات منفصلة، restore drill موثق، RPO/RTO.
9. **P1 — SDLC:** SAST/DAST/dependency audit في CI، secret scanning، SBOM، مراجعة PR، واختبار اختراق قبل الإطلاق وبعد تغييرات الدفع/الرفع.
10. **P1 — الواجهة:** ترقية CSP إلى nonce/hash-based strict CSP لإزالة `unsafe-inline` حين تسمح بنية Next، ومراجعة أي third-party script قبل إضافته.
11. **P1 — ميزات غير مكتملة:** نموذج التواصل الحالي يجب ربطه endpoint حقيقي وآمن قبل اعتباره قناة استقبال؛ لا ينبغي إظهار نجاح وهمي في النسخة المنشورة.

## معيار إعادة المراجعة

تعاد المراجعة عند إضافة الدفع، رفع الملفات، SMS/email، password reset، مزود analytics، تغيير الاستضافة، أو إضافة دور/endpoint جديد. يفضل اعتماد OWASP ASVS 5.0 Level 2 كمعيار قبول للإطلاق، مع اختبار اختراق مستقل للوظائف المالية والمستندات القانونية الحساسة.
