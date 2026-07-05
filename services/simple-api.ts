import axios from "axios";
import { Platform } from "react-native";

const api = axios.create({
  baseURL: "https://simple-api-ngvw.onrender.com",
  timeout: 15000,
});

export type ApiUser = {
  id?: number;
  displayId?: number;
  name: string;
  email: string;
  [key: string]: unknown;
};

export type ApiPost = {
  id: number;
  clientId?: string;
  title: string;
  content: string;
  userId?: number;
  imageId?: string | null;
  imageUrl?: string | null;
  photoUrl?: string | null;
  foto?: string | null;
  createdAt?: string;
  user?: ApiUser;
  author?: ApiUser;
  [key: string]: unknown;
};

export type AuthResponse = {
  user: ApiUser;
  jwt: string;
};

export type PageResult<T> = {
  items: T[];
  count: number;
  page: number;
  hasNextPage: boolean;
};

type PageQuery = {
  jwt: string;
  page: number;
  limit: number;
};

type CreatePostInput = {
  jwt: string;
  title: string;
  content: string;
  photoUri: string;
};

function authHeaders(jwt: string) {
  return {
    Authorization: `Bearer ${jwt}`,
  };
}

function normalizeString(value: unknown, fallback = "") {
  if (typeof value === "string" && value.trim().length > 0) {
    return value.trim();
  }

  if (typeof value === "number") {
    return String(value);
  }

  return fallback;
}

function normalizeNumber(value: unknown, fallback = 0) {
  if (typeof value === "number" && Number.isFinite(value)) {
    return value;
  }

  if (typeof value === "string") {
    const parsed = Number.parseInt(value, 10);

    if (Number.isFinite(parsed)) {
      return parsed;
    }
  }

  return fallback;
}

function getItems<T>(data: unknown, keys: string[]) {
  if (Array.isArray(data)) {
    return data as T[];
  }

  if (!data || typeof data !== "object") {
    return [] as T[];
  }

  const record = data as Record<string, unknown>;

  for (const key of keys) {
    const candidate = record[key];

    if (Array.isArray(candidate)) {
      return candidate as T[];
    }
  }

  return [] as T[];
}

function getCount(data: unknown, fallback: number) {
  if (!data || typeof data !== "object") {
    return fallback;
  }

  const record = data as Record<string, unknown>;
  const keys = ["count", "total", "totalCount", "totalItems"];

  for (const key of keys) {
    const candidate = record[key];

    if (typeof candidate === "number" && Number.isFinite(candidate)) {
      return candidate;
    }

    if (typeof candidate === "string") {
      const parsed = Number.parseInt(candidate, 10);

      if (Number.isFinite(parsed)) {
        return parsed;
      }
    }
  }

  return fallback;
}

function normalizeUser(raw: unknown): ApiUser {
  const record = (raw ?? {}) as Record<string, unknown>;
  const normalizedId = normalizeNumber(record.id ?? record.userId ?? record._id, 0);

  return {
    ...record,
    id: normalizedId || undefined,
    displayId: normalizedId || undefined,
    name: normalizeString(record.name ?? record.fullName ?? record.username, "Usuário"),
    email: normalizeString(record.email, ""),
  } as ApiUser;
}

function normalizePost(raw: unknown): ApiPost {
  const record = (raw ?? {}) as Record<string, unknown>;
  const title = normalizeString(record.title, "Sem título");
  const content = normalizeString(
    record.content ?? record.body ?? record.description,
    ""
  );
  const imageUrl =
    normalizeString(
      record.imageId ?? record.imageUrl ?? record.photoUrl ?? record.foto ?? record.image ?? record.url,
      ""
    ) || null;
  const author = record.author ? normalizeUser(record.author) : undefined;

  return {
    ...record,
    id: normalizeNumber(record.id ?? record.postId, 0),
    title,
    content,
    userId: normalizeNumber(record.userId ?? record.authorId, 0) || undefined,
    imageId: imageUrl,
    imageUrl,
    photoUrl: imageUrl,
    foto: imageUrl,
    createdAt: normalizeString(record.createdAt ?? record.created_at ?? record.date, ""),
    user: author ?? (record.user ? normalizeUser(record.user) : undefined),
    author,
  } as ApiPost;
}

