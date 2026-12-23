import type { Employee } from './types';

export function isValidAccessTime(value: unknown): value is string {
  return typeof value === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(value);
}

export function isEmployeeWithinAccessSchedule(employee: Pick<Employee, 'accessStart' | 'accessEnd'>, now = new Date()) {
  if (!employee.accessStart && !employee.accessEnd) return true;
  const start = isValidAccessTime(employee.accessStart) ? employee.accessStart : '00:00';
  const end = isValidAccessTime(employee.accessEnd) ? employee.accessEnd : '23:59';
  if (start > end) return false;

  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'America/Sao_Paulo',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23'
  }).formatToParts(now);
  const hour = parts.find((part) => part.type === 'hour')?.value ?? '00';
  const minute = parts.find((part) => part.type === 'minute')?.value ?? '00';
  const current = `${hour}:${minute}`;
  return current >= start && current <= end;
}
