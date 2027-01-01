export function toQueryParams(values = {}) {
  const query = {};
  for (const [key, value] of Object.entries(values || {})) {
    if (value !== undefined && value !== null && String(value) !== '') {
      query[key] = String(value);
    }
  }
  return query;
}

export function getPagination(result = {}, fallbackPageSize = 20) {
  const total = Math.max(0, Number(result.total) || 0);
  const pageSize = Math.max(1, Number(result.pageSize) || Number(fallbackPageSize) || 20);
  const pages = Math.max(1, Math.ceil(total / pageSize));
  const page = Math.min(pages, Math.max(1, Number(result.page) || 1));
  return Object.freeze({ page, pageSize, pages });
}
