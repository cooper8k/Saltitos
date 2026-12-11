import type { AvatarId } from '@/types';

import { avatarInfo } from './avatars';

export type PetStage = {
  /** Días de racha necesarios para llegar a esta etapa. */
  minDays: number;
  title: string;
  /** Lo que se gana al llegar (para el texto "Faltan N días para …"). */
  prize?: string;
};

/** Etapas de Saltitos según la racha. El índice es la etapa (0 = durmiendo). */
export const PET_STAGES: PetStage[] = [
  { minDays: 0, title: 'Durmiendo' },
  { minDays: 1, title: 'Bebé', prize: 'despertarlo' },
  { minDays: 3, title: 'Adulto', prize: 'que crezca' },
  { minDays: 7, title: 'Con bufanda', prize: 'su bufanda' },
  { minDays: 14, title: 'Con lazo', prize: 'su lazo' },
  { minDays: 21, title: 'Con mochila', prize: 'su mochila' },
  { minDays: 30, title: 'Con corona', prize: 'su corona' },
];

export const STAGE = {
  sleeping: 0,
  baby: 1,
  adult: 2,
  scarf: 3,
  bow: 4,
  backpack: 5,
  crown: 6,
} as const;

/** Nombre de la etapa para el animalito elegido ("Gatito bebé", "Oso", "Con bufanda"…). */
export function stageTitle(stage: number, species: AvatarId) {
  if (stage === STAGE.baby) return avatarInfo(species).baby;
  if (stage === STAGE.adult) return avatarInfo(species).adult;
  return PET_STAGES[stage].title;
}

/** Mensaje al subir de etapa. */
export function stageUpMessage(stage: number, species: AvatarId) {
  if (stage === STAGE.baby) return `¡Saltitos despertó! Es un ${avatarInfo(species).baby.toLowerCase()}`;
  if (stage === STAGE.adult) return '¡Saltitos creció!';
  return `¡Saltitos ganó ${PET_STAGES[stage].prize}!`;
}
