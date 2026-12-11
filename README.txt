========================================
SASUKE WIRE — سورس الواجهة الكامل
========================================
المصدر: https:///
تاريخ السحب: 2026-12-08
الاستضافة: Cloudflare Pages

----------------------------------------
1) شنو موجود في الحزمة
----------------------------------------
index.html                  الصفحة الأصلية كما هي على السيرفر
style.css                   كل التنسيقات (35 KB)
app.js                      كل منطق الواجهة (26 KB)
turnstile.js                بوابة التحقق Cloudflare Turnstile
assets/sasuke-wire-logo.jpg       اللوجو الأصلي (160 KB)
src-beautified/             نفس الملفات بس منسّقة ومقروءة:
    index.beauty.html       (283 سطر)
    style.beauty.css        (1972 سطر)
    app.beauty.js           (845 سطر)
    turnstile.beauty.js     (156 سطر)
preview-mobile.png          صورة الصفحة على الجوال
preview-desktop.png         صورة الصفحة على الكمبيوتر
README.txt                  هذا الملف

النسخة نظيفة 100% — كل الملفات مسحوبة كما هي من السيرفر بدون أي تعديل
على المنطق. المسارات نسبية (style.css / app.js / assets/...)
فالمشروع يشتغل بأي مجلد.

----------------------------------------
2) التقنية المستخدمة
----------------------------------------
- HTML + CSS + JavaScript عادي (Vanilla) — ما فيه أي فريموورك،
  ولا Vite ولا React ولا Next.js، ولا يحتاج build خطوة واحدة.
- الخطوط من Google Fonts: Bungee / JetBrains Mono / Rubik / Cairo
- التحقق البشري: Cloudflare Turnstile
  sitekey: 0x4AAAAAAGbp3JNTb9KFdv8V
- دعم لغتين: عربي (RTL) + إنجليزي (LTR) — الترجمة داخل app.js في I18N
- الواجهة 3 تبويبات: الرئيسية / الميزات / الإعدادات
  + شاشة دخول (Login) بشعار + خانة مفتاح + زر لصق + زر تفعيل

شكل المفتاح:  ZX-XXXX-XXXX-XXXX   (بطول 19 حرف)

----------------------------------------
3) الباك اند (مهم)
----------------------------------------
كل الطلبات تروح لملف واحد على نفس الدومين:
    /api.php?action=...

كود السيرفر هذا مو موجود في الملفات — الملفات اللي عندك هي الواجهة
فقط. الباك اند يشتغل على السيرفر (غالباً Cloudflare Pages Function،
لأن pages.dev ما يشغّل PHP أصلاً — الاسم api.php مجرد تمويه).

الـ actions الموجودة في الكود:

1) POST  /api.php?action=verify_key
   body: { "key": "ZX-....", "device_id": "ZX_DEV_...",
           "device_label": "Android · Chrome · 430×900",
           "turnstile": "<token>" }
   يرجّع: { success, csrf, feature,
            key_data: { access_key, started_at, expires_at,
                        note, device_id, device_info } }

2) GET   /api.php?action=get_sub          (يحتاج هيدر X-CSRF-Token)
   يرجّع: { success, subscription_url, direct_url, expires_at, feature }
   مع  &fmt=uri  يرجّع روابط بصيغة base64 لعمل iOS

3) POST  /api.php?action=set_feature      (يحتاج X-CSRF-Token)
   body: { "feature": "aimbot" }   ← اتجاه واحد فقط، ما فيه إلغاء
   يرجّع: { success, feature }

4) POST  /api.php?action=reset_my_device
   body: { "key": "ZX-...." }
   يرجّع: { success }  أو  429  =  انتظر (rate limit)

رسائل الخطأ اللي ترجع من السيرفر (والواجهة تترجمها):
    "Invalid access key"              → مفتاح غير صحيح
    "Device limit reached"            → المفتاح مربوط بجهاز ثاني
    "Key disabled"                    → المفتاح معطل
    "Subscription expired"            → انتهى الاشتراك
    "Session expired"                 → الجلسة انتهت، أعد الدخول
    "Subscription is not configured"  → الإعداد ناقص على السيرفر

