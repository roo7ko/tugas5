// app/_layout.js 
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
      <Stack>
          <Stack.Screen name="index" options={{ title: "Login Form" }}/>
          <Stack.Screen name="register" options={{ title: "Daftar Akun" }} />
          <Stack.Screen name="home" 
                           options={{ title: "Dashboard", headerTitleAlign: "center" }} />
      </Stack>
    
        );
   }