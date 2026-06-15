'use client';

import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

import styles from './DateField.module.css';

type Props = {
  label: string;
  value?: string;
  onChange: (value: string) => void;
  error?: string;
  disabled?: boolean;
  minDate?: Date;
  maxDate?: Date;
  placeholder?: string;
};

export default function DateField({
  label,
  value,
  onChange,
  error,
  disabled,
  minDate,
  maxDate,
  placeholder = 'Выберите дату',
}: Props) {
  const hasError = Boolean(error);

  return (
    <div className={`${styles.field} ${hasError ? styles.fieldError : ''}`}>
      <label className={styles.label}>{label}</label>

      <DatePicker
        selected={value ? new Date(value) : null}
        onChange={(date: Date | null) =>
          onChange(date ? date.toISOString().split('T')[0] : '')
        }
        minDate={minDate}
        maxDate={maxDate}
        dateFormat='dd.MM.yyyy'
        locale='ru'
        placeholderText={placeholder}
        disabled={disabled}
        className={styles.input}
      />

      {error && <span className={styles.error}>{error}</span>}
    </div>
  );
}