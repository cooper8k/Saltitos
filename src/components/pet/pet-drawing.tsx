import Svg, { Circle, G, Path, Rect, Ellipse as SvgEllipse, Text } from 'react-native-svg';

import { Fonts } from '@/constants/fonts';
import { STAGE } from '@/constants/pet';
import type { AvatarId } from '@/types';

import {
  ACCESSORY_COLORS as C,
  ADULT,
  BABY,
  FACE_VIEWBOX,
  INK,
  PET_VIEWBOX,
  type CircleDef,
  type Ellipse,
  type PetShape,
} from './pet-shapes';
import { SPECIES, type SpeciesLook } from './pet-species';

type Props = {
  species: AvatarId;
  stage: number;
  width: number;
  /** `face`: solo la carita, recortada en cuadrado (para el avatar). */
  crop?: 'full' | 'face';
};

/** Grosor del contorno (en unidades del dibujo). */
const SW = 4.5;
/** Las dos mitades de la cara: izquierda (-1) y derecha (1). */
const SIDES = [-1, 1] as const;

type Paint = { fill?: string; stroke?: string; sw?: number };

const El = ({ e, fill, stroke = INK, sw = SW }: Paint & { e: Ellipse }) => (
  <SvgEllipse
    cx={e[0]}
    cy={e[1]}
    rx={e[2]}
    ry={e[3]}
    rotation={e[4]}
    originX={e[0]}
    originY={e[1]}
    fill={fill}
    stroke={stroke}
    strokeWidth={sw}
  />
);

const Circ = ({ c, fill, stroke = INK, sw = SW }: Paint & { c: CircleDef }) => (
  <Circle cx={c[0]} cy={c[1]} r={c[2]} fill={fill} stroke={stroke} strokeWidth={sw} />
);

const NONE = { stroke: 'none', sw: 0 } as const;

/** Orejas o copete, detrás de la cabeza. */
function Ears({ look, g }: { look: SpeciesLook; g: PetShape }) {
  const [hx, hy, r] = g.head;
  const fill = look.limbs ?? look.fur;

  if (look.tuft) {
    return (
      <Path
        d={`M${hx - 0.06 * r} ${hy - 0.96 * r}q${-0.16 * r} ${-0.3 * r} ${0.04 * r} ${-0.34 * r}M${hx + 0.04 * r} ${hy - 0.98 * r}q${0.1 * r} ${-0.28 * r} ${0.28 * r} ${-0.2 * r}`}
        stroke={INK}
        strokeWidth={SW}
        strokeLinecap="round"
        fill="none"
      />
    );
  }

  return (
    <>
      {SIDES.map((s) => {
        switch (look.ears) {
          case 'long': {
            const x = hx + s * 0.34 * r;
            return (
              <G key={s}>
                <El e={[x, hy - 1.1 * r, 0.23 * r, 0.6 * r, s * 7]} fill={fill} />
                <El e={[x, hy - 1.06 * r, 0.1 * r, 0.42 * r, s * 7]} fill={look.innerEar} {...NONE} />
              </G>
            );
          }
          case 'round': {
            const x = hx + s * 0.7 * r;
            const y = hy - 0.66 * r;
            return (
              <G key={s}>
                <Circ c={[x, y, 0.27 * r]} fill={fill} />
                {!look.limbs && <Circ c={[x, y, 0.14 * r]} fill={look.innerEar} {...NONE} />}
              </G>
            );
          }
          case 'pointy': {
            const tri = (k: number) =>
              `M${hx + s * 0.94 * r} ${hy - 0.1 * r}L${hx + s * (0.9 - 0.08 * k) * r} ${hy - (0.55 + 0.6 * k) * r}L${hx + s * (0.6 - 0.45 * k) * r} ${hy - (0.68 + 0.22 * k) * r}Z`;
            return (
              <G key={s} strokeLinejoin="round">
                <Path d={tri(1)} fill={fill} stroke={INK} strokeWidth={SW} />
                <Path d={tri(0.62)} fill={look.innerEar} transform={`translate(${-s * 0.06 * r} ${0.06 * r})`} />
              </G>
            );
          }
          default:
            return null;
        }
      })}
    </>
  );
}

/** Cola, asomando por un costado. */
function Tail({ look, g }: { look: SpeciesLook; g: PetShape }) {
  const [bx, by, brx, bry] = g.body;
  switch (look.tail) {
    case 'puff':
      return <Circ c={[bx - brx * 0.92, by + bry * 0.55, brx * 0.28]} fill={look.fur} />;
    case 'stub':
      return <Circ c={[bx + brx * 0.9, by + bry * 0.6, brx * 0.2]} fill={look.fur} />;
    case 'curl': {
      const x = bx + brx * 0.6;
      const y = by + bry * 0.8;
      const d = `M${x} ${y}C${x + 44} ${y + 8} ${x + 52} ${y - 34} ${x + 26} ${y - 40}`;
      return (
        <G fill="none" strokeLinecap="round">
          <Path d={d} stroke={INK} strokeWidth={14 + SW * 2} />
          <Path d={d} stroke={look.fur} strokeWidth={14} />
        </G>
      );
    }
    default:
      return null;
  }
}

