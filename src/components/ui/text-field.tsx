import { StyleSheet, TextInput, type TextInputProps } from 'react-native';

import { Fonts } from '@/constants/fonts';
import { Layout } from '@/constants/layout';
import { useAppTheme } from '@/context/app-theme';

export function TextField({ style, ...rest }: TextInputProps) {
  const { colors } = useAppTheme();
  return (
    <TextInput
      placeholderTextColor={colors.muted}
      style={[styles.input, { borderColor: colors.line, backgroundColor: colors.background, color: colors.ink }, style]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    flex: 1,
    minHeight: 48,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderWidth: 1.5,
    borderRadius: Layout.radius.lg,
    fontFamily: Fonts.body,
    fontSize: 17,
  },
});
