import type { Param } from '@/types';

/** Un color pastel por parámetro: rosa, lavanda, durazno, menta, lila, amarillo, celeste y coral. */
export const PARAM_COLORS = [
  '#f4a6c6',
  '#b9a5f0',
  '#f8b994',
  '#8fd6bf',
  '#dca6e6',
  '#f3d27f',
  '#9fcbf0',
  '#f2a49c',
];

export const DEFAULT_PARAM_NAMES = [
  'Estado de ánimo',
  'Nivel de energía',
  'Calidad del sueño',
  'Motivación',
  'Tranquilidad',
];

/** Cuántos parámetros se pueden seguir como máximo (uno por color). */
export const MAX_PARAMS = PARAM_COLORS.length;
export const MIN_PARAMS = 1;

/** Opciones listas para elegir, para no tener que pensar un nombre. */
export const PARAM_OPTIONS: { emoji: string; name: string }[] = [
  { emoji: '😊', name: 'Estado de ánimo' },
  { emoji: '⚡', name: 'Nivel de energía' },
  { emoji: '😴', name: 'Calidad del sueño' },
  { emoji: '🎯', name: 'Motivación' },
  { emoji: '🍃', name: 'Tranquilidad' },
  { emoji: '🧠', name: 'Concentración' },
  { emoji: '📚', name: 'Productividad' },
  { emoji: '🏃', name: 'Actividad física' },
  { emoji: '🍎', name: 'Alimentación' },
  { emoji: '💧', name: 'Hidratación' },
  { emoji: '💬', name: 'Vida social' },
  { emoji: '💗', name: 'Amor propio' },
  { emoji: '🎨', name: 'Creatividad' },
  { emoji: '🙏', name: 'Gratitud' },
  { emoji: '🌳', name: 'Tiempo al aire libre' },
  { emoji: '🫶', name: 'Autocuidado' },
];

export const LEVEL_MIN = 1;
export const LEVEL_MAX = 10;
export const DEFAULT_LEVEL = 5;

export const paramColor = (index: number) => PARAM_COLORS[index % PARAM_COLORS.length];

export const defaultParamName = (index: number) => `Parámetro ${index + 1}`;

export const createDefaultParams = (): Param[] =>
  DEFAULT_PARAM_NAMES.map((name, i) => ({ id: `p${i + 1}`, name }));

/** Id único para un parámetro nuevo (no reutiliza ids de parámetros borrados). */
export const newParamId = () => `p${Date.now().toString(36)}`;

export const NAME_MAX_LENGTH = 24;
export const PARAM_NAME_MAX_LENGTH = 28;
