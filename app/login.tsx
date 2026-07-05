import { SafeAreaView, ScrollView, StatusBar, Text, View } from "react-native";
import { Redirect } from "expo-router";

import { AppNav } from "../components/app-nav";
import { AuthForm } from "../components/auth-form";
import { useAuth } from "../contexts/auth-context";
import { screenStyles as styles } from "../styles/shared-styles";

export default function LoginScreen() {
  const { isAuthenticated, isHydrating } = useAuth();

  if (isHydrating) {
    return null;
  }

  if (isAuthenticated) {
    return <Redirect href="/posts" />;
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <AppNav />

        <View style={styles.heroCard}>
          <View style={styles.heroTextBlock}>
            <Text style={styles.heroKicker}>Simple API</Text>
            <Text style={styles.heroTitle}>Acesse sua conta</Text>
            <Text style={styles.heroSubtitle}>
              Entre para usar os endpoints protegidos e salvar o JWT localmente.
            </Text>
          </View>
        </View>

        <AuthForm mode="login" />
      </ScrollView>
    </SafeAreaView>
  );
}
