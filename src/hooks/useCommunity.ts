import { useEffect, useState } from 'react';
import { Alert } from 'react-native';
import { useProfile } from './useProfile';
import { useLanguage } from '../context/LanguageContext';
import { watchPosts, createPost, deletePost } from '../services/communityService';
import type { Post, PostContent } from '../types/post';

// Feed da Comunidade e ações de partilhar / apagar
export function useCommunity() {
  const { user, avatarId } = useProfile();
  const { t } = useLanguage();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    // Devolve a função que cancela a subscrição (ao sair do ecrã)
    return watchPosts(
      data => {
        setPosts(data);
        setHasError(false);
        setLoading(false);
      },
      () => {
        setHasError(true);
        setLoading(false);
      }
    );
  }, []);

  const isShared = (postId: string) => posts.some(post => post.id === postId);

  // Publica em nome da conta atual (nome e mascote do perfil)
  const share = async (postId: string, content: PostContent) => {
    if (!user) return;

    const name = (user.displayName || t.profile.defaultName).slice(0, 60);
    await createPost(postId, { uid: user.uid, name, avatarId }, content);
  };

  // Pede confirmação antes de partilhar, e avisa se falhar
  const confirmAndShare = (postId: string, content: PostContent, title: string) => {
    Alert.alert(title, t.community.shareMessage, [
      { text: t.community.cancel, style: 'cancel' },
      {
        text: t.community.confirmShare,
        onPress: () => {
          share(postId, content).catch(error => {
            console.error('Erro ao partilhar:', error);
            Alert.alert(t.community.shareError);
          });
        },
      },
    ]);
  };

  return { posts, loading, hasError, isShared, confirmAndShare, remove: deletePost, uid: user?.uid };
}