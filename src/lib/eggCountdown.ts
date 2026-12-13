export function formatEggCountdown(ms: number): string {
  if (!Number.isFinite(ms)) return 'Время уточняется';
  if (ms <= 0) return 'Почти вылупилось…';
  const seconds = Math.ceil(ms / 1000);
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor(seconds / 3600) % 24;
  const minutes = Math.floor(seconds / 60) % 60;
  const remainder = seconds % 60;
  if (days > 0) return `${days} дн ${hours} ч`;
  if (hours > 0) return `${hours} ч ${minutes} мин`;
  if (minutes > 0) return `${minutes} мин ${remainder} сек`;
  return `${remainder} сек`;
}
