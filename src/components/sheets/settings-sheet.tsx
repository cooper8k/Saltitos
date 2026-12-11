import { Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Button, ButtonRow } from '@/components/ui/button';
import { SegmentedControl, type SegmentOption } from '@/components/ui/segmented-control';
import { SheetHeader } from '@/components/ui/sheet-header';
import { Layout } from '@/constants/layout';
import { DEFAULT_PALETTE, PALETTE_NAMES, PALETTES } from '@/constants/palettes';
import { useAppData } from '@/context/app-data';
import { useAppTheme } from '@/context/app-theme';
import { useSheets } from '@/context/sheets';
import { mixColors } from '@/lib/color';
import { formatJoined } from '@/lib/format';
import type { ThemeMode } from '@/types';

const THEME_OPTIONS: SegmentOption<ThemeMode>[] = [
  { value: 'light', label: 'Claro' },
  { value: 'dark', label: 'Oscuro' },
  { value: 'auto', label: 'Automático' },
];

export function SettingsSheet() {
  const { state, today, setTheme, setPalette } = useAppData();
  const { colors } = useAppTheme();
  const { close } = useSheets();
  const { width } = useWindowDimensions();
  const current = state.cal ?? DEFAULT_PALETTE;
  const columns = width <= 360 ? 2 : 3;

  return (
    <>
      <SheetHeader title="Ajustes" subtitle="Personaliza Saltitos" />

      {state.joined && (
        <View style={[styles.joined, { backgroundColor: mixColors(colors.heat, colors.card, 24) }]}>
          <AppText font="bold" size={15}>
            {formatJoined(state.joined, today)}
          </AppText>
        </View>
      )}

      <AppText font="hand" size={28} style={styles.section}>
        Estilo
      </AppText>
      <SegmentedControl options={THEME_OPTIONS} value={state.theme ?? 'auto'} onChange={setTheme} />
      <AppText size={13} tone="muted">
        Automático sigue el modo de tu celular.
      </AppText>

      <AppText font="hand" size={28} style={styles.section}>
        Color de la app
      </AppText>
      <View accessibilityRole="radiogroup" style={styles.swatches}>
        {PALETTE_NAMES.map((name) => {
          const selected = name === current;
          return (
            <View key={name} style={{ width: `${100 / columns}%`, padding: 4 }}>
              <Pressable
                accessibilityRole="radio"
                accessibilityState={{ selected }}
                onPress={() => setPalette(name)}
                style={[
                  styles.swatch,
                  { backgroundColor: colors.card, borderColor: selected ? colors.ink : colors.line, borderWidth: selected ? 2.5 : 1.5 },
                ]}>
                <View style={[styles.dot, { backgroundColor: PALETTES[name].swatch }]} />
                <AppText font="bold" size={15} numberOfLines={1}>
                  {PALETTES[name].label}
                </AppText>
              </Pressable>
            </View>
          );
        })}
      </View>

      <ButtonRow>
        <Button label="Listo" variant="primary" grow onPress={close} />
      </ButtonRow>
    </>
  );
}

const styles = StyleSheet.create({
  joined: { marginTop: 4, marginBottom: 8, paddingHorizontal: 14, paddingVertical: 10, borderRadius: Layout.radius.lg },
  section: { marginTop: 14, marginBottom: 8 },
  swatches: { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -4 },
  swatch: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    minHeight: 48,
    paddingHorizontal: 10,
    borderRadius: Layout.radius.lg,
  },
  dot: { width: 24, height: 24, borderRadius: 12 },
});
