import { beforeEach, describe, expect, test, vi } from 'vitest';

// next/cache only works inside a Next.js 'use cache' scope; record the calls instead.
const mocks = vi.hoisted(() => ({
  cacheLife: vi.fn(),
  cacheTag: vi.fn(),
  readSnapshot: vi.fn(),
}));
vi.mock('next/cache', () => ({ cacheLife: mocks.cacheLife, cacheTag: mocks.cacheTag }));
vi.mock('../../lib/cms/snapshot', () => ({ readSnapshot: mocks.readSnapshot }));

import fallback from '../../content.fallback.json';
import { CMS_CACHE_TAG, getContent } from '../../lib/cms/getContent';
import { SiteContentSchema, type SiteContent } from '../../lib/cms/schema';

const published: SiteContent = {
  ...(fallback as SiteContent),
  home_page: { ...(fallback as SiteContent).home_page, hero_title: 'Published title' },
};

beforeEach(() => {
  vi.clearAllMocks();
});

test('Error handling: content.fallback.json passes the strict schema', () => {
  expect(SiteContentSchema.safeParse(fallback).success).toBe(true);
});

describe('Visitor flow: getContent', () => {
  test('is tagged cms so Publish can clear it', async () => {
    mocks.readSnapshot.mockResolvedValue({ status: 'missing' });
    await getContent();
    expect(CMS_CACHE_TAG).toBe('cms');
    expect(mocks.cacheTag).toHaveBeenCalledWith('cms');
  });

  test('snapshot found: returns it, cached until the next Publish', async () => {
    mocks.readSnapshot.mockResolvedValue({ status: 'found', content: published });
    expect(await getContent()).toEqual(published);
    expect(mocks.cacheLife).toHaveBeenCalledExactlyOnceWith('max');
  });

  test('Error handling: no snapshot yet → fallback, cached until the next Publish', async () => {
    mocks.readSnapshot.mockResolvedValue({ status: 'missing' });
    expect(await getContent()).toEqual(fallback);
    expect(mocks.cacheLife).toHaveBeenCalledExactlyOnceWith('max');
  });

  test('Error handling: snapshot read fails → fallback, cached briefly so it is retried', async () => {
    mocks.readSnapshot.mockResolvedValue({ status: 'error' });
    expect(await getContent()).toEqual(fallback);
    expect(mocks.cacheLife).toHaveBeenCalledExactlyOnceWith('minutes');
  });
});
