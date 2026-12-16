export function num(n: number, digits = 0): string {
  return n.toLocaleString('ru-RU', { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

export function money(n: number): string {
  return n >= 1e6 ? `${num(n / 1e6, 2)}\u00A0млн\u00A0₽` : `${num(Math.round(n / 1000) * 1000)}\u00A0₽`;
}

export function years(v: number): string {
  const n = Math.round(v * 10) / 10;
  if (n % 1) return `${num(n, 1)}\u00A0года`;
  const h = n % 100;
  const m = n % 10;
  return `${n}\u00A0${h > 10 && h < 20 ? 'лет' : m === 1 ? 'год' : m > 1 && m < 5 ? 'года' : 'лет'}`;
}
