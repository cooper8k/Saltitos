import type { PaletteName, ThemeColors } from '@/types';

type Pair = [light: string, dark: string];

type PaletteDef = {
  label: string;
  swatch: string;
  background: Pair;
  card: Pair;
  grid: Pair;
  line: Pair;
  /** Segundo tono pastel (sombras de botones, degradados, decoraciones). */
  accent: Pair;
  /** Tono principal pastel (calendario, contorno del conejo, decoraciones). */
  heat: Pair;
  button: Pair;
  ink: Pair;
  muted: Pair;
};

/**
 * Paletas pastel. En modo claro los botones son pastel con texto en tinta;
 * en modo oscuro, pastel claro sobre fondo profundo.
 */
export const PALETTES: Record<PaletteName, PaletteDef> = {
  lavanda: {
    label: 'Lavanda',
    swatch: '#c9b3f2',
    background: ['#f9f5ff', '#0f0c15'],
    card: ['#fffdff', '#211a2b'],
    grid: ['#ebe1fa', '#2b2238'],
    line: ['#ece4f8', '#372c45'],
    accent: ['#f5bfdb', '#e9b8f5'],
    heat: ['#c9b3f2', '#c3abf0'],
    button: ['#d4c0f5', '#dcc8fb'],
    ink: ['#3d2b55', '#efe7fa'],
    muted: ['#8a7aa0', '#b5a8c7'],
  },
  rosado: {
    label: 'Rosado',
    swatch: '#f7bcd4',
    background: ['#fff6fa', '#130c10'],
    card: ['#fffdfe', '#271920'],
    grid: ['#fbe0ec', '#35202c'],
    line: ['#f7e1ea', '#43293a'],
    accent: ['#f9c9b8', '#ffc2da'],
    heat: ['#f7bcd4', '#f3b2cd'],
    button: ['#f8c6db', '#ffd0e3'],
    ink: ['#4a2540', '#f9e8f0'],
    muted: ['#957283', '#c6a9b8'],
  },
  celeste: {
    label: 'Celeste',
    swatch: '#aed9f4',
    background: ['#f4faff', '#0a0f14'],
    card: ['#fdfeff', '#16212a'],
    grid: ['#dbedf9', '#1d2d39'],
    line: ['#dcebf5', '#283a48'],
    accent: ['#c9c3f2', '#b9d8ff'],
    heat: ['#aed9f4', '#9fd0f2'],
    button: ['#b9def5', '#c6e6fb'],
    ink: ['#203a50', '#e6f2fb'],
    muted: ['#667d8e', '#a6b9c7'],
  },
  menta: {
    label: 'Menta',
    swatch: '#a9e2c9',
    background: ['#f4fcf8', '#0a110e'],
    card: ['#fdfffe', '#16231d'],
    grid: ['#d8f1e5', '#1c3027'],
    line: ['#d9efe4', '#273c32'],
    accent: ['#f2e3a7', '#b4ecd3'],
    heat: ['#a9e2c9', '#9adbbf'],
    button: ['#b5e7d0', '#c3efdc'],
    ink: ['#1f3f33', '#e4f6ee'],
    muted: ['#648173', '#a5c1b4'],
  },
  durazno: {
    label: 'Durazno',
    swatch: '#f9c7a9',
    background: ['#fff8f3', '#130d0a'],
    card: ['#fffdfc', '#261b16'],
    grid: ['#fce4d5', '#35251d'],
    line: ['#f6e3d7', '#433229'],
    accent: ['#f7bfd0', '#ffc6a8'],
    heat: ['#f9c7a9', '#f5bd9c'],
    button: ['#facfb4', '#ffd6be'],
    ink: ['#4a2b1d', '#faebe2'],
    muted: ['#937466', '#c9b0a2'],
  },
  amarillo: {
    label: 'Amarillo',
    swatch: '#f5df98',
    background: ['#fffcf0', '#100e08'],
    card: ['#fffefa', '#221e12'],
    grid: ['#f7edc6', '#302a18'],
    line: ['#f2e9c6', '#3e3722'],
    accent: ['#f9c9b0', '#f7dd8a'],
    heat: ['#f5df98', '#efd47e'],
    button: ['#f6e2a3', '#f8e7b0'],
    ink: ['#3f3517', '#f8f1dc'],
    muted: ['#877c5e', '#c3b998'],
  },
};

export const DEFAULT_PALETTE: PaletteName = 'lavanda';

export const PALETTE_NAMES = Object.keys(PALETTES) as PaletteName[];

/** Devuelve los colores de una paleta para el modo claro u oscuro. */
export function resolvePalette(name: PaletteName | undefined, dark: boolean): ThemeColors {
  const p = PALETTES[name ?? DEFAULT_PALETTE] ?? PALETTES[DEFAULT_PALETTE];
  const i = dark ? 1 : 0;
  return {
    background: p.background[i],
    card: p.card[i],
    grid: p.grid[i],
    line: p.line[i],
    accent: p.accent[i],
    heat: p.heat[i],
    button: p.button[i],
    // Sobre botones pastel el texto va en tinta oscura en ambos modos.
    buttonText: dark ? p.card[1] : p.ink[0],
    ink: p.ink[i],
    muted: p.muted[i],
  };
}
