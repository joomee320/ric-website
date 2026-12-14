import fs from 'node:fs';
import path from 'node:path';
import { beforeEach, describe, expect, test, vi } from 'vitest';

// Runs apps-script/Code.gs with fake Apps Script services (docs/decisions.md D4).
const source = fs.readFileSync(path.join(__dirname, '../../apps-script/Code.gs'), 'utf8');

type Script = {
  onOpen: () => void;
  publishToWebsite: () => void;
  publishMessage: (status: number, text: string) => string;
};

let props: Record<string, string | null>;
let fetchMock: ReturnType<typeof vi.fn>;
let alertMock: ReturnType<typeof vi.fn>;
let menu: { createMenu: ReturnType<typeof vi.fn>; addItem: ReturnType<typeof vi.fn>; addToUi: ReturnType<typeof vi.fn> };
let script: Script;

function load(): Script {
  const ui = { alert: alertMock, createMenu: menu.createMenu };
  const factory = new Function(
    'DocumentApp',
    'PropertiesService',
    'UrlFetchApp',
    `${source}\nreturn { onOpen, publishToWebsite, publishMessage };`,
  );
  return factory(
    { getUi: () => ui },
    { getScriptProperties: () => ({ getProperty: (name: string) => props[name] ?? null }) },
    { fetch: fetchMock },
  ) as Script;
}

function respond(status: number, body: unknown) {
  fetchMock.mockReturnValue({
    getResponseCode: () => status,
    getContentText: () => (typeof body === 'string' ? body : JSON.stringify(body)),
  });
}

beforeEach(() => {
  props = { PUBLISH_URL: 'https://example.vercel.app/api/publish', PUBLISH_SECRET: 's3cret' };
  fetchMock = vi.fn();
  alertMock = vi.fn();
  menu = { createMenu: vi.fn(), addItem: vi.fn(), addToUi: vi.fn() };
  menu.createMenu.mockReturnValue(menu);
  menu.addItem.mockReturnValue(menu);
  script = load();
});

describe('Apps Script (D4): menu and request', () => {
  test('onOpen adds Website → Publish to website', () => {
    script.onOpen();
    expect(menu.createMenu).toHaveBeenCalledWith('Website');
    expect(menu.addItem).toHaveBeenCalledWith('Publish to website', 'publishToWebsite');
    expect(menu.addToUi).toHaveBeenCalled();
  });

  test('POSTs with the publish secret, no redirects followed, errors muted', () => {
    respond(200, { ok: true, publishedAt: 'x' });
    script.publishToWebsite();
    expect(fetchMock).toHaveBeenCalledWith('https://example.vercel.app/api/publish', {
      method: 'post',
      headers: { 'x-publish-secret': 's3cret' },
      muteHttpExceptions: true,
      followRedirects: false,
    });
  });

  test('adds the Vercel protection bypass header when it is configured', () => {
    props.VERCEL_BYPASS_SECRET = 'bypass';
    respond(200, { ok: true });
    script.publishToWebsite();
    expect(fetchMock.mock.calls[0][1].headers).toEqual({
      'x-publish-secret': 's3cret',
      'x-vercel-protection-bypass': 'bypass',
    });
  });

  test('missing Script Properties: explains, sends nothing', () => {
    props.PUBLISH_SECRET = null;
    script.publishToWebsite();
    expect(fetchMock).not.toHaveBeenCalled();
    expect(alertMock.mock.calls[0][0]).toContain('not set up');
  });

  test('network failure: asks to try again', () => {
    fetchMock.mockImplementation(() => {
      throw new Error('DNS');
    });
    script.publishToWebsite();
    expect(alertMock.mock.calls[0][0]).toContain('try again');
  });
});

describe('Publish API responses → popups (docs/spec.md → Publish API)', () => {
  test('200', () => {
    expect(script.publishMessage(200, '{"ok":true}')).toBe('Published! The website is now updated.');
  });

  test('422 lists every issue', () => {
    const message = script.publishMessage(422, JSON.stringify({ ok: false, issues: ['First.', 'Second.'] }));
    expect(message).toBe('Not published. Please fix these:\n\n• First.\n\n• Second.');
  });

  test('401', () => {
    expect(script.publishMessage(401, '{"ok":false,"error":"unauthorized"}')).toBe(
      'Something went wrong (401). Please contact the dev team.',
    );
  });

  test('502 and 500', () => {
    expect(script.publishMessage(502, '{}')).toBe('Could not read the Doc. Please contact the dev team.');
    expect(script.publishMessage(500, '{}')).toBe('Publishing failed, please try again in a minute.');
  });

  test('a Deployment Protection page (HTML, redirect) is not mistaken for success', () => {
    expect(script.publishMessage(200, '<html>Log in</html>')).toContain('Something went wrong (200)');
    expect(script.publishMessage(302, '')).toContain('Something went wrong (302)');
  });
});
