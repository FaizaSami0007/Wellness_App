import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing } from '@/theme';

export default function HeartRateScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pulse check</Text>
      <Text style={styles.body}>
        Camera-based pulse measurement is not enabled in this scaffold. It must be implemented with native frame processing, signal-quality checks, and a documented validation protocol before users can rely on its readings.
      </Text>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, padding: spacing.lg, justifyContent: 'center', backgroundColor: colors.background },
  title: { color: colors.forest, fontSize: 28, fontWeight: '700', marginBottom: spacing.md },
  body: { color: colors.textSecondary, fontSize: 15, lineHeight: 23 }
});
