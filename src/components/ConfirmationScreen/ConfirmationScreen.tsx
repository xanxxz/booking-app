'use client';

import type { BookingFormData } from '@/types/booking';
import styles from './ConfirmationScreen.module.css';
import { formatDateRu } from '@/utils/formatDate';
import Button from '../UI/Button/Button';
import { FaCheckCircle } from 'react-icons/fa';

type Props = {
  data: BookingFormData;
  onReset: () => void;
};


export default function ConfirmationScreen({ data, onReset }: Props) {
  
  return (
    <section className={styles.card} aria-label='Booking confirmed'>
      <div className={styles.icon}>
        <FaCheckCircle />
      </div>

      <h2 className={styles.title}>Бронь подтверждена</h2>

      <p className={styles.subtitle}>
        Мы сохранили вашу бронь и подготовим столик к вашему визиту
      </p>

      <div className={styles.details}>
        <div className={styles.row}>
          <span>Имя</span>
          <strong>{data.name}</strong>
        </div>

        <div className={styles.row}>
          <span>Дата</span>
          <strong>{formatDateRu(data.date)}</strong>
        </div>

        <div className={styles.row}>
          <span>Время</span>
          <strong>{data.time}</strong>
        </div>

        <div className={styles.row}>
          <span>Гости</span>
          <strong>{data.guests}</strong>
        </div>
      </div>

      <Button onClick={onReset} type='button'>
        Забронировать ещё
      </Button>
    </section>
  );
}