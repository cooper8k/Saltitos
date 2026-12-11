import { Pressable, StyleSheet, View } from 'react-native';

import { Layout } from '@/constants/layout';
import { useAppTheme } from '@/context/app-theme';

import { AppText } from './app-text';

export type SegmentOption<T extends string> = { value: T; label: string };

type Props<T extends string> = {
  options: SegmentOption<T>[];
  value: T;
  onChange: (value: T) => void;
};

export function SegmentedControl<T extends string>({ options, value, onChange }: Props<T>) {
  const { colors } = useAppTheme();
  return (
    <View
      accessibilityRole="radiogroup"
      style={[styles.group, { backgroundColor: colors.card, borderColor: colors.line }]}>
      {options.map((o) => {
        const selected = o.value === value;
        return (
          <Pressable
            key={o.value}
            accessibilityRole="radio"
            accessibilityState={{ selected }}
            onPress={() => onChange(o.value)}
            style={[styles.option, selected && { backgroundColor: colors.button }]}>
            <AppText font="extrabold" size={15} color={selected ? colors.buttonText : colors.ink}>
              {o.label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  group: {
    flexDirection: 'row',
    borderWidth: 1.5,
    borderRadius: Layout.radius.lg,
    padding: 4,
    gap: 4,
    marginBottom: 12,
  },
  option: {
    flex: 1,
    minHeight: 40,
    borderRadius: Layout.radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
