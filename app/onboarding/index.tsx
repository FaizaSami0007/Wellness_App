import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing } from '@/theme';

export default function OnboardingScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to your wellness journey</Text>
      <Text style={styles.body}>
        Profile setup, goal selection, permission education, and wellness disclaimers will be implemented here.
      </Text>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, padding: spacing.lg, justifyContent: 'center', backgroundColor: colors.background },
  title: { color: colors.forest, fontSize: 28, fontWeight: '700', marginBottom: spacing.md },
  body: { color: colors.textSecondary, fontSize: 16, lineHeight: 24 }
});
