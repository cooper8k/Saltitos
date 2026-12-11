import type { AvatarId } from '@/types';

/** Lo que cambia de un animalito a otro sobre el mismo esqueleto. */
export type SpeciesLook = {
  fur: string;
  ears: 'long' | 'round' | 'pointy' | 'none';
  innerEar: string;
  tail: 'puff' | 'curl' | 'stub' | 'none';
  mouth: 'w' | 'bear' | 'beak';
  /** Color de patitas y orejas cuando son distintas del pelaje (panda, pollito). */
  limbs?: string;
  feet?: string;
  /** Naricita rosada sobre la boca (conejo). */
  nose?: string;
  /** Hocico claro (oso). */
  muzzle?: string;
  /** Manchas alrededor de los ojos (panda). */
  eyePatch?: string;
  /** Almohadillas en las patitas (oso). */
  pads?: string;
  /** Copete sobre la cabeza (pollito). */
  tuft?: boolean;
  /** Cabeza y cuerpo en una sola forma, sin línea de cuello (pollito). */
  merged?: boolean;
  /** Saluda con una patita (panda). */
  wave?: boolean;
};

export const SPECIES: Record<AvatarId, SpeciesLook> = {
  bunny: {
    fur: '#ffffff',
    ears: 'long',
    innerEar: '#f9c4dc',
    tail: 'puff',
    mouth: 'w',
    nose: '#f48fb8',
  },
  cat: {
    fur: '#fff4ea',
    ears: 'pointy',
    innerEar: '#f9c4dc',
    tail: 'curl',
    mouth: 'w',
  },
  bear: {
    fur: '#e8c9a6',
    ears: 'round',
    innerEar: '#f6e2cc',
    tail: 'stub',
    mouth: 'bear',
    muzzle: '#f8ead9',
    pads: '#f6c6c6',
  },
  panda: {
    fur: '#ffffff',
    ears: 'round',
    innerEar: '#3d3a45',
    tail: 'stub',
    mouth: 'w',
    limbs: '#3d3a45',
    feet: '#3d3a45',
    eyePatch: '#3d3a45',
    wave: true,
  },
  chick: {
    fur: '#fbe38e',
    ears: 'none',
    innerEar: '#fbe38e',
    tail: 'none',
    mouth: 'beak',
    feet: '#f6a77a',
    tuft: true,
    merged: true,
  },
};
