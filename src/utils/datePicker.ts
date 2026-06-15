import { registerLocale } from 'react-datepicker';
import { ru } from 'date-fns/locale';

let initialized = false;

export const initDatePickerLocale = () => {
  if (initialized) return;

  registerLocale('ru', ru);
  initialized = true;
};