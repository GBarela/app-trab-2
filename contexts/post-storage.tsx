import {
  createContext,
  PropsWithChildren,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

import { useAuth } from "./auth-context";
import {
  ApiPost,
  buildLocalPost,
  createPost as createRemotePost,
  deletePost as deleteRemotePost,
  getApiErrorMessage,
  getMyPosts as getRemoteMyPosts,
  getPostsPage,
} from "../services/simple-api";

type CreatePostInput = {
  title: string;
  content: string;
  photoUri: string;
};

type PostStorageContextData = {
  posts: ApiPost[];
  myPosts: ApiPost[];
  error: string | null;
  myPostsError: string | null;
  hasNextPage: boolean;
  isCreating: boolean;
  isDeleting: boolean;
  isLoading: boolean;
  isLoadingMore: boolean;
  isMyPostsLoading: boolean;
  createPost: (input: CreatePostInput) => Promise<ApiPost>;
  deletePost: (postId: number) => Promise<void>;
  loadInitialPosts: () => Promise<void>;
  loadMorePosts: () => Promise<void>;
  loadMyPosts: () => Promise<void>;
};

const POSTS_PAGE_SIZE = 10;

const PostStorage = createContext<PostStorageContextData | undefined>(undefined);

export function PostStorageProvider({ children }: PropsWithChildren) {
  const { token, user } = useAuth();
  const [posts, setPosts] = useState<ApiPost[]>([]);
  const [myPosts, setMyPosts] = useState<ApiPost[]>([]);
  const [page, setPage] = useState(0);
  const [hasNextPage, setHasNextPage] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isMyPostsLoading, setIsMyPostsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [myPostsError, setMyPostsError] = useState<string | null>(null);

  const loadInitialPosts = useCallback(async () => {
    if (!token) {
      setPosts([]);
      setHasNextPage(false);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await getPostsPage({ jwt: token, page: 1, limit: POSTS_PAGE_SIZE });
      setPosts(response.items);
      setPage(response.page);
      setHasNextPage(response.hasNextPage);
    } catch (fetchError) {
      setError(getApiErrorMessage(fetchError, "Nao foi possivel carregar os posts."));
    } finally {
      setIsLoading(false);
    }
  }, [token]);

  const loadMorePosts = useCallback(async () => {
    if (!token || isLoading || isLoadingMore || !hasNextPage) {
      return;
    }

    const nextPage = page + 1;

    setIsLoadingMore(true);
    setError(null);

    try {
      const response = await getPostsPage({ jwt: token, page: nextPage, limit: POSTS_PAGE_SIZE });
      setPosts((currentPosts) => [...currentPosts, ...response.items]);
      setPage(response.page);
      setHasNextPage(response.hasNextPage);
    } catch (fetchError) {
      setError(getApiErrorMessage(fetchError, "Nao foi possivel carregar mais posts."));
    } finally {
      setIsLoadingMore(false);
    }
  }, [hasNextPage, isLoading, isLoadingMore, page, token]);

  const loadMyPosts = useCallback(async () => {
    if (!token) {
      setMyPosts([]);
      return;
    }

    setIsMyPostsLoading(true);
    setMyPostsError(null);

    try {
      const response = await getRemoteMyPosts(token);
      setMyPosts(response);
    } catch (fetchError) {
      setMyPostsError(getApiErrorMessage(fetchError, "Nao foi possivel carregar seus posts."));
    } finally {
      setIsMyPostsLoading(false);
    }
  }, [token]);

  const createPost = useCallback(
    async ({ title, content, photoUri }: CreatePostInput) => {
      if (!token || !user) {
        throw new Error("Voce precisa estar logado para publicar.");
      }

      const trimmedTitle = title.trim();
      const trimmedContent = content.trim();

      if (!trimmedTitle || !trimmedContent || !photoUri) {
        throw new Error("Titulo, conteudo e foto sao obrigatorios.");
      }

      setIsCreating(true);
      setError(null);

      try {
        const createdPost = await createRemotePost({
          jwt: token,
          title: trimmedTitle,
          content: trimmedContent,
          photoUri,
        });

        const localPost = buildLocalPost({
          title: trimmedTitle,
          content: trimmedContent,
          photoUri,
          user,
        });

        const mergedPost = {
          ...localPost,
          ...createdPost,
          id: createdPost.id || localPost.id,
          clientId: localPost.clientId,
          title: createdPost.title?.trim() ? createdPost.title : localPost.title,
          content: createdPost.content?.trim() ? createdPost.content : localPost.content,
          imageId: createdPost.imageId ?? localPost.imageId,
          imageUrl: createdPost.imageUrl ?? localPost.imageUrl,
          photoUrl: createdPost.photoUrl ?? localPost.photoUrl,
          foto: createdPost.foto ?? localPost.foto,
          createdAt: createdPost.createdAt ?? localPost.createdAt,
          userId: createdPost.userId ?? localPost.userId,
          user: createdPost.user ?? localPost.user,
          author: createdPost.author ?? localPost.author,
        } satisfies ApiPost;

        setPosts((currentPosts) => [mergedPost, ...currentPosts]);
        setMyPosts((currentPosts) => [mergedPost, ...currentPosts]);

        return mergedPost;
      } catch (createError) {
        const message = getApiErrorMessage(createError, "Nao foi possivel publicar o post.");
        setError(message);
        throw new Error(message);
      } finally {
        setIsCreating(false);
      }
    },
    [token, user]
  );

  const deletePost = useCallback(
    async (postId: number) => {
      if (!token) {
        throw new Error("Voce precisa estar logado para excluir posts.");
      }

      setIsDeleting(true);
      setError(null);

      try {
        await deleteRemotePost(token, postId);
        setPosts((currentPosts) => currentPosts.filter((post) => post.id !== postId));
        setMyPosts((currentPosts) => currentPosts.filter((post) => post.id !== postId));
      } catch (deleteError) {
        const message = getApiErrorMessage(deleteError, "Nao foi possivel excluir o post.");
        setError(message);
        throw new Error(message);
      } finally {
        setIsDeleting(false);
      }
    },
    [token]
  );

  const value = useMemo(
    () => ({
      posts,
      myPosts,
      error,
      myPostsError,
      hasNextPage,
      isCreating,
      isDeleting,
      isLoading,
      isLoadingMore,
      isMyPostsLoading,
      createPost,
      deletePost,
      loadInitialPosts,
      loadMorePosts,
      loadMyPosts,
    }),
    [
      createPost,
      deletePost,
      error,
      hasNextPage,
      isCreating,
      isDeleting,
      isLoading,
      isLoadingMore,
      isMyPostsLoading,
      loadInitialPosts,
      loadMorePosts,
      loadMyPosts,
      myPosts,
      myPostsError,
      posts,
    ]
  );

  return <PostStorage.Provider value={value}>{children}</PostStorage.Provider>;
}

export function usePostStorage() {
  const context = useContext(PostStorage);

  if (!context) {
    throw new Error("usePostStorage must be used inside PostStorageProvider.");
  }

  return context;
}
