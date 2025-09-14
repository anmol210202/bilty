import { Stack } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { MD3LightTheme, PaperProvider } from "react-native-paper";
import { SafeAreaProvider } from "react-native-safe-area-context";
import "./globals.css";
// import { useColorScheme } from "react-native";

export default function RootLayout() {
  const theme = {
    ...MD3LightTheme, // or MD3DarkTheme
    roundness: 2,
  };
  return (
    <GestureHandlerRootView>
      <SafeAreaProvider>
        <PaperProvider theme={theme}>
          <Stack screenOptions={{ headerShown: false }} />
        </PaperProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
