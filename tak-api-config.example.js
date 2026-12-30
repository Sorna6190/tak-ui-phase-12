/* Reference template only. Phase 12 active connection is configured in the UI modal and implemented in tak-api-integration.js. Do not put secrets here. */
/*
 * مثال پیکربندی — همه مسیرها عمداً خالی هستند.
 * ابتدا backend route/controller/DTO/auth را ممیزی کنید و سپس مسیرهای واقعی را وارد نمایید.
 * این فایل را فقط در محیط deployment و پس از بازبینی امنیتی بارگذاری کنید.
 */
window.TAK_API_CONFIG = {
  baseUrl: '',                 // مثال قابل استفاده نیست؛ URL واقعی را پس از ممیزی وارد کنید.
  allowedOrigins: [],          // فقط originهای رسمی و مورد تأیید
  timeoutMs: 15000,
  enableMutations: false,      // تا زمان تست staging و تأیید کتبی false بماند
  resources: {
    crmContacts: { path: '', itemsPath: '', fields: {} },
    crmLeads: { path: '', itemsPath: '', fields: {} },
    orders: { path: '', itemsPath: '', fields: {} },
    products: { path: '', itemsPath: '', fields: {} },
    inventory: { path: '', itemsPath: '', fields: {} },
    financeInvoices: { path: '', itemsPath: '', fields: {} },
    suppliers: { path: '', itemsPath: '', fields: {} },
    branches: { path: '', itemsPath: '', fields: {} },
    employees: { path: '', itemsPath: '', fields: {} },
    telephonyCdr: { path: '', itemsPath: '', fields: {} },
    telephonyQueues: { path: '', itemsPath: '', fields: {} },
    geoLeadSearch: { path: '', itemsPath: '', fields: {} }
  }
};
