// Class-day reminder as a recurring calendar event (.ics). No push server:
// the phone's own calendar fires the alarm.

export const WEEKDAYS = ['MO', 'TU', 'WE', 'TH', 'FR', 'SA', 'SU'];
const KEY = 'pinpoint:reminder';
const pad = (n) => String(n).padStart(2, '0');
const esc = (t) => t.replace(/([\\;,])/g, '\\$1');

// days: subset of WEEKDAYS; time: 'HH:MM' local. Returns the .ics text.
export function buildReminderIcs({ days, time, url, now = new Date() }) {
  if (!days?.length) throw new Error('Pick at least one class day');
  const [h, m] = time.split(':').map(Number);
  // First occurrence: today or the next chosen weekday (JS: 0=Sun).
  const start = new Date(now);
  while (!days.includes(WEEKDAYS[(start.getDay() + 6) % 7])) start.setDate(start.getDate() + 1);
  const date = `${start.getFullYear()}${pad(start.getMonth() + 1)}${pad(start.getDate())}`;
  const end = new Date(2000, 0, 1, h, m + 15);
  const stamp = now.toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//PinPoint//Reminder//EN',
    'BEGIN:VEVENT',
    `UID:pinpoint-reminder-${stamp}@pinpoint`,
    `DTSTAMP:${stamp}`,
    // Floating local time so the reminder follows the phone's timezone.
    `DTSTART:${date}T${pad(h)}${pad(m)}00`,
    `DTEND:${date}T${pad(end.getHours())}${pad(end.getMinutes())}00`,
    `RRULE:FREQ=WEEKLY;BYDAY=${WEEKDAYS.filter((d) => days.includes(d)).join(',')}`,
    'SUMMARY:PinPoint: open your focus',
    `DESCRIPTION:${esc(`Read tonight's one focus before class. ${url}`)}`,
    `URL:${url}`,
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    'DESCRIPTION:PinPoint: open your focus',
    'TRIGGER:PT0M',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ].join('\r\n');
}

export function getReminder() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || null;
  } catch {
    return null;
  }
}

export function saveReminder(reminder) {
  try {
    localStorage.setItem(KEY, JSON.stringify(reminder));
  } catch {
    // Private mode: the downloaded calendar event still works.
  }
  return reminder;
}
