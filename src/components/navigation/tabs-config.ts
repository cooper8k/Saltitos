import type { IconName } from '@/components/ui/icon';

/** Pestañas de la barra inferior, en orden. `name` es el nombre del archivo de ruta en `app/(tabs)`. */
export const TABS: { name: string; label: string; icon: IconName }[] = [
  { name: 'index', label: 'Calendario', icon: 'calendar' },
  { name: 'graficos', label: 'Gráficos', icon: 'chart' },
  { name: 'estadisticas', label: 'Estadísticas', icon: 'stats' },
  { name: 'parametros', label: 'Parámetros', icon: 'sliders' },
];
