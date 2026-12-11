import type { AvatarId } from '@/types';

/** Animalitos para el avatar (y la mascota), con su nombre y color de fondo pastel. */
export type AvatarInfo = {
  id: AvatarId;
  label: string;
  background: string;
  /** Nombre de la mascota en la tarjeta de racha según crece. */
  baby: string;
  adult: string;
};

export const AVATARS: AvatarInfo[] = [
  { id: 'bunny', label: 'Conejito', background: '#fbd9e8', baby: 'Conejo bebé', adult: 'Conejo' },
  { id: 'cat', label: 'Gatito', background: '#fde3c8', baby: 'Gatito bebé', adult: 'Gato' },
  { id: 'bear', label: 'Osito', background: '#eadccd', baby: 'Osito bebé', adult: 'Oso' },
  { id: 'panda', label: 'Panda', background: '#dcefe4', baby: 'Panda bebé', adult: 'Panda' },
  { id: 'chick', label: 'Pollito', background: '#fff1b8', baby: 'Pollito bebé', adult: 'Pollito' },
];

export const avatarInfo = (id: AvatarId) => AVATARS.find((a) => a.id === id) ?? AVATARS[0];
