const pad = (n: number) => String(n).padStart(2, '0');

/** Fecha → clave `YYYY-MM-DD` (hora local). */
export const toKey = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

/** Clave `YYYY-MM-DD` → fecha local a medianoche. */
export const parseKey = (key: string) => {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
};

export const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);

export const startOfToday = () => {
  const t = new Date();
  t.setHours(0, 0, 0, 0);
  return t;
};

export const startOfMonth = (d: Date) => new Date(d.getFullYear(), d.getMonth(), 1);

export const addMonths = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth() + n, 1);

export const daysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();

/** Día de la semana empezando en lunes (0 = lunes … 6 = domingo). */
export const weekdayMondayFirst = (d: Date) => (d.getDay() + 6) % 7;

export const daysBetween = (from: Date, to: Date) => Math.round((to.getTime() - from.getTime()) / 864e5);

export const WEEKDAY_INITIALS = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
export const MONTH_INITIALS = ['E', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
