export function normalizeUzPhone(input: string): string {
  const digits = input.replace(/\D/g, '');
  if (digits.startsWith('998') && digits.length === 12) return `+${digits}`;
  if (digits.length === 9) return `+998${digits}`;
  throw new Error('Noto''g''ri O''zbekiston telefon raqami (+998 XX XXX XX XX)');
}

export function validateStirInn(stir: string): boolean {
  return /^\d{9}$/.test(stir.trim());
}

export function formatUZS(amount: number): string {
  return `${Math.round(amount).toLocaleString('ru-RU')} so'm`;
}
