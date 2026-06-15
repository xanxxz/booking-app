'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './Select.module.css';

type Option = { value: string; label: string };

type Props = {
  label?: string;
  error?: string;
  options: Option[];
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
};

export default function Select({
  label,
  error,
  options,
  value,
  onChange,
  placeholder = 'Выберите',
}: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const selected = options.find((o) => o.value === value);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }, []);

  return (
    <div className={styles.wrapper} ref={ref}>
      {label && <label className={styles.label}>{label}</label>}

      <div
        className={`${styles.control} ${error ? styles.error : ''}`}
        onClick={() => setOpen((v) => !v)}
      >
        {selected?.label || placeholder}

        <span className={styles.arrow}>▾</span>
      </div>

      {open && (
        <div className={styles.dropdown}>
          {options.map((o) => (
            <div
              key={o.value}
              className={styles.option}
              onClick={() => {
                onChange?.(o.value);
                setOpen(false);
              }}
            >
              {o.label}
            </div>
          ))}
        </div>
      )}

      {error && <span className={styles.errorText}>{error}</span>}
    </div>
  );
}