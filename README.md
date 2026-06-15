# Booking App

Приложение для бронирования столика с формой, валидацией и экраном подтверждения.

## Стек
- Next.js 16 (App Router)
- React 19 + TypeScript
- React Hook Form
- react-datepicker
- date-fns
- framer-motion
- react-icons
- CSS Modules

## Запуск проекта

Установка зависимостей:

```bash
npm install
```

Запуск в режиме разработки:

```bash
npm run dev
```

Сборка и запуск production:

```bash
npm run build
npm run start
```

## Архитектура

Проект разделён на три слоя: UI-компоненты, бизнес-логика (хуки) и утилиты.

- UI: переиспользуемые компоненты (`Input`, `Select`, `Button`, `DateField`) без бизнес-логики, управляемые через props; поддерживают состояния `error`, `loading`, `disabled`.
- Логика бронирования: хук `useBooking` с состояниями `form` → `loading` → `success`, функция отправки формы (mock через `setTimeout`), хранение данных и сброс состояния.
- Utils: чистые функции и константы (`validateName`, `validatePhone`, `validateDate`, `validateGuests`, `validateTime`, `formatPhone`, `formatDateRu`, `TIME_SLOTS`) для переиспользования и тестируемости.

## Форма бронирования

Поля:

- Имя
- Телефон (маска + автоформат)
- Дата (от сегодня до +90 дней)
- Время (диапазон 12:00–22:00)
- Гости (1–12)

Валидация реализована кастомными синхронными функциями и интегрирована с `react-hook-form`. Ошибки отображаются под полями.

## UI особенности

- Кастомный `Select` с анимациями на `framer-motion`.
- Маска телефона и автоформатирование.
- Поддержка состояний `loading` и `disabled` для кнопок и полей.
- Иконка галочки на экране подтверждения из `react-icons`.

## Состояния приложения

```ts
type BookingStatus = 'form' | 'loading' | 'success'
```

## Принятые решения

- Использование `react-hook-form` + `Controller` для интеграции с кастомными компонентами.
- Разделение UI и бизнес-логики для лучшей поддерживаемости.
- `utils-first` подход: чистые функции в отдельной папке.
- Локальное состояние — Redux/Zustand не используются как избыточные для этого проекта.

## Что можно улучшить

- Заменить `setTimeout` на реальный API.
- Добавить схемы валидации через Zod вместо ручной валидации.
- Добавить toast-уведомления для success/error.
- Улучшить доступность кастомного `Select` (keyboard nav, aria).
- Добавить unit-тесты для `utils` и формы.

## Структура (рекомендации по файлам)

- UI-компоненты: `src/components/UI/*`
- Форма бронирования: `src/components/BookingForm/BookingForm.tsx`
- Экран подтверждения: `src/components/ConfirmationScreen/ConfirmationScreen.tsx`
- Хук бронирования: `src/hooks/useBooking.ts`
- Утилиты: `src/utils/*`