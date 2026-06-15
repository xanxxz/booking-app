export function formatPhone(value: string) {
  const digits = value.replace(/\D/g, '').slice(0, 11);

  if (!digits) return '';

  let normalized = digits;

  if (normalized[0] === '8') {
    normalized = '7' + normalized.slice(1);
  }

  if (normalized[0] !== '7') {
    normalized = '7' + normalized;
  }

  const parts = normalized.slice(1);

  let result = '+7';

  if (parts.length > 0) result += ' ' + parts.slice(0, 3);
  if (parts.length > 3) result += ' ' + parts.slice(3, 6);
  if (parts.length > 6) result += ' ' + parts.slice(6, 8);
  if (parts.length > 8) result += ' ' + parts.slice(8, 10);

  return result;
}