/**
 * Reads and writes the published content snapshot: one JSON file in a private
 * Vercel Blob store holding the last content that passed validation
 * (docs/spec.md → Architecture and data flow).
 *
 * - The path includes the environment (D3): production / preview / development.
 *   Local runs (no VERCEL_ENV) use development, so local Publish tests never
 *   touch preview or production data. All Preview deployments share `preview`.
 * - writeSnapshot() is called only by POST /api/publish, only after validation passed.
 * - readSnapshot() is called only by getContent(). It never throws: it reports
 *   whether the snapshot was found, is missing (nothing published yet), or could
 *   not be read, so getContent() can choose the fallback and how long to cache it.
 * - Reads bypass the Blob CDN cache (useCache: false): the page cache in
 *   getContent() already limits how often the store is read, and a Publish must
 *   show the new snapshot at once.
 * - Server-only. The SDK finds its credentials itself: OIDC on Vercel once the
 *   store is connected to the project, BLOB_READ_WRITE_TOKEN locally.
 */

import 'server-only';
import { get, put } from '@vercel/blob';
import { SiteContentSchema, type SiteContent } from './schema';

export type SnapshotEnvironment = 'production' | 'preview' | 'development';

export type SnapshotRead =
  | { status: 'found'; content: SiteContent }
  | { status: 'missing' }
  | { status: 'error' };

/** Environment whose snapshot this deployment reads and writes. */
export function snapshotEnvironment(
  env: Record<string, string | undefined> = process.env,
): SnapshotEnvironment {
  if (env.VERCEL_ENV === 'production') return 'production';
  if (env.VERCEL_ENV === 'preview') return 'preview';
  return 'development';
}

/** Snapshot location for the current environment, e.g. cms/preview/content.json. */
export function snapshotPath(env: Record<string, string | undefined> = process.env): string {
  return `cms/${snapshotEnvironment(env)}/content.json`;
}

/** The last published content, or why there is none. Never throws. */
export async function readSnapshot(): Promise<SnapshotRead> {
  const path = snapshotPath();
  try {
    const result = await get(path, { access: 'private', useCache: false });
    if (!result) return { status: 'missing' };
    if (result.statusCode !== 200) {
      console.error(`[cms] snapshot read failed: ${path} status ${result.statusCode}`);
      return { status: 'error' };
    }

    const parsed = SiteContentSchema.safeParse(JSON.parse(await new Response(result.stream).text()));
    if (!parsed.success) {
      // Issue count only: the issues could quote content.
      console.error(`[cms] snapshot failed validation: ${path} (${parsed.error.issues.length} issues)`);
      return { status: 'error' };
    }
    return { status: 'found', content: parsed.data };
  } catch (error) {
    console.error(`[cms] snapshot read failed: ${path} ${describeError(error)}`);
    return { status: 'error' };
  }
}

/** Saves validated content as the new snapshot. Throws if the write fails. */
export async function writeSnapshot(content: SiteContent): Promise<void> {
  await put(snapshotPath(), JSON.stringify(content), {
    access: 'private',
    allowOverwrite: true,
    addRandomSuffix: false,
    contentType: 'application/json',
  });
}

function describeError(error: unknown): string {
  if (error instanceof Error) return `${error.name}: ${error.message}`;
  return 'unknown error';
}
