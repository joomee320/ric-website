'use client';

/**
 * Third-party embed with a plain-link fallback (docs/spec.md → Error handling).
 * Used by /apply for the Google Form (the custom form at /apply/form is not linked, D19).
 * /donate is a prototype (D18).
 *
 * Renders an iframe when embedUrl is set. If that frame has not loaded after
 * the timeout, the iframe is replaced by a link to pageUrl (D13: this is a
 * client component so it can time the load).
 * An empty embedUrl shows the pageUrl link only.
 */

import { useEffect, useState } from 'react';

const LOAD_TIMEOUT_MS = 10000;

export function EmbedFrame({
  title,
  embedUrl,
  pageUrl,
}: {
  title: string;
  embedUrl: string;
  pageUrl: string;
}) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!embedUrl || loaded) return;
    const timer = window.setTimeout(() => setFailed(true), LOAD_TIMEOUT_MS);
    return () => window.clearTimeout(timer);
  }, [embedUrl, loaded]);

  if (!pageUrl) return null;

  if (!embedUrl || failed) {
    return (
      <p>
        <a href={pageUrl} className="underline">
          {title}
        </a>
      </p>
    );
  }

  return (
    <iframe
      src={embedUrl}
      title={title}
      onLoad={() => setLoaded(true)}
      className="h-[1400px] w-full rounded-lg border border-line bg-white"
    />
  );
}
