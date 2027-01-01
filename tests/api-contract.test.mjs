import assert from 'node:assert/strict';
import test from 'node:test';
import { getPagination, toQueryParams } from '../tak-api-contract.mjs';

test('ARSHIA filters are serialized as URL query parameters and empty values are omitted', () => {
  assert.deepEqual(toQueryParams({
    q: 'rice',
    category_id: 'category-1',
    is_active: '',
    page: 2,
    pageSize: 20,
    ignored: null
  }), {
    q: 'rice',
    category_id: 'category-1',
    page: '2',
    pageSize: '20'
  });
});

test('pagination is derived from total and pageSize returned by the backend', () => {
  assert.deepEqual(getPagination({ total: 41, page: 2, pageSize: 20 }), {
    page: 2, pageSize: 20, pages: 3
  });
});

test('an empty catalog still has one valid page', () => {
  assert.deepEqual(getPagination({ total: 0, page: 7, pageSize: 20 }), {
    page: 1, pageSize: 20, pages: 1
  });
});
