// Run with: npm test
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { AIRPORTS, airportLabel, findAirport } from '../src/data/airports.ts';
import { checkDates } from '../src/data/tripDates.ts';

const code = (typed) => findAirport(typed)?.code;
const inDays = (days) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
};

test('understands cities, codes, other spellings and full labels', () => {
  const cases = {
    Toronto: 'YYZ', ' toronto ': 'YYZ', yyz: 'YYZ', TOR: 'YYZ', 'Toronto Pearson': 'YYZ',
    Delhi: 'DEL', 'New Delhi': 'DEL', 'delhi airport': 'DEL', 'Delhi, India': 'DEL',
    Bombay: 'BOM', Bangalore: 'BLR', Amritsar: 'ATQ', Amrit: 'ATQ', Colombo: 'CMB', 'Montréal': 'YUL',
    "St. John's": 'YYT', London: 'LON', 'London, Ontario': 'YXU', Heathrow: 'LHR',
  };
  for (const [typed, expected] of Object.entries(cases)) assert.equal(code(typed), expected, typed);
});

test('every suggestion resolves to its own code, and codes are unique', () => {
  for (const a of AIRPORTS) {
    assert.match(a.code, /^[A-Z]{3}$/);
    assert.equal(code(airportLabel(a)), a.code);
    assert.equal(code(a.code), a.code);
  }
  assert.equal(new Set(AIRPORTS.map((a) => a.code)).size, AIRPORTS.length);
});

test('refuses blank, unknown and unclear places', () => {
  for (const typed of ['', '  ', 'to', 'ZZZ', 'Atlantis', 'Mont', 'Port', 'India']) {
    assert.equal(code(typed), undefined, typed);
  }
});

test('accepts good dates', () => {
  assert.deepEqual(checkDates(inDays(0), inDays(0)), {});
  assert.deepEqual(checkDates(inDays(45), inDays(52)), {});
  assert.deepEqual(checkDates(inDays(45), null), {});
  assert.deepEqual(checkDates(inDays(300), inDays(360)), {});
});

test('blocks empty, past, reversed and too-distant dates', () => {
  assert.ok(checkDates('', inDays(5)).depart);
  assert.ok(checkDates(inDays(5), '').return);
  assert.ok(checkDates(inDays(-1), inDays(5)).depart);
  assert.ok(checkDates('2025-01-05', null).depart);
  assert.match(checkDates(inDays(10), inDays(9)).return, /before your departure/);
  assert.ok(checkDates(inDays(361), null).depart);
  assert.ok(checkDates(inDays(300), inDays(366)).return);
});
