# تغییرات فاز ۱۲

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