export function buildLocalPost(input: {
  title: string;
  content: string;
  photoUri: string;
  user?: ApiUser | null;
}): ApiPost {
  return {
    id: Date.now(),
    clientId: `local-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    title: input.title,
    content: input.content,
    imageId: input.photoUri,
    imageUrl: input.photoUri,
    photoUrl: input.photoUri,
    foto: input.photoUri,
    createdAt: new Date().toLocaleString("pt-BR"),
    userId: input.user?.id,
    user: input.user ? normalizeUser(input.user) : undefined,
    author: input.user ? normalizeUser(input.user) : undefined,
  };
}

function buildFilePayload(photoUri: string) {
  const fileName = photoUri.split("/").pop() || `photo-${Date.now()}.jpg`;
  const extension = fileName.split(".").pop()?.toLowerCase();
  const mimeType = extension === "png" ? "image/png" : "image/jpeg";

  return {
    uri: photoUri,
    name: fileName,
    type: mimeType,
  };
}

async function appendPhotoToFormData(formData: FormData, photoUri: string) {
  const filePayload = buildFilePayload(photoUri);

  if (Platform.OS === "web") {
    const response = await fetch(photoUri);
    const blob = await response.blob();

    formData.append("foto", blob, filePayload.name);
    return;
  }

  formData.append("foto", filePayload as any);
}

export function getApiErrorMessage(error: unknown, fallback: string) {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data as Record<string, unknown> | undefined;

    if (data) {
      const possibleMessage =
        data.message ?? data.error ?? data.detail ?? data.msg ?? data.title;

      if (typeof possibleMessage === "string" && possibleMessage.trim().length > 0) {
        return possibleMessage;
      }
    }
  }

  if (error instanceof Error && error.message.trim().length > 0) {
    return error.message;
  }

  return fallback;
}

export async function registerUser(input: { name: string; email: string; password: string }) {
  await api.post("/users", input);
}

export async function loginUser(input: { email: string; password: string }): Promise<AuthResponse> {
  const response = await api.post("/login", input);
  const payload = response.data as Record<string, unknown>;

  return {
    user: normalizeUser(payload.user ?? payload),
    jwt: normalizeString(payload.jwt ?? payload.token, ""),
  };
}

export async function getUsersPage({ jwt, page, limit }: PageQuery): Promise<PageResult<ApiUser>> {
  const response = await api.get("/users", {
    headers: authHeaders(jwt),
    params: { page, limit },
  });

  const items = getItems<ApiUser>(response.data, ["users", "items", "data"])
    .map((user, index) => ({
      ...normalizeUser(user),
      displayId: normalizeNumber((user as Record<string, unknown>).id, 0) || (page - 1) * limit + index + 1,
    }));
  const count = getCount(response.data, items.length);

  return {
    items,
    count,
    page,
    hasNextPage: page * limit < count || items.length === limit,
  };
}

export async function getPostsPage({ jwt, page, limit }: PageQuery): Promise<PageResult<ApiPost>> {
  const response = await api.get("/posts", {
    headers: authHeaders(jwt),
    params: { page, limit },
  });

  const items = getItems<ApiPost>(response.data, ["posts", "items", "data"])
    .map((post) => normalizePost(post));
  const count = getCount(response.data, items.length);

  return {
    items,
    count,
    page,
    hasNextPage: page * limit < count || items.length === limit,
  };
}

export async function getMyPosts(jwt: string): Promise<ApiPost[]> {
  const response = await api.get("/my-posts", {
    headers: authHeaders(jwt),
  });

  return getItems<ApiPost>(response.data, ["posts", "items", "data"]).map((post) =>
    normalizePost(post)
  );
}

export async function createPost({ jwt, title, content, photoUri }: CreatePostInput) {
  const formData = new FormData();
  formData.append("title", title);
  formData.append("content", content);
  await appendPhotoToFormData(formData, photoUri);

  const response = await api.post("/posts", formData, {
    headers: {
      ...authHeaders(jwt),
    },
  });

  const payload = response.data as Record<string, unknown>;
  return normalizePost(payload.post ?? payload);
}

export async function deletePost(jwt: string, id: number) {
  await api.delete(`/posts/${id}`, {
    headers: authHeaders(jwt),
  });
}
