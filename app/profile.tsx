import { useEffect } from "react";
import { Alert, Platform, Pressable, SafeAreaView, ScrollView, StatusBar, Text, View } from "react-native";
import { Redirect, useRouter } from "expo-router";

import { AppNav } from "../components/app-nav";
import { AvatarView } from "../components/avatar-view";
import { PostCard } from "../components/post-card";
import { useAuth } from "../contexts/auth-context";
import { usePostStorage } from "../contexts/post-storage";
import { profileStyles as styles, screenStyles as sharedStyles } from "../styles/shared-styles";

export default function Profile() {
  const router = useRouter();
  const { logout, user, isAuthenticated, isHydrating } = useAuth();
  const { deletePost, loadMyPosts, myPosts, isMyPostsLoading, myPostsError } = usePostStorage();

  useEffect(() => {
    if (isAuthenticated) {
      void loadMyPosts();
    }
  }, [isAuthenticated, loadMyPosts]);

  if (isHydrating) {
    return null;
  }

  if (!isAuthenticated || !user) {
    return <Redirect href="/login" />;
  }

  function handleLogout() {
    void logout().then(() => router.replace("/login"));
  }

  function confirmDelete(postId: number) {
    const shouldDelete =
      Platform.OS === "web"
        ? window.confirm("Deseja apagar este post definitivamente?")
        : true;

    if (!shouldDelete) {
      return;
    }

    if (Platform.OS === "web") {
      void deletePost(postId);
      return;
    }

    Alert.alert("Excluir post", "Deseja apagar este post definitivamente?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Excluir",
        style: "destructive",
        onPress: () => {
          void deletePost(postId);
        },
      },
    ]);
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <AppNav />

        <View style={sharedStyles.heroCard}>
          <AvatarView avatarId={user.avatarId} size={84} />

          <View style={sharedStyles.heroTextBlock}>
            <Text style={sharedStyles.heroKicker}>Conta autenticada</Text>
            <Text style={sharedStyles.heroTitle}>{user.name}</Text>
            <Text style={sharedStyles.heroSubtitle}>{user.email}</Text>
          </View>
        </View>

        <View style={styles.infoGrid}>
          <View style={styles.infoCard}>
            <Text style={styles.infoLabel}>ID</Text>
            <Text style={styles.infoValue}>{user.id}</Text>
          </View>
          <View style={styles.infoCard}>
            <Text style={styles.infoLabel}>Sessão</Text>
            <Text style={styles.infoValue}>ativa</Text>
          </View>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Meus posts</Text>
          <Text style={styles.sectionText}>
            Aqui você vê seus posts recentes e pode removê-los com confirmação.
          </Text>

          {isMyPostsLoading ? (
            <Text style={sharedStyles.mutedText}>Carregando seus posts...</Text>
          ) : myPostsError ? (
            <Text style={sharedStyles.errorText}>{myPostsError}</Text>
          ) : myPosts.length === 0 ? (
            <Text style={sharedStyles.mutedText}>Nenhum post encontrado para sua conta.</Text>
          ) : (
            <View style={sharedStyles.stackGap}>
              {myPosts.map((post) => (
                <PostCard key={post.id} post={post} canDelete onDelete={() => confirmDelete(post.id)} />
              ))}
            </View>
          )}
        </View>

        <Pressable style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutButtonText}>Sair da conta</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

