import { beforeEach, describe, expect, test, vi } from 'vitest';

// The Doc, the snapshot store and the Next.js cache are replaced with fakes.
const mocks = vi.hoisted(() => ({
  loadContent: vi.fn(),
  fetchDoc: vi.fn(),
  writeSnapshot: vi.fn(),
  revalidateTag: vi.fn(),
}));
vi.mock('next/cache', () => ({ revalidateTag: mocks.revalidateTag, cacheLife: vi.fn(), cacheTag: vi.fn() }));
vi.mock('@/lib/cms/loadContent', () => ({ loadContent: mocks.loadContent }));
vi.mock('@/lib/cms/google', () => ({ fetchDoc: mocks.fetchDoc }));
vi.mock('@/lib/cms/snapshot', () => ({ writeSnapshot: mocks.writeSnapshot, readSnapshot: vi.fn() }));

import fallback from '../../content.fallback.json';
import * as route from '../../app/api/publish/route';

const SECRET = 'test-secret-value';

function publish(headers: Record<string, string> = { 'x-publish-secret': SECRET }) {
  return route.POST(new Request('http://localhost/api/publish', { method: 'POST', headers }));
}

beforeEach(() => {
  vi.clearAllMocks();
  vi.unstubAllEnvs();
  vi.stubEnv('PUBLISH_SECRET', SECRET);
  vi.spyOn(console, 'error').mockImplementation(() => {});
  mocks.loadContent.mockResolvedValue({ ok: true, content: fallback });
  mocks.writeSnapshot.mockResolvedValue(undefined);
});

describe('Publish API: secret', () => {
  test('wrong secret returns 401, reads nothing and writes nothing', async () => {
    const response = await publish({ 'x-publish-secret': 'wrong' });
    expect(response.status).toBe(401);
    expect(await response.json()).toEqual({ ok: false, error: 'unauthorized' });
    expect(mocks.loadContent).not.toHaveBeenCalled();
    expect(mocks.writeSnapshot).not.toHaveBeenCalled();
    expect(mocks.revalidateTag).not.toHaveBeenCalled();
  });

  test('missing secret header returns 401', async () => {
    expect((await publish({})).status).toBe(401);
  });

  test('PUBLISH_SECRET not set returns 401 even for an empty header', async () => {
    vi.stubEnv('PUBLISH_SECRET', '');
    expect((await publish({ 'x-publish-secret': '' })).status).toBe(401);
    expect(mocks.loadContent).not.toHaveBeenCalled();
  });

  test('the secret never appears in logs', async () => {
    await publish({ 'x-publish-secret': 'wrong' });
    await publish();
    const logged = vi.mocked(console.error).mock.calls.flat().join(' ');
    expect(logged).not.toContain(SECRET);
  });
});

describe('Publish API: results', () => {
  test('valid Doc returns 200, writes the snapshot, then clears the cms tag immediately', async () => {
    const response = await publish();
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.ok).toBe(true);
    expect(new Date(body.publishedAt).toString()).not.toBe('Invalid Date');
    expect(mocks.writeSnapshot).toHaveBeenCalledWith(fallback);
    expect(mocks.revalidateTag).toHaveBeenCalledWith('cms', { expire: 0 });
    expect(mocks.writeSnapshot.mock.invocationCallOrder[0]).toBeLessThan(
      mocks.revalidateTag.mock.invocationCallOrder[0],
    );
  });

  test('loadContent reads the real Doc through fetchDoc', async () => {
    await publish();
    const passed = mocks.loadContent.mock.calls[0][0];
    await passed();
    expect(mocks.fetchDoc).toHaveBeenCalled();
  });

  test('invalid Doc returns 422 with the issues; nothing written, cache untouched', async () => {
    const issues = ['hero_titel: did you mean hero_title? (Home page section)'];
    mocks.loadContent.mockResolvedValue({ ok: false, error: 'invalid', issues });

    const response = await publish();
    expect(response.status).toBe(422);
    expect(await response.json()).toEqual({ ok: false, issues });
    expect(mocks.writeSnapshot).not.toHaveBeenCalled();
    expect(mocks.revalidateTag).not.toHaveBeenCalled();
  });

  test('Doc cannot be fetched returns 502; nothing written', async () => {
    mocks.loadContent.mockResolvedValue({ ok: false, error: 'fetch_failed' });

    const response = await publish();
    expect(response.status).toBe(502);
    expect(await response.json()).toEqual({ ok: false, error: 'fetch_failed' });
    expect(mocks.writeSnapshot).not.toHaveBeenCalled();
  });

  test('snapshot write fails returns 500; cache untouched', async () => {
    mocks.writeSnapshot.mockRejectedValue(new Error('store down'));

    const response = await publish();
    expect(response.status).toBe(500);
    expect(await response.json()).toEqual({ ok: false, error: 'store_failed' });
    expect(mocks.revalidateTag).not.toHaveBeenCalled();
  });
});

test('Publish API: only POST is exported, so GET cannot publish', () => {
  expect(Object.keys(route)).toEqual(['POST']);
});
