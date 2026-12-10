import { Redirect } from 'expo-router';

export default function Index() {
  // Onboarding completion routing will be added with the onboarding feature.
  return <Redirect href="/(tabs)" />;
}
