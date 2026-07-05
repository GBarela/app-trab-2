import { ActivityIndicator, SafeAreaView, StatusBar, Text, View } from "react-native";

import { Redirect } from "expo-router";

import { useAuth } from "../contexts/auth-context";
import { screenStyles as styles } from "../styles/shared-styles";

export default function Index() {
  const { isAuthenticated, isHydrating } = useAuth();

  if (isHydrating) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="light-content" />
        <View style={styles.centerState}>
          <ActivityIndicator size="large" color="#38BDF8" />
          <Text style={styles.stateTitle}>Carregando sessão...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return <Redirect href={isAuthenticated ? "/posts" : "/login"} />;
}
