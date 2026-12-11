import { StyleSheet, View } from 'react-native';

import { AppText } from './app-text';
import { IconButton } from './icon-button';

type Props = {
  title: string;
  onPrevious: () => void;
  onNext: () => void;
  nextDisabled?: boolean;
  titleSize?: number;
  previousLabel?: string;
  nextLabel?: string;
};

/** "‹ Título ›": navegación entre meses o períodos. */
export function NavHeader({
  title,
  onPrevious,
  onNext,
  nextDisabled,
  titleSize = 28,
  previousLabel = 'Anterior',
  nextLabel = 'Siguiente',
}: Props) {
  return (
    <View style={styles.row}>
      <IconButton accessibilityLabel={previousLabel} onPress={onPrevious}>
        ‹
      </IconButton>
      <AppText font="hand" size={titleSize} align="center" style={styles.title}>
        {title}
      </AppText>
      <IconButton accessibilityLabel={nextLabel} onPress={onNext} disabled={nextDisabled}>
        ›
      </IconButton>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 10 },
  title: { flex: 1 },
});
