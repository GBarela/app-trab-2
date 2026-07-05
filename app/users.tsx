import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  SafeAreaView,
  StatusBar,
  Text,
  View,
} from "react-native";
import { Redirect } from "expo-router";

import { AppNav } from "../components/app-nav";
import { AvatarView } from "../components/avatar-view";
import { useAuth } from "../contexts/auth-context";
import { getUsersPage, type ApiUser } from "../services/simple-api";
import { screenStyles as styles } from "../styles/shared-styles";

const PAGE_SIZE = 10;

export default function UsersScreen() {
  const { isAuthenticated, isHydrating, token } = useAuth();
  const [users, setUsers] = useState<ApiUser[]>([]);
  const [page, setPage] = useState(1);
  const [hasNextPage, setHasNextPage] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isAuthenticated && token) {
      void loadUsers(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated, token]);

  async function loadUsers(reset = false) {
    if (!token) {
      return;
    }

    if (reset) {
      setIsLoading(true);
      setPage(1);
      setHasNextPage(true);
    } else {
      setIsLoadingMore(true);
    }

    setError(null);

    try {
      const nextPage = reset ? 1 : page + 1;
      const response = await getUsersPage({ jwt: token, page: nextPage, limit: PAGE_SIZE });

      setUsers((currentUsers) => (reset ? response.items : [...currentUsers, ...response.items]));
      setPage(response.page);
      setHasNextPage(response.hasNextPage);
    } catch (fetchError) {
      setError(fetchError instanceof Error ? fetchError.message : "Falha ao carregar usuários.");
    } finally {
      setIsLoading(false);
      setIsLoadingMore(false);
    }
  }

  if (isHydrating) {
    return null;
  }

  if (!isAuthenticated) {
    return <Redirect href="/login" />;
  }

  const renderFooter = () => {
    if (isLoadingMore) {
      return (
        <View style={styles.loadingCard}>
          <ActivityIndicator color="#38BDF8" />
          <Text style={styles.loadingTitle}>Carregando mais usuários</Text>
        </View>
      );
    }

    if (!hasNextPage) {
      return (
        <View style={styles.footerCard}>
          <Text style={styles.footerText}>Fim da lista de usuários.</Text>
        </View>
      );
    }

    return <View style={styles.divider} />;
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />

      <FlatList
        data={users}
        keyExtractor={(item, index) => `${item.email || item.name}-${index}`}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
        onEndReached={() => void loadUsers(false)}
        onEndReachedThreshold={0.3}
        ListHeaderComponent={
          <View style={styles.listHeader}>
            <AppNav />

            <View style={styles.heroCard}>
              <View style={styles.heroTextBlock}>
                <Text style={styles.heroKicker}>Gerenciamento</Text>
                <Text style={styles.heroTitle}>Usuários cadastrados</Text>
                <Text style={styles.heroSubtitle}>
                  A listagem usa paginação com page e limit e envia o JWT na requisição.
                </Text>
              </View>
            </View>

            {error ? (
              <View style={styles.sectionCard}>
                <Text style={styles.errorText}>{error}</Text>
                <Pressable onPress={() => void loadUsers(true)} style={styles.secondaryButton}>
                  <Text style={styles.secondaryButtonText}>Tentar novamente</Text>
                </Pressable>
              </View>
            ) : null}

            {isLoading && users.length === 0 ? (
              <View style={styles.loadingCard}>
                <ActivityIndicator color="#38BDF8" />
                <Text style={styles.loadingTitle}>Carregando usuários...</Text>
              </View>
            ) : null}
          </View>
        }
        ListFooterComponent={renderFooter}
        renderItem={({ item }) => (
          <View style={styles.sectionCard}>
            <View style={{ flexDirection: "row", gap: 12, alignItems: "center" }}>
              <AvatarView size={48} />
              <View style={{ flex: 1, gap: 4 }}>
                <Text style={styles.sectionTitle}>{item.name}</Text>
                <Text style={styles.sectionText}>{item.email}</Text>
              </View>
            </View>

            <View style={styles.infoGrid}>
              <View style={styles.infoCard}>
                <Text style={styles.infoLabel}>E-mail</Text>
                <Text style={styles.infoValue}>{item.email || "Sem e-mail"}</Text>
              </View>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}
