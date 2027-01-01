export function formatThaiMeetingDate(dateStr: string, month: 'short' | 'long'): string {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  // A database DATE represents a calendar day, not a timestamp in the viewer's timezone.
  // ISO date-only strings parse at UTC midnight, so format them in UTC as well.
  return d.toLocaleDateString('th-TH', {
    year: 'numeric',
    month,
    day: 'numeric',
    timeZone: /^\d{4}-\d{2}-\d{2}$/.test(dateStr) ? 'UTC' : undefined,
  });
}
