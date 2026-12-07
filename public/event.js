export const EVENT = Object.freeze({
  start: "2026-12-03T19:00:00+05:30",
  end: "2026-12-03T22:00:00+05:30",
  title: "Likith & Ruthu — Engagement",
  location: "The Club House, 1st Floor, Golden Grand Apartments, Tumkur Road, Yeshwanthpur, Bengaluru, Karnataka 560022",
  description: "Join us for our engagement on 3 December 2026 from 7:00 pm IST onwards. We look forward to celebrating with you.",
});

function calendarTimestamp(date) {
  return new Date(date).toISOString().replace(/[-:]|\.\d{3}/g, "");
}

export function calendarLinks() {
  const google = new URL("https://calendar.google.com/calendar/render");
  google.search = new URLSearchParams({
    action: "TEMPLATE",
    text: EVENT.title,
    dates: `${calendarTimestamp(EVENT.start)}/${calendarTimestamp(EVENT.end)}`,
    ctz: "Asia/Kolkata",
    location: EVENT.location,
    details: EVENT.description,
  });
  const outlook = new URL("https://outlook.live.com/calendar/0/action/compose");
  outlook.search = new URLSearchParams({
    rru: "addevent",
    subject: EVENT.title,
    startdt: new Date(EVENT.start).toISOString(),
    enddt: new Date(EVENT.end).toISOString(),
    location: EVENT.location,
    body: EVENT.description,
  });
  return { google: google.href, outlook: outlook.href };
}

export function countdown(now = Date.now()) {
  const total = Math.max(0, Math.floor((Date.parse(EVENT.start) - now) / 1000));
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
    started: now >= Date.parse(EVENT.start),
  };
}

function escapeCalendar(value) {
  return value.replace(/\\/g, "\\\\").replace(/\r?\n/g, "\\n").replace(/;/g, "\\;").replace(/,/g, "\\,");
}

function foldCalendarLine(line) {
  const encoder = new TextEncoder();
  const lines = [];
  let current = "";
  let bytes = 0;
  for (const character of line) {
    const length = encoder.encode(character).length;
    if (bytes + length > 75) {
      lines.push(current);
      current = " ";
      bytes = 1;
    }
    current += character;
    bytes += length;
  }
  lines.push(current);
  return lines.join("\r\n");
}

export function calendarFile(now = new Date()) {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Engagement Invitation//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    "UID:likith-ruthu-engagement-20261203@invitation.local",
    `DTSTAMP:${calendarTimestamp(now)}`,
    `DTSTART:${calendarTimestamp(EVENT.start)}`,
    `DTEND:${calendarTimestamp(EVENT.end)}`,
    `SUMMARY:${escapeCalendar(EVENT.title)}`,
    `LOCATION:${escapeCalendar(EVENT.location)}`,
    `DESCRIPTION:${escapeCalendar(EVENT.description)}`,
    "STATUS:CONFIRMED",
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return `${lines.map(foldCalendarLine).join("\r\n")}\r\n`;
}
