export function validatePhone(value: string): true | string {
  const digits = value.replace(/\D/g, '');

  if (digits.length === 11 && (digits[0] === '7' || digits[0] === '8')) {
    return true;
  }

  return 'Введите корректный номер (+7 или 8)';
}

export function validateName(value: string): true | string {
  if (!value) return 'Обязательное поле';

  const trimmed = value.trim();

  if (trimmed.length < 2) {
    return 'Минимум 2 символа';
  }

  if (!/^[A-Za-zА-Яа-яЁё\s-]+$/.test(trimmed)) {
    return 'Только буквы, пробелы и дефис';
  }

  return true;
}

export function validateGuests(value: number): true | string {
  if (!value) return 'Обязательное поле';

  if (!Number.isInteger(value)) return 'Только целое число';

  if (value < 1 || value > 12) {
    return 'От 1 до 12 гостей';
  }

  return true;
}

export function validateDate(value: string): true | string {
  if (!value) return 'Обязательное поле';

  const date = new Date(value);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const max = new Date();
  max.setDate(max.getDate() + 90);

  if (date < today) return 'Дата не может быть раньше сегодня';
  if (date > max) return 'Максимум 90 дней вперёд';

  return true;
}

export function validateTime(value: string): true | string {
  if (!value) return 'Обязательное поле';

  const allowed = Array.from({ length: 11 }, (_, i) => `${12 + i}:00`);

  if (!allowed.includes(value)) {
    return 'Выберите корректное время (12:00–22:00)';
  }

  return true;
}