import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { initializeDatabase } from '@/database';

export default function RootLayout() {
  useEffect(() => {
    initializeDatabase().catch((error) => {
      // Replace with structured, privacy-safe error reporting.
      console.error('Database initialization failed', error);
    });
  }, []);

  return (
    <>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="onboarding" />
        <Stack.Screen name="heart-rate/index" />
        <Stack.Screen name="settings/index" />
      </Stack>
    </>
  );
}
