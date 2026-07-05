import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";
import { Redirect } from "expo-router";

import { useAuth } from "../contexts/auth-context";
import { authFormStyles as styles } from "../styles/shared-styles";

type Props = {
  mode: "login" | "register";
};

export function AuthForm({ mode }: Props) {
  const { isAuthenticated, isSubmitting, login, register } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit() {
    try {
      if (mode === "register") {
        if (!name.trim() || !email.trim() || !password.trim()) {
          Alert.alert("Campos obrigatórios", "Preencha nome, e-mail e senha.");
          return;
        }

        await register({ name, email, password });
      } else {
        if (!email.trim() || !password.trim()) {
          Alert.alert("Campos obrigatórios", "Preencha e-mail e senha.");
          return;
        }

        await login({ email, password });
      }

    } catch (error) {
      Alert.alert(
        mode === "register" ? "Falha no cadastro" : "Falha no login",
        error instanceof Error ? error.message : "Não foi possível continuar."
      );
    }
  }

  if (isAuthenticated) {
    return <Redirect href="/posts" />;
  }

  return (
    <View style={styles.panel}>
      <Text style={styles.title}>{mode === "register" ? "Criar conta" : "Entrar"}</Text>
      <Text style={styles.description}>
        {mode === "register"
          ? "Cadastre-se para publicar, listar usuários e gerenciar seus posts."
          : "Use sua conta para acessar os endpoints protegidos da API."}
      </Text>

      {mode === "register" ? (
        <TextInput
          autoCapitalize="words"
          editable={!isSubmitting}
          onChangeText={setName}
          placeholder="Nome"
          placeholderTextColor="#64748B"
          style={styles.input}
          value={name}
        />
      ) : null}

      <TextInput
        autoCapitalize="none"
        editable={!isSubmitting}
        keyboardType="email-address"
        onChangeText={setEmail}
        placeholder="E-mail"
        placeholderTextColor="#64748B"
        style={styles.input}
        value={email}
      />

      <TextInput
        autoCapitalize="none"
        editable={!isSubmitting}
        onChangeText={setPassword}
        placeholder="Senha"
        placeholderTextColor="#64748B"
        secureTextEntry
        style={styles.input}
        value={password}
      />

      <Pressable
        disabled={isSubmitting}
        onPress={() => {
          void handleSubmit();
        }}
        style={({ pressed }) => [
          styles.submitButton,
          pressed && { opacity: 0.9 },
          isSubmitting && { opacity: 0.6 },
        ]}
      >
        {isSubmitting ? (
          <ActivityIndicator color="#06111F" />
        ) : (
          <Text style={styles.submitButtonText}>
            {mode === "register" ? "Cadastrar" : "Entrar"}
          </Text>
        )}
      </Pressable>

      <View style={styles.noteCard}>
        <Text style={styles.noteText}>
          Os dados são enviados para a API oficial e o JWT fica salvo localmente.
        </Text>
      </View>
    </View>
  );
}
