'use client';

import { useForm, Controller } from 'react-hook-form';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

import { formatPhone } from '@/utils/formatPhone';

import Input from '@/components/UI/Input/Input';
import Select from '@/components/UI/Select/Select';
import Button from '@/components/UI/Button/Button';

import { TIME_SLOTS } from '@/utils/timeSlots';
import {
  validateName,
  validatePhone,
  validateDate,
  validateGuests,
  validateTime,
} from '@/utils/validation';

import type { BookingFormData, BookingStatus } from '@/types/booking';

import styles from './BookingForm.module.css';

type Props = {
  onSubmit: (data: BookingFormData) => void;
  status: BookingStatus;
};

export default function BookingForm({ onSubmit, status }: Props) {
  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormData>({
    mode: 'onBlur',
  });

  const submit = (data: BookingFormData) => {
    onSubmit(data);
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhone(e.target.value);

    setValue('phone', formatted, {
      shouldValidate: true,
      shouldDirty: true,
    });
  };

  const today = new Date();

  const maxDate = new Date(
    today.getTime() + 90 * 24 * 60 * 60 * 1000
  );

  const loading = status === 'loading' || isSubmitting;

  return (
    <section className={styles.card} aria-label="Booking form">
      <h1 className={styles.title}>Бронирование столика</h1>

      <form onSubmit={handleSubmit(submit)} className={styles.form}>
        <Input
          label='Имя'
          placeholder='Введите имя'
          error={errors.name?.message}
          disabled={loading}
          {...register('name', {
            required: 'Обязательное поле',
            validate: validateName,
          })}
        />

        <Input
          label='Телефон'
          placeholder='+7 999 123 45 67'
          error={errors.phone?.message}
          disabled={loading}
          {...register('phone', {
            required: 'Обязательное поле',
            validate: validatePhone,
            onChange: handlePhoneChange,
          })}
        />
        
        <Controller
          control={control}
          name='date'
          rules={{ required: 'Обязательное поле', validate: validateDate }}
          render={({ field }) => {
            const hasError = !!errors.date;

            return (
              <div className={`${styles.field} ${hasError ? styles.fieldError : ''}`}>
                <label className={styles.label}>Дата</label>

                <DatePicker
                  selected={field.value ? new Date(field.value) : null}
                  onChange={(date: Date | null) =>
                    field.onChange(date ? date.toISOString().split('T')[0] : '')
                  }
                  minDate={today}
                  maxDate={maxDate}
                  dateFormat='dd.MM.yyyy'
                  locale='ru'
                  placeholderText='Выберите дату'
                  disabled={loading}
                  className={styles.input}
                />

                {errors.date?.message && (
                  <span className={styles.error}>{errors.date.message}</span>
                )}
              </div>
            );
          }}
        />

        <Controller
          control={control}
          name="time"
          rules={{ validate: validateTime }}
          render={({ field }) => (
            <Select
              label='Время'
              value={field.value}
              onChange={(value) => {
                field.onChange(value);
              }}
              error={errors.time?.message}
              options={TIME_SLOTS.map((t) => ({
                value: t,
                label: t,
              }))}
            />
          )}
        />

        <Input
          label='Гости'
          type='number'
          min={1}
          max={12}
          error={errors.guests?.message}
          disabled={loading}
          placeholder='Количество гостей'
          {...register('guests', {
            required: 'Обязательное поле',
            valueAsNumber: true,
            validate: validateGuests,
          })}
        />

        <Button loading={loading} type='submit'>
          {loading ? 'Бронирую...' : 'Забронировать'}
        </Button>
      </form>
    </section>
  );
}