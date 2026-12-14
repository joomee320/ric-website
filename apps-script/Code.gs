/**
 * @OnlyCurrentDoc
 *
 * Google Apps Script for the content Doc (docs/decisions.md D4).
 *
 * This file is the source of truth. It is installed by pasting it into the
 * content Doc: Extensions → Apps Script. It runs on Google's servers, not on
 * Vercel. Re-paste it whenever this file changes.
 *
 * Script Properties (Project Settings → Script Properties), never in this code:
 *   PUBLISH_URL           e.g. https://<preview or production host>/api/publish
 *   PUBLISH_SECRET        same value as PUBLISH_SECRET in Vercel
 *   VERCEL_BYPASS_SECRET  optional: Vercel "Protection Bypass for Automation"
 *                         secret, needed while the target deployment has
 *                         Deployment Protection (Preview by default)
 *
 * What it does:
 *   - Adds the menu "Website → Publish to website" when the Doc opens.
 *   - On click: POST PUBLISH_URL with header x-publish-secret, no body.
 *   - Shows a popup for the response (docs/spec.md → Publish API, Responses).
 */

/** Adds the "Website" menu. Runs automatically when the Doc is opened. */
function onOpen() {
  DocumentApp.getUi().createMenu('Website').addItem('Publish to website', 'publishToWebsite').addToUi();
}

/** Sends the publish request and shows the result to the editor. */
function publishToWebsite() {
  var ui = DocumentApp.getUi();
  var props = PropertiesService.getScriptProperties();
  var url = props.getProperty('PUBLISH_URL');
  var secret = props.getProperty('PUBLISH_SECRET');
  if (!url || !secret) {
    ui.alert('Publish is not set up yet (PUBLISH_URL or PUBLISH_SECRET is missing). Please contact the dev team.');
    return;
  }

  var headers = { 'x-publish-secret': secret };
  var bypass = props.getProperty('VERCEL_BYPASS_SECRET');
  if (bypass) headers['x-vercel-protection-bypass'] = bypass;

  var status;
  var text;
  try {
    var response = UrlFetchApp.fetch(url, {
      method: 'post',
      headers: headers,
      muteHttpExceptions: true, // show our own popup for every status
      followRedirects: false, // a protection login redirect must not look like success
    });
    status = response.getResponseCode();
    text = response.getContentText();
  } catch (error) {
    ui.alert('Could not reach the website. Please try again in a minute.');
    return;
  }

  ui.alert(publishMessage(status, text));
}

/**
 * Popup text for a Publish API response. Pure, so it can be tested outside
 * Apps Script (tests/apps-script/code.test.ts).
 */
function publishMessage(status, text) {
  var body = null;
  try {
    body = JSON.parse(text);
  } catch (error) {
    body = null; // e.g. an HTML page from Deployment Protection
  }

  if (status === 200 && body && body.ok === true) return 'Published! The website is now updated.';
  if (status === 422 && body && body.issues && body.issues.length) {
    return 'Not published. Please fix these:\n\n' + body.issues.map(function (issue) {
      return '• ' + issue;
    }).join('\n\n');
  }
  if (status === 502) return 'Could not read the Doc. Please contact the dev team.';
  if (status === 500) return 'Publishing failed, please try again in a minute.';
  return 'Something went wrong (' + status + '). Please contact the dev team.';
}
