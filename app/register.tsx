import { SafeAreaView, StatusBar, Text, View } from "react-native";
import { Redirect } from "expo-router";

import { AppNav } from "../components/app-nav";
import { AuthForm } from "../components/auth-form";
import { useAuth } from "../contexts/auth-context";
import { screenStyles as styles } from "../styles/shared-styles";

export default function RegisterScreen() {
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
      <View style={styles.content}>
        <AppNav />

        <View style={styles.heroCard}>
          <View style={styles.heroTextBlock}>
            <Text style={styles.heroKicker}>Cadastro</Text>
            <Text style={styles.heroTitle}>Crie sua conta</Text>
            <Text style={styles.heroSubtitle}>
              Informe nome, e-mail e senha para criar um usuário na API.
            </Text>
          </View>
        </View>

        <AuthForm mode="register" />
      </View>
    </SafeAreaView>
  );
}
