import { Image } from "expo-image";
import { Pressable, Text, View } from "react-native";

import { postCardStyles as styles } from "../styles/shared-styles";
import { ApiPost } from "../services/simple-api";

type Props = {
  post: ApiPost;
  canDelete?: boolean;
  onDelete?: () => void;
};

function getInitials(name: string) {
  const letters = name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

  return letters || "PO";
}

function getAuthor(post: ApiPost) {
  return (
    post.author?.name ??
    post.author?.email ??
    post.user?.name ??
    post.user?.email ??
    `Usuário ${post.userId ?? ""}`.trim()
  );
}

function getImageUri(post: ApiPost) {
  return post.imageId ?? post.imageUrl ?? post.photoUrl ?? post.foto ?? null;
}

function getMeta(post: ApiPost) {
  return post.createdAt || "Post publicado";
}

export function PostCard({ post, canDelete = false, onDelete }: Props) {
  const imageUri = getImageUri(post);

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{getInitials(getAuthor(post))}</Text>
        </View>

        <View style={styles.headerContent}>
          <Text style={styles.author}>{getAuthor(post)}</Text>
          <Text style={styles.meta}>{getMeta(post)}</Text>
        </View>
      </View>

      <View style={styles.body}>
        <Text style={styles.title}>{post.title}</Text>
        <Text style={styles.content}>{post.content}</Text>
      </View>

      {imageUri ? <Image contentFit="cover" source={{ uri: imageUri }} style={styles.image} /> : null}

      {(canDelete || onDelete) && (
        <View style={styles.footer}>
          <View style={styles.chip}>
            <Text style={styles.chipText}>Post removível</Text>
          </View>

          {onDelete ? (
            <Pressable onPress={onDelete} style={styles.deleteButton}>
              <Text style={styles.deleteButtonText}>Excluir</Text>
            </Pressable>
          ) : null}
        </View>
      )}
    </View>
  );
}
