import { Stack } from "expo-router";

import { AuthProvider } from "../contexts/auth-context";
import { PostStorageProvider } from "../contexts/post-storage";

export default function RootLayout() {
  return (
    <AuthProvider>
      <PostStorageProvider>
        <Stack screenOptions={{ headerShown: false }} />
      </PostStorageProvider>
    </AuthProvider>
  );
}
