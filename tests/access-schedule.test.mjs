import test from 'node:test';
import assert from 'node:assert/strict';
import { isEmployeeWithinAccessSchedule, isValidAccessTime } from '../src/lib/access-schedule.ts';

test('accepts maintainer access from 08:00 through 17:30 in São Paulo', () => {
  const schedule = { accessStart: '08:00', accessEnd: '17:30' };
  assert.equal(isEmployeeWithinAccessSchedule(schedule, new Date('2026-01-01T11:00:00Z')), true);
  assert.equal(isEmployeeWithinAccessSchedule(schedule, new Date('2026-01-01T20:30:00Z')), true);
  assert.equal(isEmployeeWithinAccessSchedule(schedule, new Date('2026-01-01T10:59:59Z')), false);
  assert.equal(isEmployeeWithinAccessSchedule(schedule, new Date('2026-01-01T20:31:00Z')), false);
});

test('empty schedule is unrestricted and invalid times are rejected', () => {
  assert.equal(isEmployeeWithinAccessSchedule({}), true);
  assert.equal(isValidAccessTime('08:00'), true);
  assert.equal(isValidAccessTime('17:30'), true);
  assert.equal(isValidAccessTime('24:00'), false);
  assert.equal(isValidAccessTime('8:30'), false);
});
