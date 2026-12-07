export function todayISO() {
  const date = new Date();
  return date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0') + '-' + String(date.getDate()).padStart(2, '0');
}

export function isValidPastOrToday(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || value > todayISO()) return false;
  const year = Number(value.slice(0, 4));
  const month = Number(value.slice(5, 7));
  const day = Number(value.slice(8, 10));
  const date = new Date(year, month - 1, day, 12);
  return date.getFullYear() === year && date.getMonth() + 1 === month && date.getDate() === day;
}

export function formatDate(value: string) {
  if (!isValidDateFormat(value)) return value;
  const [year, month, day] = value.split('-').map(Number);
  return new Intl.DateTimeFormat('es-AR', { day: 'numeric', month: 'short', year: 'numeric' })
    .format(new Date(year, month - 1, day, 12));
}

function isValidDateFormat(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(year, month - 1, day, 12);
  return date.getFullYear() === year && date.getMonth() + 1 === month && date.getDate() === day;
}
