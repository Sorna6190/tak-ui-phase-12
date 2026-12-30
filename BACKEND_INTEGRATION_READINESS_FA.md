# آماده‌سازی اتصال بک‌اند — فاز ۱۰

## محدوده این نسخه
- فقط Frontend و سازوکار اتصال آماده شده است.
- هیچ درخواست به سرور واقعی ارسال نمی‌شود؛ `TAK_API_CONFIG.baseUrl` و همه resource pathها خالی هستند.
- هیچ endpoint، DTO، role، status یا محاسبه‌ای حدس زده نشده است.
- عملیات mutation در adapter غیرفعال است و باید فقط پس از ممیزی و تأیید staging فعال شود.

## ترتیب اتصال به پروژه واقعی
1. گرفتن snapshot از branch/commit فعال و بررسی working tree؛ بدون reset/clean یا تغییر branch غیرمجاز.
2. کشف router/controller/serviceهای موجود، OpenAPI و routeهای واقعی.
3. بررسی auth/session، CSRF، CORS، role/capability و scope برند/شعبه.
4. بررسی DTO/schema، envelope پاسخ، خطاها، pagination، sorting، filtering و upload.
5. تکمیل `API_DATA_MAPPING_TEMPLATE_FA.md` با مسیر و فیلدهای واقعی.
6. پیکربندی `tak-api-config.example.js` در محیط staging با مسیرهای تأییدشده.
7. فعال‌سازی GET ابتدا؛ سپس تست mutation به‌صورت مرحله‌ای با idempotency، audit و مجوز سرور.
8. تست جداسازی داده بین چهار برند، شعب، مدیر، کارمند، بازاریاب و مشتری.
9. برای تلفن: فقط ارتباط Browser → Backend امن؛ AMI/ARI و رازهای SIP/PBX هرگز در مرورگر قرار نگیرند.
10. برای Geo Lead Intelligence: provider policy، attribution، مجوز ذخیره/تماس/خروجی، dedup و opt-out کنترل شود.

## نکات امنیتی
- adapter از cookieهای نشست با `credentials: include` پشتیبانی می‌کند؛ توکن بلندمدت در localStorage ذخیره نمی‌شود.
- اگر CSRF token در meta با نام `csrf-token` باشد، به header `X-CSRF-Token` افزوده می‌شود. نام واقعی باید از بک‌اند تأیید شود.
- origin درخواست باید same-origin یا در allow-list صریح باشد.
- mutationها تا وقتی `enableMutations: true` به‌طور آگاهانه در build استقرار تنظیم نشود، مسدود می‌مانند.
- secrets، AMI/ARI، SIP passwords و recording storage URL نباید در bundle مرورگر قرار گیرند.

## موارد خارج از این تحویل
اتصال واقعی، migration، تغییر schema، تغییر PBX، فعال‌سازی تماس، import/export عملیاتی و deploy انجام نشده‌اند.
