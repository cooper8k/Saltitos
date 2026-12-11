import { Caveat_600SemiBold, Caveat_700Bold } from '@expo-google-fonts/caveat';
import {
  Nunito_400Regular,
  Nunito_600SemiBold,
  Nunito_700Bold,
  Nunito_800ExtraBold,
} from '@expo-google-fonts/nunito';

/** Fuentes a cargar con `useFonts`. */
export const FONT_ASSETS = {
  Caveat_600SemiBold,
  Caveat_700Bold,
  Nunito_400Regular,
  Nunito_600SemiBold,
  Nunito_700Bold,
  Nunito_800ExtraBold,
};

/** Familias tipográficas: Caveat (a mano) para títulos, Nunito para el resto. */
export const Fonts = {
  hand: 'Caveat_700Bold',
  body: 'Nunito_400Regular',
  semibold: 'Nunito_600SemiBold',
  bold: 'Nunito_700Bold',
  extrabold: 'Nunito_800ExtraBold',
} as const;

export type FontName = keyof typeof Fonts;