/** Ojos grandes con brillos, cachetitos y boquita. */
function Face({ look, g, sleeping }: { look: SpeciesLook; g: PetShape; sleeping: boolean }) {
  const [hx, hy, r] = g.head;
  const ey = hy + 0.1 * r;
  const mouthY = hy + 0.3 * r;

  return (
    <>
      {SIDES.map((s) => {
        const ex = hx + s * 0.36 * r;
        return (
          <G key={s}>
            {look.eyePatch && <El e={[ex, ey + 0.02 * r, 0.19 * r, 0.25 * r, -s * 32]} fill={look.eyePatch} {...NONE} />}
            <El e={[hx + s * 0.6 * r, hy + 0.34 * r, 0.14 * r, 0.085 * r]} fill={C.cheek} {...NONE} />
            {sleeping ? (
              <Path
                d={`M${ex - 0.11 * r} ${ey}q${0.11 * r} ${0.09 * r} ${0.22 * r} 0`}
                stroke={look.eyePatch ? '#ffffff' : INK}
                strokeWidth={SW * 0.8}
                strokeLinecap="round"
                fill="none"
              />
            ) : (
              <>
                <El e={[ex, ey, 0.12 * r, 0.14 * r]} fill={INK} {...NONE} />
                <Circle cx={ex + 0.035 * r} cy={ey - 0.045 * r} r={(look.eyePatch ? 0.055 : 0.05) * r} fill="#ffffff" />
                <Circle cx={ex - 0.035 * r} cy={ey + 0.05 * r} r={0.018 * r} fill="#ffffff" />
              </>
            )}
          </G>
        );
      })}

      {look.mouth === 'w' && (
        <>
          {look.nose && <El e={[hx, mouthY - 0.07 * r, 0.05 * r, 0.035 * r]} fill={look.nose} {...NONE} />}
          <Path
            d={`M${hx - 0.11 * r} ${mouthY}q${0.055 * r} ${0.08 * r} ${0.11 * r} 0q${0.055 * r} ${0.08 * r} ${0.11 * r} 0`}
            stroke={INK}
            strokeWidth={SW * 0.6}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </>
      )}
      {look.mouth === 'bear' && (
        <>
          <El e={[hx, mouthY + 0.04 * r, 0.27 * r, 0.2 * r]} fill={look.muzzle} sw={SW * 0.6} />
          <El e={[hx, mouthY - 0.04 * r, 0.09 * r, 0.065 * r]} fill={INK} {...NONE} />
          <Path
            d={`M${hx} ${mouthY}v${0.08 * r}M${hx - 0.08 * r} ${mouthY + 0.07 * r}q${0.08 * r} ${0.07 * r} ${0.16 * r} 0`}
            stroke={INK}
            strokeWidth={SW * 0.55}
            strokeLinecap="round"
            fill="none"
          />
        </>
      )}
      {look.mouth === 'beak' && (
        <Path
          d={`M${hx - 0.12 * r} ${mouthY - 0.08 * r}L${hx + 0.12 * r} ${mouthY - 0.08 * r}L${hx} ${mouthY + 0.1 * r}Z`}
          fill={look.feet}
          stroke={INK}
          strokeWidth={SW * 0.6}
          strokeLinejoin="round"
        />
      )}
    </>
  );
}

/** Patitas sentadas al frente (con almohadillas si el animalito las tiene). */
function Feet({ look, g }: { look: SpeciesLook; g: PetShape }) {
  return (
    <>
      {[g.footLeft, g.footRight].map((f, i) => (
        <G key={i}>
          <El e={f} fill={look.feet ?? look.fur} />
          {look.pads && (
            <>
              <El e={[f[0], f[1] + f[3] * 0.15, f[2] * 0.42, f[3] * 0.4]} fill={look.pads} {...NONE} />
              {[-1, 0, 1].map((t) => (
                <Circle key={t} cx={f[0] + t * f[2] * 0.45} cy={f[1] - f[3] * 0.48} r={f[3] * 0.17} fill={look.pads} />
              ))}
            </>
          )}
        </G>
      ))}
    </>
  );
}

