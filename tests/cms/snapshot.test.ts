import { beforeEach, describe, expect, test, vi } from 'vitest';

// Fake Blob store: these tests never call the network.
const mocks = vi.hoisted(() => ({ get: vi.fn(), put: vi.fn() }));
vi.mock('@vercel/blob', () => ({ get: mocks.get, put: mocks.put }));

import fallback from '../../content.fallback.json';
import {
  readSnapshot,
  snapshotEnvironment,
  snapshotPath,
  writeSnapshot,
} from '../../lib/cms/snapshot';
import type { SiteContent } from '../../lib/cms/schema';

const content = fallback as SiteContent;

function blobResult(body: string) {
  return { statusCode: 200, stream: new Response(body).body, headers: new Headers(), blob: {} };
}

beforeEach(() => {
  vi.clearAllMocks();
  vi.unstubAllEnvs();
  vi.spyOn(console, 'error').mockImplementation(() => {});
});

describe('D3: snapshot path per environment', () => {
  test('production, preview and local runs use separate paths', () => {
    expect(snapshotPath({ VERCEL_ENV: 'production' })).toBe('cms/production/content.json');
    expect(snapshotPath({ VERCEL_ENV: 'preview' })).toBe('cms/preview/content.json');
    expect(snapshotPath({})).toBe('cms/development/content.json');
  });

  test('VERCEL_ENV=development and unknown values map to development', () => {
    expect(snapshotEnvironment({ VERCEL_ENV: 'development' })).toBe('development');
    expect(snapshotEnvironment({ VERCEL_ENV: 'staging' })).toBe('development');
  });
});

describe('Snapshot store: writeSnapshot', () => {
  test('overwrites one private JSON file at the environment path', async () => {
    vi.stubEnv('VERCEL_ENV', 'preview');
    mocks.put.mockResolvedValue({});

    await writeSnapshot(content);

    expect(mocks.put).toHaveBeenCalledWith('cms/preview/content.json', JSON.stringify(content), {
      access: 'private',
      allowOverwrite: true,
      addRandomSuffix: false,
      contentType: 'application/json',
    });
  });

  test('throws when the store write fails, so the route can answer 500', async () => {
    mocks.put.mockRejectedValue(new Error('store down'));
    await expect(writeSnapshot(content)).rejects.toThrow('store down');
  });
});

describe('Snapshot store: readSnapshot', () => {
  test('reads the environment path from origin, bypassing the CDN cache', async () => {
    vi.stubEnv('VERCEL_ENV', 'preview');
    mocks.get.mockResolvedValue(blobResult(JSON.stringify(content)));

    expect(await readSnapshot()).toEqual({ status: 'found', content });
    expect(mocks.get).toHaveBeenCalledWith('cms/preview/content.json', {
      access: 'private',
      useCache: false,
    });
  });

  test('missing: nothing published yet', async () => {
    mocks.get.mockResolvedValue(null);
    expect(await readSnapshot()).toEqual({ status: 'missing' });
  });

  test('error: the store cannot be reached', async () => {
    mocks.get.mockRejectedValue(new Error('network'));
    expect(await readSnapshot()).toEqual({ status: 'error' });
  });

  test('error: the file is not JSON', async () => {
    mocks.get.mockResolvedValue(blobResult('not json'));
    expect(await readSnapshot()).toEqual({ status: 'error' });
  });

  test('error: the file fails the schema, and the log does not quote content', async () => {
    const broken = { ...content, home_page: { ...content.home_page, hero_title: '' } };
    mocks.get.mockResolvedValue(blobResult(JSON.stringify(broken)));

    expect(await readSnapshot()).toEqual({ status: 'error' });
    const logged = vi.mocked(console.error).mock.calls.flat().join(' ');
    expect(logged).not.toContain(content.home_page.mission_statement.slice(0, 30));
  });

  test('error: an unexpected 304 response', async () => {
    mocks.get.mockResolvedValue({ statusCode: 304, stream: null, headers: new Headers(), blob: {} });
    expect(await readSnapshot()).toEqual({ status: 'error' });
  });
});
