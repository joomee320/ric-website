/**
 * POST /api/publish (docs/spec.md → Publish API).
 *
 * Called by the Apps Script "Website → Publish to website" menu in the content Doc.
 * Validates the Doc and either publishes it or returns what to fix; never leaves
 * the site half-updated.
 *
 *   1. Header `x-publish-secret` must match PUBLISH_SECRET (timing-safe)
 *                                   → 401 { ok: false, error: 'unauthorized' }
 *   2. loadContent(fetchDoc)
 *      - fetch_failed               → 502 { ok: false, error: 'fetch_failed' }
 *      - invalid                    → 422 { ok: false, issues }  (nothing written)
 *   3. writeSnapshot(content)       → 500 { ok: false, error: 'store_failed' } (cache untouched)
 *   4. revalidateTag('cms', { expire: 0 }): the next page load reads the new
 *      snapshot. (Next.js 16: updateTag() only works in Server Actions.)
 *   5.                              → 200 { ok: true, publishedAt }
 *
 * Only POST is exported: GET must not publish (link previews and crawlers).
 * No `export const runtime`: Cache Components is on (CLAUDE.md → Tech constraints).
 * Logs: status and message only, never the secret, keys or Doc content.
 */

import { createHash, timingSafeEqual } from 'node:crypto';
import { revalidateTag } from 'next/cache';
import { CMS_CACHE_TAG } from '@/lib/cms/getContent';
import { fetchDoc } from '@/lib/cms/google';
import { loadContent } from '@/lib/cms/loadContent';
import { writeSnapshot } from '@/lib/cms/snapshot';

export async function POST(request: Request): Promise<Response> {
  const expected = process.env.PUBLISH_SECRET;
  if (!expected) {
    console.error('[cms] publish refused: PUBLISH_SECRET is not set');
    return Response.json({ ok: false, error: 'unauthorized' }, { status: 401 });
  }
  if (!secretMatches(request.headers.get('x-publish-secret'), expected)) {
    console.error('[cms] publish refused: wrong or missing secret (401)');
    return Response.json({ ok: false, error: 'unauthorized' }, { status: 401 });
  }

  const result = await loadContent(() => fetchDoc());
  if (!result.ok) {
    if (result.error === 'fetch_failed') {
      return Response.json({ ok: false, error: 'fetch_failed' }, { status: 502 });
    }
    console.error(`[cms] publish rejected: ${result.issues.length} issue(s) (422)`);
    return Response.json({ ok: false, issues: result.issues }, { status: 422 });
  }

  try {
    await writeSnapshot(result.content);
  } catch (error) {
    console.error('[cms] snapshot write failed (500):', error instanceof Error ? error.message : 'unknown error');
    return Response.json({ ok: false, error: 'store_failed' }, { status: 500 });
  }

  revalidateTag(CMS_CACHE_TAG, { expire: 0 });
  return Response.json({ ok: true, publishedAt: new Date().toISOString() });
}

// Hash both sides first so timingSafeEqual gets equal lengths and the
// comparison time does not reveal the secret's length.
function secretMatches(given: string | null, expected: string): boolean {
  if (given === null) return false;
  const digest = (value: string) => createHash('sha256').update(value).digest();
  return timingSafeEqual(digest(given), digest(expected));
}