ردود حقيقية اختبرتها من السيرفر:
    GET  get_sub   بدون جلسة      → 401  {"success":false,"error":"Session expired"}
    POST verify_key بدون turnstile → 403 {"Verification failed, reload the page"}
    أي action غير معروف            → 404  {"success":false,"error":"Unknown action"}

الهيدرز اللي يرسلها السيرفر:
    content-security-policy مع script-src 'self' + challenges.cloudflare.com
    x-frame-options: DENY
    x-robots-tag: noindex, nofollow, noarchive
    cache-control: no-store

----------------------------------------
4) كيف تشتغل الواجهة داخلياً
----------------------------------------
- المفتاح + الجلسة تُخزّن في localStorage:
    sasukewire_access / sasukewire_csrf / sasukewire_device
    sasukewire_lang / sasukewire_expires / sasukewire_created / sasukewire_note
- الجهاز: أول زيارة ينتج معرّف عشوائي  ZX_DEV_ + 32 خانة هيكس
  (crypto.getRandomValues) ويُحفظ في localStorage + كوكي zx_dev
  ويُرسل للسيرفر مع كل تفعيل → ربط جهاز واحد فقط
- العدّاد: الوقت المتبقي = expires_at - الوقت الحالي،
  والنسبة للقوس = (المتبقي / (expires_at - started_at)) × 100
  القوس SVG مرسوم بالكود: 64 شرطة، زاوية 135° ومدى 270°
- زر "إضافة الاشتراك" يفتح تطبيق Happ:
    أندرويد: intent://crypt5/...#Intent;scheme=happ  ثم باقة com.happproxy
    iOS: happ://add/<direct_url>   (لأن Happ على iOS ما يفك crypt5)
- "تغيير الجهاز" يصفّر الربط (فيه rate limit 429)
- الميزات: aimbot / aimneck / espdrone (FEATURE_NAMES داخل app.js)

----------------------------------------
5) تشغيل محلي
----------------------------------------
داخل مجلد المشروع:

    python3 -m http.server 8000

وبعدين افتح:  http://localhost:8000

ملاحظة 1: بدون الباك اند ما تقدر تسجل دخول — الصفحة تفتح وتظهر كاملة
          لكن زر "تفعيل" يرجّع خطأ اتصال. هذا طبيعي.
ملاحظة 2: Turnstile مربوط بالدومين المسجّل، فعلى localhost يظهر
          "تعذر الاتصال بالموقع". على الدومين الرسمي يشتغل عادي.
ملاحظة 3: إذا فتحت index.html مباشرة بالدبل كليك تشتغل بعد،
          بس الأفضل سيرفر محلي.

----------------------------------------
6) وين تعدّل بسرعة
----------------------------------------
- النصوص والترجمة        → app.js  ← كائن I18N (ar / en)
- الألوان والثيم         → style.css  ← متغيرات CSS بالأعلى (:root)
- الميزات (أزرار)        → index.html  ← وسوم <article class="feature">
                            + FEATURE_NAMES داخل app.js
- رابط التيليجرام        → index.html  ← a#getKeyBtn  (حالياً t.me/ziiroxcheat)
- اللوجو                 → assets/sasuke-wire-logo.jpg (نفس الاسم = نفس المكان)

----------------------------------------
7) اللي مو موجود (لأنه على السيرفر)
----------------------------------------
- كود الباك اند api.php
- قاعدة البيانات ومفاتيح الترخيص
- منطق توليد روابط الاشتراك وتوقيعها
- منطق ربط الأجهزة على جهة السيرفر

أي شي ثاني بالمشروع موجود وكامل.
========================================


----------------------------------------
8) ملاحظات النشر على GitHub Pages
----------------------------------------
هذه الحزمة تحتوي على الواجهة الأمامية فقط. ملف api.php والباك اند
وقاعدة البيانات غير مرفقة في المصدر الأصلي. لذلك GitHub Pages يستطيع
عرض التصميم، لكنه لن يجعل تسجيل الدخول أو التفعيل يعملان وحدهما.
يلزم توفير API متوافق واستضافته على خادم يدعم الوظائف المطلوبة،
ثم ضبط عنوان API في app.js حسب عنوان الخادم.

تم تغيير الهوية إلى SASUKE WIRE واستبدال صورة الشعار بالصورة المرفقة
بعد قصّها لتناسب مكان الشعار، مع الحفاظ على بنية الواجهة الأساسية.
