import test from "node:test";
import assert from "node:assert/strict";
import { calendarFile, calendarLinks, countdown, EVENT } from "../public/event.js";

test("countdown uses 7:00 pm India time rather than the viewer's timezone", () => {
  assert.deepEqual(countdown(Date.parse("2026-12-02T11:57:56Z")), {
    days: 1, hours: 1, minutes: 32, seconds: 4, started: false,
  });
  assert.deepEqual(countdown(Date.parse("2026-12-03T13:00:00Z")), {
    days: 0, hours: 0, minutes: 30, seconds: 0, started: false,
  });
});

test("countdown reaches zero and never becomes negative after the event starts", () => {
  for (const now of [Date.parse(EVENT.start), Date.parse(EVENT.start) + 3600000]) {
    assert.deepEqual(countdown(now), { days: 0, hours: 0, minutes: 0, seconds: 0, started: true });
  }
});

test("calendar invitation uses the confirmed 7:00–10:00 pm India-time block and escaped venue", () => {
  const file = calendarFile(new Date("2026-11-19T02:20:24.000Z"));
  const unfolded = file.replace(/\r\n /g, "");
  assert.match(unfolded, /\r\nDTSTART:20261203T133000Z\r\n/);
  assert.match(unfolded, /\r\nDTEND:20261203T163000Z\r\n/);
  assert.match(unfolded, /\r\nDTSTAMP:20261119T022024Z\r\n/);
  assert.ok(unfolded.includes(`LOCATION:${EVENT.location.replaceAll(",", "\\,")}\r\n`));
  assert.ok(unfolded.includes("LOCATION:The Club House\\, 1st Floor\\, Golden Grand Apartments"));
  assert.doesNotMatch(unfolded, /8\/2/);
  assert.ok(unfolded.includes(`SUMMARY:${EVENT.title}\r\n`));
  assert.ok(unfolded.includes("from 7:00 pm IST onwards."));
  assert.ok(file.endsWith("END:VCALENDAR\r\n"));
});

test("Google Calendar link preserves the India-time block and encoded event details", () => {
  const url = new URL(calendarLinks().google);
  assert.equal(url.origin + url.pathname, "https://calendar.google.com/calendar/render");
  assert.equal(url.searchParams.get("action"), "TEMPLATE");
  assert.equal(url.searchParams.get("dates"), "20261203T133000Z/20261203T163000Z");
  assert.equal(url.searchParams.get("ctz"), "Asia/Kolkata");
  assert.equal(url.searchParams.get("text"), EVENT.title);
  assert.equal(url.searchParams.get("location"), EVENT.location);
  assert.doesNotMatch(url.searchParams.get("location"), /8\/2/);
  assert.equal(url.searchParams.get("details"), EVENT.description);
});

test("Outlook link encodes title, venue and unambiguous UTC dates", () => {
  const url = new URL(calendarLinks().outlook);
  assert.equal(url.origin + url.pathname, "https://outlook.live.com/calendar/0/action/compose");
  assert.equal(url.searchParams.get("rru"), "addevent");
  assert.equal(url.searchParams.get("startdt"), "2026-12-03T13:30:00.000Z");
  assert.equal(url.searchParams.get("enddt"), "2026-12-03T16:30:00.000Z");
  assert.equal(url.searchParams.get("subject"), EVENT.title);
  assert.equal(url.searchParams.get("location"), EVENT.location);
  assert.doesNotMatch(url.searchParams.get("location"), /8\/2/);
  assert.equal(url.searchParams.get("body"), EVENT.description);
});

test("calendar folds UTF-8 lines to at most 75 octets and uses CRLF", () => {
  const file = calendarFile();
  const lines = file.split("\r\n");
  assert.ok(lines.every((line) => Buffer.byteLength(line) <= 75));
  assert.ok(lines.some((line) => line.startsWith(" ")));
  assert.ok(!file.replaceAll("\r\n", "").includes("\n"));
});
