import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing } from '@/theme';

export default function SettingsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>
      <Text style={styles.body}>Privacy, permissions, accessibility, units, export, and data deletion settings will be implemented here.</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, padding: spacing.lg, justifyContent: 'center', backgroundColor: colors.background },
  title: { color: colors.forest, fontSize: 28, fontWeight: '700', marginBottom: spacing.md },
  body: { color: colors.textSecondary, fontSize: 15, lineHeight: 23 }
});
