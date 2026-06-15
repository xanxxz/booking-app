'use client';

import { AnimatePresence, motion } from 'framer-motion';

import BookingForm from '@/components/BookingForm/BookingForm';
import ConfirmationScreen from '@/components/ConfirmationScreen/ConfirmationScreen';
import { useBooking } from '@/hooks/useBooking';

import styles from './page.module.css';

export default function Page() {
  const { status, data, submit, reset } = useBooking();

  return (
    <div className={styles.page}>
      <AnimatePresence mode="wait">
        {status !== 'success' && (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className={styles.wrapper}
          >
            <BookingForm status={status} onSubmit={submit} />
          </motion.div>
        )}

        {status === 'success' && data && (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className={styles.wrapper}
          >
            <ConfirmationScreen data={data} onReset={reset} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}