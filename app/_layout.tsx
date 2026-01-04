import { Stack } from "expo-router";
import { ThemeProvider } from "./contexts/ThemeContext";
import { LanguageProvider } from "./contexts/LanguageContext";

export default function RootLayout() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <Stack 
          screenOptions={{
            title: "SYP",
            headerShown: false, // We'll handle header in individual screens
          }}
        />
      </LanguageProvider>
    </ThemeProvider>
  );
}
