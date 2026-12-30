# تغییرات فاز ۱۲

- اتصال واقعی ورود TAK با `POST /api/auth/login` و تأیید نشست با `GET /api/auth/me`.
- بررسی سلامت و آمادگی با `/health` و `/ready`.
- اتصال فقط‌خواندنی کاتالوگ ARSHIA به `/api/arshia/bootstrap`, `/categories`, `/products`.
- اتصال فقط‌خواندنی هوش جغرافیایی به `/api/leads/bootstrap`, `/overview`, `/search`.
- افزودن فیلترهای واقعی سمت سرور، صفحه‌بندی و نمایش حالت‌های 401/403/network/empty.
- نگهداری JWT فقط در حافظه مرورگر؛ بدون localStorage/sessionStorage.
- افزودن static server امن روی loopback و launcher ویندوز برای origin مجاز CORS.
- هیچ فایل بک‌اند، schema، migration، دیتابیس، PBX یا تنظیم production تغییر نکرده است.
