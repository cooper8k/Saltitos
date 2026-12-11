/** [cx, cy, rx, ry, rotación?] */
export type Ellipse = [number, number, number, number, number?];
/** [cx, cy, r] */
export type CircleDef = [number, number, number];

/** Esqueleto común de la mascota: de frente y sentadita, cabezona. */
export type PetShape = {
  head: CircleDef;
  body: Ellipse;
  armLeft: Ellipse;
  armRight: Ellipse;
  footLeft: Ellipse;
  footRight: Ellipse;
};

/** Proporciones adultas (etapa ≥ 2). */
export const ADULT: PetShape = {
  head: [100, 84, 54],
  body: [100, 152, 50, 42],
  armLeft: [56, 150, 11, 18, 22],
  armRight: [144, 150, 11, 18, -22],
  footLeft: [74, 188, 18, 12],
  footRight: [126, 188, 18, 12],
};

/** Proporciones de bebé o dormido (aún más cabezón, cuerpo chico). */
export const BABY: PetShape = {
  head: [100, 98, 58],
  body: [100, 160, 42, 34],
  armLeft: [64, 158, 9, 14, 22],
  armRight: [136, 158, 9, 14, -22],
  footLeft: [80, 188, 15, 10],
  footRight: [120, 188, 15, 10],
};

/** Contorno grueso y ojos (estilo sticker). */
export const INK = '#3a2a33';

/** Colores de la ropa que gana con la racha (iguales para todos los animalitos). */
export const ACCESSORY_COLORS = {
  cheek: '#f7a3c9',
  scarf: '#f48fb8',
  scarfTail: '#e8749f',
  bow: '#b48ce8',
  bowKnot: '#9a6fd8',
  backpack: '#a98be6',
  backpackPocket: '#c6b0f0',
  crown: '#f7d36b',
  crownGem: '#f48fb8',
  zzz: '#9a5fd8',
};

/** Recorte del dibujo completo y de la carita (para el avatar). */
export const PET_VIEWBOX = { x: -12, y: -30, w: 224, h: 238 };
export const FACE_VIEWBOX = { x: 26, y: 6, w: 148, h: 148 };

/** Ancho por defecto según la etapa (el bebé es más chico). */
export const petWidthForStage = (stage: number) => (stage < 2 ? 104 : stage === 2 ? 124 : 132);
