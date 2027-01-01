# نگاشت API واقعی — فاز ۱۲ اتصال فقط‌خواندنی

**مبنای قرارداد:** سورس `TAK-SuperSite/services/api.mjs`، `auth.mjs`، `arshia/router.mjs` و `leads/router.mjs` از آرشیو پروژه مورخ ۲۹ دسامبر ۲۰۲۶. مسیرها و فیلدهای این سند از کد خوانده شده‌اند؛ هیچ مسیر فرضی افزوده نشده است.

## محدوده اتصال این نسخه

فقط موارد زیر از مرورگر به API واقعی درخواست می‌فرستند:
1. بررسی سلامت `/health` و آمادگی دیتابیس `/ready`.
2. ورود `/api/auth/login` و تأیید نشست `/api/auth/me`.
3. خواندن کاتالوگ ARSHIA.
4. خواندن خلاصه و فهرست سرنخ‌های مجاز.

هیچ عملیات نوشتن کسب‌وکار، تغییر محصول، تخصیص سرنخ، ایجاد CRM record، تماس تلفنی، ضبط یا عملیات مالی فعال نشده است.

## احراز هویت TAK

| روش | مسیر | ورودی | پاسخ استفاده‌شده |
|---|---|---|---|
| GET | `/health` | ندارد | `ok`, `service`, `storage` |
| GET | `/ready` | ندارد | `ready` |
| POST | `/api/auth/login` | `phone`, `password` | `token`, `user` |
| GET | `/api/auth/me` | `Authorization: Bearer <token>` | `user.id`, `user.fullName`, `user.role`, `user.companyId` |

توکن فقط در متغیر حافظه جاوااسکریپت نگهداری می‌شود. در `localStorage`، `sessionStorage`، cookie یا HTML ذخیره نمی‌شود. با بستن/بارگذاری مجدد صفحه نشست پاک می‌شود.

## ARSHIA — فقط خواندن

| روش | مسیر | پارامترها | فیلدهای مصرف‌شده |
|---|---|---|---|
| GET | `/api/arshia/bootstrap` | ندارد | `scope`, `categories`, `stats.totalProducts`, `stats.activeProducts`, `stats.categoriesCount` |
| GET | `/api/arshia/categories` | ندارد | `items[].id`, `items[].nameFa`, `items[].code`, `items[].productCount` |
| GET | `/api/arshia/products` | `page`, `pageSize`, `q`, `category_id`, `is_active` | `items`, `total`, `page`, `pageSize` (تعداد صفحات در UI از `Math.ceil(total / pageSize)` محاسبه می‌شود؛ API فیلد `pages` برنمی‌گرداند.) |

فیلدهای محصول در رابط:
`nameFa`, `sku`, `categoryNameFa`, `barcode`, `packSize`, `unitOfMeasure`, `minEffectivePriceIrr`, `isActive`.

**واحد قیمت:** API مقدار را به IRR (ریال) ارائه می‌کند؛ رابط نیز با برچسب «ریال» نشان می‌دهد و تبدیل به تومان انجام نمی‌دهد.

**Scope:** API سمت سرور محصولات را با `company_id` ارشیا محدود می‌کند. رابط هیچ `company_id` ارسالی از کاربر را مرجع مجوز قرار نمی‌دهد. نقش‌های مجاز نهایی را middleware سرور تعیین می‌کند.

## Business Lead Intelligence — فقط خواندن

| روش | مسیر | پارامترها | فیلدهای مصرف‌شده |
|---|---|---|---|
| GET | `/api/leads/bootstrap` | ندارد | `categories`, `brands`, `statuses`, `sources`, `capabilities` |
| GET | `/api/leads/overview` | ندارد | `kpis.totalDiscovered`, `validated`, `qualified`, `converted` |
| GET | `/api/leads/search` | `page`, `pageSize`, `q`, `country`, `province`, `city`, `category`, `brand`, `status` | `items`, `total`, `page`, `pageSize`, `pages` |

فیلدهای نتیجه در رابط:
`name`, `categoryLabelFa`, `province`, `city`, `primaryBrand`, `status`, `sourceNameFa`, `contactPermission`, `doNotContact`.

شماره تلفن و ایمیل در جدول نمایش داده نمی‌شوند. masking و محدودیت مالکیت همچنان توسط backend اعمال می‌شود.

**محدودیت جغرافیا:** `/api/leads/search` روی سرنخ‌های ذخیره‌شده/واردشده جست‌وجو و فیلتر انجام می‌دهد؛ این endpoint جست‌وجوی زنده اینترنتی یا Google Maps نیست. `google_places` در build بررسی‌شده غیرفعال است و scraping اجرا نمی‌شود.

## احراز هویت و CORS

- آدرس پیش‌فرض API در پنجره اتصال: `http://127.0.0.1:4001`.
- رابط از `http://127.0.0.1:5180` سرو می‌شود تا با مبدأ پیش‌فرض CORS در API فعلی منطبق باشد.
- اگر `CORS_ORIGINS` در محیط شما override شده، باید `http://127.0.0.1:5180` در allow-list قرار گرفته باشد.
- `credentials: omit` استفاده می‌شود؛ این API از Bearer JWT استفاده می‌کند، نه کوکی نشست.
- برای سرور غیرمحلی، رابط HTTPS را الزامی می‌کند.
- رمز SIP، AMI/ARI، DB یا JWT signing secret در مرورگر قرار نمی‌گیرند.

## قابلیت‌های خارج از اتصال فاز ۱۲

- CRM contacts/customer 360 مشترک: در TAK API فعلی endpoint تأییدشده ندارد.
- داشبورد تجمیعی هلدینگ و مقایسه چهار برند: API تأییدشده ندارد.
- سفارش، حسابداری، انبار و تولید در سطح مشترک هلدینگ: API تأییدشده ندارد.
- Telephony: Router فقط با `TELEPHONY_MODULE_ENABLED=true` mount می‌شود؛ در این فاز به‌علت لزوم staging/PBX و تأیید تنظیمات عملیاتی، به تماس، extension یا recording دسترسی نوشته‌ای داده نشده است.
- Lililand CRM: سرویس مستقل با احراز هویت جدا است؛ توکن TAK به آن ارسال نمی‌شود.

## نتیجه

این نسخه یک **vertical slice اتصال مرورگر به API واقعی، فقط‌خواندنی** برای احراز هویت TAK، ARSHIA و Leads فراهم می‌کند. اجرای موفق روی سرور خود کاربر تا زمان راه‌اندازی API و ورود با حساب معتبر تأیید نشده است.
