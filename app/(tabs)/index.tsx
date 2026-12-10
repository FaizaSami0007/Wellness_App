import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors, spacing } from '@/theme';

function MetricCard({ title, value, hint }: { title: string; value: string; hint: string }) {
  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.hint}>{hint}</Text>
    </View>
  );
}

export default function HomeScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.eyebrow}>YOUR DAILY WELLNESS</Text>
      <Text style={styles.heading}>A little better, every day.</Text>
      <Text style={styles.subheading}>Your overview will become more personal as you log your day.</Text>
      <MetricCard title="Steps" value="—" hint="Connect step tracking in a future implementation phase" />
      <MetricCard title="Water" value="0 ml" hint="Your daily hydration log" />
      <MetricCard title="Latest pulse" value="—" hint="No reading recorded" />
      <Text style={styles.disclaimer}>
        Wellness information is educational and is not a medical diagnosis.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: spacing.lg, gap: spacing.md, backgroundColor: colors.background, flexGrow: 1 },
  eyebrow: { color: colors.sage, fontSize: 12, fontWeight: '700', letterSpacing: 1.4, marginTop: spacing.lg },
  heading: { color: colors.forest, fontSize: 30, fontWeight: '700' },
  subheading: { color: colors.textSecondary, fontSize: 15, lineHeight: 22, marginBottom: spacing.sm },
  card: { backgroundColor: colors.surface, borderRadius: 20, padding: spacing.lg, borderWidth: 1, borderColor: colors.border, gap: 7 },
  cardTitle: { color: colors.textSecondary, fontSize: 14, fontWeight: '600' },
  value: { color: colors.forest, fontSize: 28, fontWeight: '700' },
  hint: { color: colors.textSecondary, fontSize: 12, lineHeight: 18 },
  disclaimer: { color: colors.textSecondary, fontSize: 12, lineHeight: 18, marginTop: spacing.md }
});
