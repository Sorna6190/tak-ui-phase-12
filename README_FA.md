<div dir="rtl" align="center">

# TAK HOLDING OS — فاز ۱۲: رابط هلدینگ با اتصال آزمایشی به API واقعی

رابط کاربری تک‌فایلی و بدون وابستگی برای هلدینگ صنعتی و بازرگانی تَک — پنل مرکزی، ۴ زیرمجموعه و ۳ برند — به‌همراه لایه اتصال فقط‌خواندنی به APIهای تأییدشدهٔ `TAK-SuperSite`.

[![Phase](https://img.shields.io/badge/phase-12%20(API%20pilot)-blue)](#) [![npm](https://img.shields.io/badge/npm-%40sorna6190%2Ftak--ui--phase--12-cb3837)](https://www.npmjs.com/package/@sorna6190/tak-ui-phase-12) [![Provenance](https://img.shields.io/badge/provenance-Sigstore%20%2B%20OIDC-blueviolet)](https://github.com/Sorna6190/tak-ui-phase-12/blob/main/.github/workflows/npm-publish.yml) [![License](https://img.shields.io/badge/use-restricted%20(internal)-orange)](#) [![Platform](https://img.shields.io/badge/platform-Windows%20%7C%20any%20OS%20with%20Node-green)](#) [![Deps](https://img.shields.io/badge/runtime%20deps-0-brightgreen)]()

</div>

---

## دموی آنلاین

🎉 **نسخهٔ نمایشی بدون نصب:** [https://sorna6190.github.io/tak-ui-phase-12/](https://sorna6190.github.io/tak-ui-phase-12/) — صفحهٔ ورودی دمو؛ از آنجا با «ورود به دموی کامل رابط» کل رابط در مرورگر باز می‌شود. بدون بک‌اند محلی، همهٔ ماژول‌ها فقط‌نمایشی‌اند.

---

## فهرست

- [این بسته چیست؟](#این-بسته-چیست)
- [قابلیت‌ها](#قابلیت‌ها)
- [ساختار پروژه](#ساختار-پروژه)
- [راه‌اندازی سریع](#راه‌اندازی-سریع)
- [اتصال به API و ورود](#اتصال-به-api-و-ورود)
- [راه‌اندازی از خط فرمان](#راه‌اندازی-از-خط-فرمان)
- [نکات امنیتی](#نکات-امنیتی)
- [محدودیت‌های این فاز](#محدودیت‌های-این-فاز)
- [سابقهٔ رفع باگ‌ها](#سابقه-رفع-باگها)
- [مستندات بیشتر](#مستندات-بیشتر)

## این بسته چیست؟

این بسته نسخهٔ دهم رابط TAK را حفظ می‌کند و یک لایه اتصال **فقط‌خواندنی** به APIهای تأییدشدهٔ `TAK-SuperSite` اضافه می‌کند.

> ⚠️ این بسته **سورس اصلی Frontend موجود در مخزن TAK نیست**؛ یک رابط مستقل/آزمایشی است که برای vertical slice اتصال آماده شده است.

ویژگی‌های فنی کلیدی:

- **تک‌فایلی**: کل رابط در `index.html` (~۸ مگابایت با تمام پنل‌ها و دارایی‌های درون‌خطی)
- **بدون وابستگی**: بدون build، بدون npm، بدون فریم‌ورک — فقط HTML/CSS/JS خام
- **فونت وزیرمتن**: تایپوگرافی فارسی با letter-spacing صفر
- **چهار زیرمجموعه** زیر یک سازمان مادر «هلدینگ صنعتی و بازرگانی تَک»

## قابلیت‌ها

### رابط محلی (بدون نیاز به API)
- پنل مرکزی هلدینگ و داشبوردهای ۴ زیرمجموعه (لیلایلند، آرشیا، بامزی، بیسکویت ۷۷۷)
- ماژول مدیریت سرنخ‌ها با نمای کلی، گردش کار، گزارش‌ها و تنظیمات
- جست‌وجوی جغرافیایی سرنخ‌ها (روی داده‌های مجاز موجود)
- پنل مرکز تماس و ماژول‌های نمایشی دیگر

### اتصال زنده به API (فاز ۱۲ — فقط خواندنی)
- بررسی `/health` و `/ready`
- ورود با حساب TAK از `POST /api/auth/login`
- تأیید هویت از `GET /api/auth/me`
- نمایش فهرست محصولات و دسته‌های ARSHIA از API واقعی
- نمایش KPI خلاصه و جست‌وجوی سرنخ‌های ذخیره‌شده از API واقعی Leads
- فیلتر سمت سرور و صفحه‌بندی محصولات/سرنخ‌ها

تمام فراخوانی‌های داده در این فاز `GET` هستند. تنها `POST` این فاز، ورود کاربر است. **هیچ رکورد کسب‌وکاری ایجاد/ویرایش/حذف نمی‌شود.**

## ساختار پروژه

```
TAK_UI_PHASE_12/
├── index.html                      ← کل رابط (تک‌فایل)
├── tak-api-integration.js          ← لایه اتصال زنده به API (ورود، KPI، سرنخ‌ها، کاتالوگ)
├── tak-api-config.example.js       ← نمونه کانفیگ؛ کپی کن به tak-api-config.js
├── serve-ui.mjs                    ← static server محلی (فقط loopback)
├── RUN_TAK_UI_PHASE_12.bat         ← راه‌انداز ویندوز (رابط)
├── OPEN_TAK_PANEL.bat              ← باز کردن مستقیم مرورگر
├── assets/                         ← تصاویر برندها و پنل‌ها (webp)
├── source-panels/                  ← خروجی‌های 3D مرجع پنل‌ها
├── SUPER_PROMPT_REFERENCES/        ← پرامپت‌های مرجع طراحی
└── *.md                            ← مستندات طراحی/تست/امنیت (فارسی)
```

## راه‌اندازی سریع

### پیش‌نیاز

- [Node.js](https://nodejs.org) نصب باشد (برای سرو کردن رابط).
- پروژهٔ `TAK-SuperSite` روی همین رایانه یا شبکه در دسترس باشد **(فقط برای اتصال زنده)**.
- API طبق تنظیمات واقعی پروژه روی `http://127.0.0.1:4001` اجرا شود؛ اگر پورت متفاوت است، آن را در پنجرهٔ اتصال رابط وارد کن.
- CORSِ API مبدأ `http://127.0.0.1:5180` را مجاز کرده باشد.
- حساب کاربری معتبر TAK در همان API وجود داشته باشد.

### نصب از طریق npm

پکیج روی [npmjs.org](https://www.npmjs.com/package/@sorna6190/tak-ui-phase-12) منتشر شده است — نصب رسمی و کوتاه‌ترین مسیر:

```bash
npm install @sorna6190/tak-ui-phase-12
```

سپس سرور رابط را اجرا کن:

```bash
npx tak-ui-phase-12        # → http://127.0.0.1:5180
```

> نسخهٔ فعلی: [`1.0.2`](https://www.npmjs.com/package/@sorna6190/tak-ui-phase-12/v/1.0.2). انتشار بعدی خودکار است — ورک‌فلوی [`.github/workflows/npm-publish.yml`](.github/workflows/npm-publish.yml) با هر تگ `v*` پکیج را روی npm منتشر می‌کند.

### انتشار خودکار با OIDC + Provenance (Sigstore)

از نسخهٔ ۱.۰.۲ به بعد، انتشار از طریق ورک‌فلوی GitHub Actions انجام می‌شود و هر نسخه **امضای زنجیرهٔ تأمین (provenance)** دارد:

- **OIDC (Trusted Publishing):** ورک‌فلو با دسترسی `permissions: id-token: write` هویت خود را به npm معرفی می‌کند — امضای provenance با هویت runner صادر می‌شود و حتی با انقضای توکن هم اعتبار امضا باقی می‌ماند.
- **`npm publish --provenance`:** هر نسخه یک گواهی‌نامهٔ Sigstore می‌گیرد که منبع (repo، commit و ورک‌فلو) را ثبت می‌کند؛ در صفحهٔ npm با نشان «Published via GitHub Actions» و لینک [transparency log](https://search.sigstore.dev/) نمایش داده می‌شود.
- **`NPM_TOKEN`:** توکن granular فقط برای احراز هویت publish لازم است (انقضا: ۲۰۲۶-۰۳-۳۱). بدون آن، ورک‌فلو با warning از publish عبور می‌کند.

**نصب جایگزین بدون registry** (اگر npm در دسترس نیست) — فایل `.tgz` روی [Releases](https://github.com/Sorna6190/tak-ui-phase-12/releases/tag/v1.0.2) موجود است:

```bash
npm install https://github.com/Sorna6190/tak-ui-phase-12/releases/download/v1.0.2/sorna6190-tak-ui-phase-12-1.0.2.tgz
```

### اجرای رابط

۱. این مخزن را clone کن (یا از روش npm بالا استفاده کن):

```bash
git clone https://github.com/Sorna6190/tak-ui-phase-12.git
cd tak-ui-phase-12
```

۲. فایل `RUN_TAK_UI_PHASE_12.bat` را اجرا کن (یا `node serve-ui.mjs`).

۳. رابط در `http://127.0.0.1:5180/` باز می‌شود.

این اسکریپت فقط فایل‌های ثابت رابط را روی loopback سرو می‌کند؛ API یا دیتابیس را اجرا/تغییر نمی‌دهد.

### اجرای API (برای اتصال زنده)

در پنجرهٔ جداگانه، وارد پوشهٔ واقعی `TAK-SuperSite` شو و با دستور رسمی همان پروژه API را اجرا کن (طبق README آن، `npm start` یا فایل راه‌انداز موجود). قبل از اجرا، `.env` و وضعیت دیتابیس را طبق فرایند عملیاتی خودت بررسی کن. از دیتابیس production برای آزمایش اولیه استفاده نکن؛ staging ترجیح دارد.

## اتصال به API و ورود

۱. در هدر پنل **«اتصال به بک‌اند»** را باز کن.

۲. آدرس API را بررسی کن. مقدار پیش‌فرض `http://127.0.0.1:4001` است.

۳. **«بررسی سلامت سرور»** را بزن. باید health و readiness موفق باشند.

۴. با شمارهٔ تلفن و گذرواژهٔ حساب TAK وارد شو. از اعتبارنامهٔ Lililand CRM استفاده نکن؛ احراز هویت این دو سرویس مستقل است.

۵. پس از ورود:
   - وارد **«مدیریت برندها»** و برند ARSHIA شو.
   - تب **«فهرست و سوابق»** را باز کن تا کاتالوگ واقعی ARSHIA خوانده شود.
   - وارد **«هوش جغرافیایی»** شو تا KPI و فهرست سرنخ‌های قابل مشاهده از API خوانده شوند.

۶. با دکمهٔ **«خروج امن»** توکن از حافظهٔ همان صفحه پاک می‌شود.

## راه‌اندازی از خط فرمان

```bash
# فقط رابط
node serve-ui.mjs            # → http://127.0.0.1:5180

# بررسی سلامت رابط
curl -s -o /dev/null -w "%{http_code}\n" http://127.0.0.1:5180/
```

اسکریپت `serve-ui.mjs` عمداً فقط روی `127.0.0.1` گوش می‌دهد و مسیرهای خارج از پوشهٔ بسته را سرو نمی‌کند.

## نکات امنیتی

- توکن در حافظهٔ جاوااسکریپت است و در localStorage/sessionStorage ذخیره نمی‌شود؛ با reload پاک می‌شود.
- رمز فقط برای درخواست ورود ارسال می‌شود و پس از ورود فیلد رمز پاک می‌شود.
- این رابط فقط به `localhost/127.0.0.1` با HTTP اجازه می‌دهد؛ برای سرور راه دور HTTPS لازم است.
- به‌هیچ‌وجه مقدار `JWT_SECRET`، `DATABASE_URL`، رمز DB، SIP، AMI یا ARI را وارد پنل نکن.
- از حساب محدودشدهٔ staging استفاده کن.
- اگر CORS خطا داد، allow-list را در backend بررسی کن؛ برای پیش‌فرض، مبدأ `http://127.0.0.1:5180` مورد انتظار است.
- توکن TAK به Lililand CRM منتقل نمی‌شود.
- فایل `tak-api-config.js` (در صورت ساخت) در `.gitignore` است و هرگز کامیت نمی‌شود.

## محدودیت‌های این فاز

- اتصال کامل هلدینگ یا چهار برند در این فاز انجام نشده است.
- APIهای تأییدنشدهٔ CRM مشترک، فروش یکپارچه، مالی، HR، تولید و انبار متصل نشده‌اند.
- جست‌وجوی جغرافیایی روی داده‌های مجاز موجود است، نه جست‌وجوی زندهٔ اینترنتی.
- مرکز تلفن عملیاتی، PBX، SIP media، فایل صوتی و transcript در این فاز متصل نیست.
- هیچ migration، schema change، backend code change، PBX change یا deployment انجام نشده است.

## سابقهٔ رفع باگ‌ها

### ۲۰۲۶-۱۲-۳۰ — توقف کامل رندرر (Renderer hang) در workspace سرنخ‌ها

**مشکل:** کلیک روی «مدیریت سرنخ‌ها»، رندرر کروم را در حلقهٔ بی‌نهایت گیر می‌انداخت (هزاران ثانیه CPU). علت: `MutationObserver` روی `#wsMain` هر تغییری را به `renderCurrentLiveScreen()` می‌فرستاد و آن تابع **بدون شرط** `recTab.textContent` را بازنویسی می‌کرد؛ جایگزینی گرهٔ متن خودش یک Mutation جدید می‌ساخت و observer دوباره فعال می‌شد.

**رفع:** برچسب فقط وقتی واقعاً تغییر کرده باشد نوشته می‌شود:

```js
if (recTab.textContent !== recLabel) recTab.textContent = recLabel;
```

**راستی‌آزمایی:** باز شدن workspace بدون هنگ، ۵ بار سوئیچ سریع نمای کلی↔فهرست سرنخ‌ها با پاسخ‌گویی کامل رندرر.

## مستندات بیشتر

| فایل | محتوا |
|---|---|
|  | صفحهٔ ورودی دموی GitHub Pages |
| `START_HERE_FA.md` | نقطهٔ شروع و نمای کلی بسته |
| `API_DATA_MAPPING_ACTUAL_FA.md` | مسیرها و فیلدهای واقعی استفاده‌شده |
| `API_DATA_MAPPING_TEMPLATE_FA.md` | قالب نگاشت برای APIهای بعدی |
| `API_GAP_REGISTER_FA.md` | شکاف‌های ثبت‌شدهٔ API |
| `BACKEND_INTEGRATION_READINESS_FA.md` | آمادگی اتصال بک‌اند |
| `SECURITY_AND_SCOPE_FA.md` | مرز امنیتی و وضعیت قابلیت‌ها |
| `DESIGN_SPEC_FA.md` | مشخصات طراحی |
| `TYPOGRAPHY_TOKENS_FA.md` | توکن‌های تایپوگرافی (وزیرمتن) |
| `TEST_REPORT_FA.md` | گزارش تست |
| `BUILD_REPORT_FA.md` | گزارش ساخت |
| `CHANGELOG_FA.md` | تاریخچهٔ تغییرات بسته |
| `VERTICAL_SLICE_ACCEPTANCE_FA.md` | پذیرش vertical slice |
| `ASSET_MANIFEST_FA.md` | فهرست دارایی‌ها |

---

<div dir="rtl" align="center">

**مخزن‌های مرتبط:** [lililand-holding-os](https://github.com/Sorna6190/lililand-holding-os) (ریپوی اصلی) · بک‌اند: `TAK-SuperSite` (محلی)

هلدینگ صنعتی و بازرگانی تَک — استفادهٔ داخلی؛ انتشار مجدد نیازمند اجازه است.

</div>
