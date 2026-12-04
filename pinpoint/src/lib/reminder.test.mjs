// Run: node --test src/lib/reminder.test.mjs
import assert from 'node:assert/strict';
import test from 'node:test';
import { buildReminderIcs } from './reminder.js';

// Wed 2026-12-02, local time.
const now = new Date(2026, 11, 2, 9, 0);

test('builds a weekly recurring event with an alarm', () => {
  const ics = buildReminderIcs({ days: ['TH', 'MO'], time: '18:30', url: 'https://pp.app', now });
  assert.ok(ics.includes('RRULE:FREQ=WEEKLY;BYDAY=MO,TH\r\n'));
  assert.ok(ics.includes('DTSTART:20261203T183000\r\n'), 'first occurrence is next Thursday');
  assert.ok(ics.includes('DTEND:20261203T184500\r\n'));
  assert.ok(/BEGIN:VALARM\r\nACTION:DISPLAY\r\n.*\r\nTRIGGER:PT0M\r\nEND:VALARM/.test(ics));
  assert.ok(/DTSTAMP:\d{8}T\d{6}Z\r\n/.test(ics));
  assert.equal(ics.split('\n').length, ics.split('\r\n').length, 'every line ends in CRLF');
});

test('today counts when it is a class day; empty days rejected', () => {
  assert.ok(buildReminderIcs({ days: ['WE'], time: '07:05', url: 'x', now }).includes('DTSTART:20261202T070500'));
  assert.throws(() => buildReminderIcs({ days: [], time: '18:00', url: 'x', now }));
});
