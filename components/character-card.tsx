import { Text, View } from "react-native";

import { useAuth } from "../contexts/auth-context";
import { screenStyles as styles } from "../styles/shared-styles";

export function CharacterCard() {
  const { user } = useAuth();

  return (
    <View style={styles.sectionCard}>
      <Text style={styles.sectionTitle}>Resumo da sessão</Text>
      <Text style={styles.sectionText}>
        {user
          ? `${user.name} está autenticado e pode navegar pelas listas protegidas.`
          : "Faça login para acessar usuários, posts e criação de conteúdo."}
      </Text>
    </View>
  );
}

