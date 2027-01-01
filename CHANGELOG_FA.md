## Unreleased

- اصلاح ارسال پارامترهای فیلتر کاتالوگ ARSHIA از طریق query adapter.
- محاسبه تعداد صفحات از `total` و `pageSize` پاسخ Backend؛ حذف وابستگی به فیلد `pages` که API برنمی‌گرداند.
- افزودن تست‌های رگرسیون قرارداد API و بررسی نحوی فایل‌های JavaScript.

# تغییرات فاز ۱۲

## v1.0.4 — انتشار بدون توکن با Trusted Publisher (۲۰۲۶-۱۲-۳۱)

- فعال‌سازی 2FA حساب npm با passkey و ثبت Trusted Publisher برای مخزن `Sorna6190/tak-ui-phase-12` و ورک‌فلوی `npm-publish.yml`.
- حذف کامل `NPM_TOKEN`، `NODE_AUTH_TOKEN` و ارجاع به secrets از ورک‌فلوی انتشار.
- انتشار با GitHub Actions OIDC و `npm publish --provenance`؛ بدون توکن npm یا وابستگی به تاریخ انقضای توکن.
- ارتقای runner به Node.js 24 و npm 11 برای پشتیبانی از Trusted Publishing.

## v1.0.3 — انتشار با توکن و Provenance (۲۰۲۶-۱۲-۳۱)

- انتشار موفق روی npm با provenance و گواهی‌های Sigstore/SLSA.
- حفظ موقت `NPM_TOKEN` تا تکمیل ثبت Trusted Publisher؛ نسخهٔ آزمایشی OIDC بدون اتصال Trust منتشر نشد.

## v1.0.2 — OIDC + Provenance (۲۰۲۶-۱۲-۳۱)

- ورک‌فلو به OIDC مهاجرت کرد: `permissions: id-token: write` برای Trusted Publishing.
- `npm publish --provenance` — هر نسخه امضای زنجیرهٔ تأمین Sigstore می‌گیرد (transparency log: search.sigstore.dev).
- توکن granular همچنان برای احراز هویت publish لازم است (انقضا ۲۰۲۶-۰۳-۳۱).

## v1.0.1 — انتشار رسمی روی npm (۲۰۲۶-۱۲-۳۱)

- افزودن shebang `#!/usr/bin/env node` به `serve-ui.mjs` تا `npx tak-ui-phase-12` روی ویندوز درست کار کند.
- انتشار پکیج روی npmjs: `@sorna6190/tak-ui-phase-12` (لینک: npmjs.com/package/@sorna6190/tak-ui-phase-12).
- ورک‌فلو `npm-publish.yml` فعال شد — با تگ `v*` و secret `NPM_TOKEN`، انتشار خودکار.

- اتصال واقعی ورود TAK با `POST /api/auth/login` و تأیید نشست با `GET /api/auth/me`.
- بررسی سلامت و آمادگی با `/health` و `/ready`.
- اتصال فقط‌خواندنی کاتالوگ ARSHIA به `/api/arshia/bootstrap`, `/categories`, `/products`.
- اتصال فقط‌خواندنی هوش جغرافیایی به `/api/leads/bootstrap`, `/overview`, `/search`.
- افزودن فیلترهای واقعی سمت سرور، صفحه‌بندی و نمایش حالت‌های 401/403/network/empty.
- نگهداری JWT فقط در حافظه مرورگر؛ بدون localStorage/sessionStorage.
- افزودن static server امن روی loopback و launcher ویندوز برای origin مجاز CORS.
- هیچ فایل بک‌اند، schema، migration، دیتابیس، PBX یا تنظیم production تغییر نکرده است.
