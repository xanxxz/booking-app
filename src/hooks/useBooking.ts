'use client';

import { useState } from 'react';
import type { BookingFormData, BookingStatus } from '@/types/booking';

export function useBooking() {
  const [status, setStatus] = useState<BookingStatus>('form');
  const [data, setData] = useState<BookingFormData | null>(null);

  const submit = (form: BookingFormData) => {
    setStatus('loading');

    setTimeout(() => {
      setData(form);
      setStatus('success');
    }, 1500);
  };

  const reset = () => {
    setStatus('form');
    setData(null);
  };

  return { status, data, submit, reset };
}