import { StyleSheet } from 'react-native';

import { AppText } from './app-text';

/** Título a mano + subtítulo gris de las hojas inferiores. */
export function SheetHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <>
      <AppText font="hand" size={38}>
        {title}
      </AppText>
      {subtitle ? (
        <AppText tone="muted" style={styles.subtitle}>
          {subtitle}
        </AppText>
      ) : null}
    </>
  );
}

const styles = StyleSheet.create({
  subtitle: { marginTop: 2, marginBottom: 10, textTransform: 'capitalize' },
});
