import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing } from '@/theme';

export default function Screen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Insights</Text>
      <Text style={styles.description}>Weekly and monthly trends will appear here after data collection is implemented.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: spacing.lg, justifyContent: 'center', backgroundColor: colors.background },
  title: { fontSize: 28, fontWeight: '700', color: colors.forest, marginBottom: spacing.sm },
  description: { fontSize: 15, lineHeight: 23, color: colors.textSecondary }
});
