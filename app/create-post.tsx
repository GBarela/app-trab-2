import { SafeAreaView, ScrollView, StatusBar, Text, View } from "react-native";
import { Redirect } from "expo-router";

import { AppNav } from "../components/app-nav";
import { PostComposer } from "../components/post-composer";
import { useAuth } from "../contexts/auth-context";
import { screenStyles as styles } from "../styles/shared-styles";

export default function CreatePostScreen() {
  const { isAuthenticated, isHydrating } = useAuth();

  if (isHydrating) {
    return null;
  }

  if (!isAuthenticated) {
    return <Redirect href="/login" />;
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
            <Text style={styles.heroKicker}>Nova publicação</Text>
            <Text style={styles.heroTitle}>Criar post</Text>
            <Text style={styles.heroSubtitle}>
              Envie título, conteúdo e foto em form-data para publicar um post autenticado.
            </Text>
          </View>
        </View>

        <PostComposer />
      </ScrollView>
    </SafeAreaView>
  );
}
