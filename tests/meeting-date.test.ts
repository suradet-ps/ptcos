import { expect, test } from 'bun:test';
import { formatThaiMeetingDate } from '../src/views/SmartPTC/meeting-date';

for (const zone of ['America/New_York', 'Asia/Bangkok', 'Pacific/Kiritimati', 'UTC']) {
  test(`date-only meetings retain the same Thai calendar day in ${zone}`, () => {
    const previous = process.env.TZ;
    try {
      process.env.TZ = zone;
      expect(formatThaiMeetingDate('2026-03-14', 'short')).toBe('14 มี.ค. 2569');
      expect(formatThaiMeetingDate('2026-03-14', 'long')).toBe('14 มีนาคม 2569');
      expect(formatThaiMeetingDate('2026-01-01', 'long')).toBe('1 มกราคม 2569');
      expect(formatThaiMeetingDate('2024-02-29', 'long')).toBe('29 กุมภาพันธ์ 2567');
    } finally {
      if (previous === undefined) delete process.env.TZ;
      else process.env.TZ = previous;
    }
  });
}

test('empty dates remain empty, and timestamps retain local time semantics', () => {
  const previous = process.env.TZ;
  try {
    process.env.TZ = 'America/New_York';
    expect(formatThaiMeetingDate('', 'short')).toBe('');
    expect(formatThaiMeetingDate('', 'long')).toBe('');
    expect(formatThaiMeetingDate('2026-03-14T00:00:00Z', 'long')).toBe('13 มีนาคม 2569');
  } finally {
    if (previous === undefined) delete process.env.TZ;
    else process.env.TZ = previous;
  }
});
