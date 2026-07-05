import { Pressable, Text, View } from "react-native";
import { usePathname, useRouter } from "expo-router";

import { useAuth } from "../contexts/auth-context";
import { navigationStyles as styles } from "../styles/shared-styles";

const authenticatedRoutes = [
  { label: "Posts", href: "/posts" },
  { label: "Usuários", href: "/users" },
  { label: "Criar post", href: "/create-post" },
  { label: "Perfil", href: "/profile" },
];

const authRoutes = [
  { label: "Entrar", href: "/login" },
  { label: "Cadastrar", href: "/register" },
];

export function AppNav() {
  const router = useRouter();
  const pathname = usePathname();
  const { isAuthenticated, logout } = useAuth();
  const routes = isAuthenticated ? authenticatedRoutes : authRoutes;

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        {routes.map((route) => {
          const isActive = pathname === route.href;

          return (
            <Pressable
              key={route.href}
              onPress={() => router.push(route.href as never)}
              style={({ pressed }) => [
                styles.pill,
                isActive && styles.activePill,
                pressed && { opacity: 0.85 },
              ]}
            >
              <Text style={[styles.pillText, isActive && styles.activePillText]}>
                {route.label}
              </Text>
            </Pressable>
          );
        })}

        {isAuthenticated ? (
          <Pressable
            onPress={() => {
              void logout();
              router.replace("/login");
            }}
            style={styles.logoutPill}
          >
            <Text style={styles.logoutText}>Sair</Text>
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}
