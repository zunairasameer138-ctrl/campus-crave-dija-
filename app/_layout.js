// Root layout: every screen is shown inside this Stack. We hide the default
// header because we use our own NavBar component.
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" options={{ title: 'Campus Café' }} />
        <Stack.Screen name="about" options={{ title: 'About - Campus Café' }} />
        <Stack.Screen name="contact" options={{ title: "Contact - Campus Café" }} />
      </Stack>
    </>
  );
}
