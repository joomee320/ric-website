// The read side of the CMS: what pages call to get site content
// (docs/spec.md → Architecture and data flow, Visitor flow).
//
// Cached with the `cms` tag; POST /api/publish calls
// revalidateTag('cms', { expire: 0 }) after writing a new snapshot.
//
//   snapshot found       → snapshot,               cached until the next Publish
//   no snapshot yet      → content.fallback.json,  cached until the next Publish
//   snapshot read failed → content.fallback.json,  cached for minutes, then retried,
//                          so one failed read does not pin the fallback

import { cacheLife, cacheTag } from 'next/cache';
import fallback from '../../content.fallback.json';
import { SiteContentSchema, type SiteContent } from './schema';
import { readSnapshot } from './snapshot';

export const CMS_CACHE_TAG = 'cms';

export async function getContent(): Promise<SiteContent> {
  'use cache';
  cacheTag(CMS_CACHE_TAG);

  const snapshot = await readSnapshot();
  if (snapshot.status === 'found') {
    cacheLife('max');
    return snapshot.content;
  }

  if (snapshot.status === 'missing') cacheLife('max');
  else cacheLife('minutes');
  return SiteContentSchema.parse(fallback);
}
