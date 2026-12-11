export type ThemeMode = 'light' | 'dark' | 'auto';

export type AvatarId = 'bunny' | 'cat' | 'bear' | 'panda' | 'chick';

export type PaletteName ='lavanda' | 'rosado' | 'celeste' | 'menta' | 'durazno' | 'amarillo';

/** Parámetro editable que se mide de nivel 1 a 10. */
export type Param = {
  id: string;
  name: string;
};

/** Registro de un día: id del parámetro → nivel (1–10). */
export type Entry = Record<string, number>;

/** Registros por fecha, con clave `YYYY-MM-DD`. */
export type Entries = Record<string, Entry>;

export type AppState = {
  params: Param[];
  entries: Entries;
  /** true mientras se muestran los datos de ejemplo. */
  sample?: boolean;
  name?: string;
  /** Fechas (`YYYY-MM-DD`) en que se cambió el nombre (el primero, en la bienvenida, no cuenta). */
  nameChanges?: string[];
  /** Animalito elegido como avatar. */
  avatar?: AvatarId;
  /** Fecha (`YYYY-MM-DD`) en que la persona se unió. */
  joined?: string;
  theme?: ThemeMode;
  cal?: PaletteName;
};

/** Período de los gráficos y estadísticas: semana, mes o año. */
export type PeriodMode = 'w' | 'm' | 'y';

export type ThemeColors = {
  background: string;
  card: string;
  grid: string;
  line: string;
  accent: string;
  heat: string;
  button: string;
  buttonText: string;
  ink: string;
  muted: string;
};
