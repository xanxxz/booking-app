'use client';

import { useEffect } from 'react';
import { initDatePickerLocale } from '@/utils/datePicker';

export default function AppProviders({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    initDatePickerLocale();
  }, []);

  return <>{children}</>;
}