import { useEffect } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Pressable,
  SafeAreaView,
  StatusBar,
  Text,
  View,
  Platform,
} from "react-native";
import { Redirect } from "expo-router";

import { AppNav } from "../components/app-nav";
import { PostCard } from "../components/post-card";
import { useAuth } from "../contexts/auth-context";
import { usePostStorage } from "../contexts/post-storage";
import { screenStyles as styles } from "../styles/shared-styles";

export default function PostsScreen() {
  const { isAuthenticated, isHydrating, user } = useAuth();
  const {
    deletePost,
    error,
    hasNextPage,
    isDeleting,
    isLoading,
    isLoadingMore,
    loadInitialPosts,
    loadMorePosts,
    posts,
  } = usePostStorage();

  useEffect(() => {
    if (isAuthenticated && posts.length === 0) {
      void loadInitialPosts();
    }
  }, [isAuthenticated, loadInitialPosts, posts.length]);

  if (isHydrating) {
    return null;
  }

  if (!isAuthenticated) {
    return <Redirect href="/login" />;
  }

  function confirmDelete(postId: number) {
    const shouldDelete =
      Platform.OS === "web"
        ? window.confirm("Tem certeza que deseja remover este post?")
        : true;

    if (!shouldDelete) {
      return;
    }

    if (Platform.OS === "web") {
      void deletePost(postId);
      return;
    }

    Alert.alert("Excluir post", "Tem certeza que deseja remover este post?", [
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

  const renderFooter = () => {
    if (isLoadingMore) {
      return (
        <View style={styles.loadingCard}>
          <ActivityIndicator color="#38BDF8" />
          <Text style={styles.loadingTitle}>Carregando mais posts</Text>
        </View>
      );
    }

    if (!hasNextPage) {
      return (
        <View style={styles.footerCard}>
          <Text style={styles.footerText}>Você chegou ao fim da lista.</Text>
        </View>
      );
    }

    return <View style={styles.divider} />;
  };

  if (isLoading && posts.length === 0) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="light-content" />
        <View style={styles.centerState}>
          <ActivityIndicator size="large" color="#38BDF8" />
          <Text style={styles.stateTitle}>Carregando posts...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <FlatList
        data={posts}
        keyExtractor={(item, index) => item.clientId ?? String(item.id ?? index)}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
        onEndReached={() => void loadMorePosts()}
        onEndReachedThreshold={0.3}
        ListHeaderComponent={
          <View style={styles.listHeader}>
            <AppNav />

            <View style={styles.heroCard}>
              <View style={styles.heroTextBlock}>
                <Text style={styles.heroKicker}>Feed público</Text>
                <Text style={styles.heroTitle}>Lista de posts</Text>
                <Text style={styles.heroSubtitle}>
                  A imagem é exibida direto do link retornado pela API e o scroll carrega novas páginas.
                </Text>
              </View>
            </View>

            {error ? (
              <View style={styles.sectionCard}>
                <Text style={styles.errorText}>{error}</Text>
                <Pressable onPress={() => void loadInitialPosts()} style={styles.secondaryButton}>
                  <Text style={styles.secondaryButtonText}>Tentar novamente</Text>
                </Pressable>
              </View>
            ) : null}
          </View>
        }
        ListFooterComponent={renderFooter}
        renderItem={({ item }) => (
          <PostCard
            canDelete={item.userId === user?.id || item.author?.id === user?.id || item.user?.id === user?.id}
            post={item}
            onDelete={item.userId === user?.id || item.author?.id === user?.id || item.user?.id === user?.id ? () => confirmDelete(item.id) : undefined}
          />
        )}
      />

      {isDeleting ? (
        <View style={{ position: "absolute", bottom: 16, alignSelf: "center" }}>
          <View style={styles.loadingCard}>
            <ActivityIndicator color="#38BDF8" />
            <Text style={styles.loadingText}>Excluindo post...</Text>
          </View>
        </View>
      ) : null}
    </SafeAreaView>
  );
}
