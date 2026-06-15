export const TIME_SLOTS = Array.from({ length: 11 }, (_, i) => {
  const hour = 12 + i;
  return `${hour}:00`;
});