/** Dibujo de la mascota (el animalito elegido). Gana ropa a medida que sube de etapa. */
export function PetDrawing({ species, stage, width, crop = 'full' }: Props) {
  const look = SPECIES[species];
  const adult = stage >= STAGE.adult;
  const g = adult ? ADULT : BABY;
  const [hx, hy, r] = g.head;
  const [bx, by, brx, bry] = g.body;
  const limbs = look.limbs ?? look.fur;
  const neckY = hy + 0.9 * r;
  const vb = crop === 'face' ? FACE_VIEWBOX : PET_VIEWBOX;
  const armRight: Ellipse = look.wave ? [bx + brx * 0.92, by - bry * 0.62, brx * 0.2, bry * 0.42, 30] : g.armRight;

  return (
    <Svg width={width} height={(width * vb.h) / vb.w} viewBox={`${vb.x} ${vb.y} ${vb.w} ${vb.h}`}>
      <Tail look={look} g={g} />

      {stage >= STAGE.backpack && (
        <Rect x={bx - brx - 14} y={by - bry * 0.7} width={brx * 0.9} height={bry * 1.25} rx={14} fill={C.backpack} stroke={INK} strokeWidth={SW} />
      )}

      <Ears look={look} g={g} />

      {look.merged ? (
        <>
          {/* Una sola silueta: primero el contorno de ambas formas, luego el relleno encima. */}
          <El e={g.body} fill={INK} sw={SW * 2} />
          <Circ c={g.head} fill={INK} sw={SW * 2} />
          <El e={g.body} fill={look.fur} {...NONE} />
          <Circ c={g.head} fill={look.fur} {...NONE} />
        </>
      ) : (
        <El e={g.body} fill={look.fur} />
      )}

      {stage >= STAGE.backpack && (
        <G stroke={C.backpack} strokeWidth={7} strokeLinecap="round" fill="none">
          <Path d={`M${bx - brx * 0.5} ${by - bry * 0.8}q-4 ${bry * 0.7} 4 ${bry * 1.2}`} />
          <Path d={`M${bx + brx * 0.5} ${by - bry * 0.8}q4 ${bry * 0.7} -4 ${bry * 1.2}`} />
        </G>
      )}

      <El e={g.armLeft} fill={limbs} />
      <El e={armRight} fill={limbs} />
      <Feet look={look} g={g} />

      {stage >= STAGE.scarf && (
        <>
          <Rect
            x={hx + 0.22 * r}
            y={neckY}
            width={0.22 * r}
            height={0.55 * r}
            rx={6}
            fill={C.scarfTail}
            stroke={INK}
            strokeWidth={SW * 0.7}
            transform={`rotate(-10 ${hx + 0.33 * r} ${neckY})`}
          />
          <El e={[hx, neckY, 0.7 * r, 0.15 * r]} fill={C.scarf} sw={SW * 0.7} />
        </>
      )}

      {!look.merged && <Circ c={g.head} fill={look.fur} />}

      <Face look={look} g={g} sleeping={stage === STAGE.sleeping} />

      {stage >= STAGE.bow && (
        <G stroke={INK} strokeWidth={SW * 0.6} strokeLinejoin="round">
          <Path
            d={`M${hx - 0.55 * r} ${hy - 0.72 * r}l-${0.26 * r} -${0.16 * r}v${0.32 * r}zM${hx - 0.55 * r} ${hy - 0.72 * r}l${0.26 * r} -${0.16 * r}v${0.32 * r}z`}
            fill={C.bow}
          />
          <Circle cx={hx - 0.55 * r} cy={hy - 0.72 * r} r={0.07 * r} fill={C.bowKnot} />
        </G>
      )}

      {stage >= STAGE.crown && (
        <>
          <Path
            d={`M${hx - 0.3 * r} ${hy - 0.9 * r}L${hx - 0.34 * r} ${hy - 1.26 * r}L${hx - 0.15 * r} ${hy - 1.08 * r}L${hx} ${hy - 1.34 * r}L${hx + 0.15 * r} ${hy - 1.08 * r}L${hx + 0.34 * r} ${hy - 1.26 * r}L${hx + 0.3 * r} ${hy - 0.9 * r}Z`}
            fill={C.crown}
            stroke={INK}
            strokeWidth={SW * 0.7}
            strokeLinejoin="round"
          />
          <Circle cx={hx} cy={hy - 1.04 * r} r={0.06 * r} fill={C.crownGem} />
        </>
      )}

      {stage === STAGE.sleeping && crop === 'full' && (
        <>
          <Text x={hx + 0.8 * r} y={hy - 0.75 * r} fontFamily={Fonts.hand} fontSize={30} fill={C.zzz}>
            z
          </Text>
          <Text x={hx + 1.05 * r} y={hy - 1.1 * r} fontFamily={Fonts.hand} fontSize={22} fill={C.zzz}>
            z
          </Text>
        </>
      )}
    </Svg>
  );
}
