import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { theme } from "@/constants/theme";

export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: theme.colors.background },
          headerTintColor: theme.colors.text,
          headerTitleStyle: { fontWeight: "800" },
          contentStyle: { backgroundColor: theme.colors.background }
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="categorias" options={{ title: "Categorias" }} />
        <Stack.Screen name="favoritos" options={{ title: "Favoritos" }} />
        <Stack.Screen name="configuracoes" options={{ title: "Configuracoes" }} />
        <Stack.Screen name="detalhes/[id]" options={{ title: "Detalhes" }} />
        <Stack.Screen name="serie/[id]" options={{ title: "Serie" }} />
        <Stack.Screen name="player/[id]" options={{ title: "Player" }} />
        <Stack.Screen name="leitor/[id]" options={{ title: "Leitor" }} />
      </Stack>
    </>
  );
}
