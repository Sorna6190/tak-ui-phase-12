# API Gap Register — بعد از vertical slice فاز ۱۲

| دامنه | وضعیت در این فاز | دلیل / نیاز بعدی |
|---|---|---|
| TAK auth | API-connected در کد رابط | باید روی محیط staging با حساب واقعی تست شود |
| ARSHIA catalog read | API-connected در کد رابط | تست نقش‌ها و داده واقعی staging لازم است |
| Leads read/search | API-connected در کد رابط | تست نقش marketer و masking و source policy لازم است |
| Leads create/assign/convert | Disabled | عملیات نوشتن خارج از محدوده این vertical slice است |
| Telephony | Not connected | feature flag، جداول provision، PBX staging و بررسی media/consent لازم است |
| CRM مشترک | Gap | در TAK-SuperSite API فعلی endpoint مشترک تأیید نشده |
| داشبورد تجمیعی Holding | Gap | API تجمیعی و تعریف KPIهای همسان لازم است |
| BAMZI / BISCUIT 777 catalog | Gap | API تأییدشده در TAK-SuperSite حاضر نیست |
| LILILAND full catalog | Gap | سرویس Lililand CRM مستقل است؛ bridge و system-of-record باید تعیین شود |
| Orders / finance / purchasing / inventory / production | Gap | APIهای یکپارچه Holding در سورس بررسی‌شده وجود ندارند |
| HR / employee portal | Gap | سرویس مستقل CRM دارای برخی routeهاست؛ SSO و سطح دسترسی مشترک تأیید نشده |
| Audio transcript / playback | Gap | endpoint دریافت/پخش فایل یا transcript تأیید نشده |
| Google Places live search | Disabled by backend | provider غیرفعال است؛ scraping انجام نمی‌شود |
