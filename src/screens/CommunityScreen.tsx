import { useCallback } from 'react';
import { View, Text, FlatList, ActivityIndicator, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { useGlobalStyles } from '../hooks/useGlobalStyles';
import { useCommunity } from '../hooks/useCommunity';
import PostCard from '../components/PostCard';
import { styles } from '../styles/CommunityScreenStyles';

// Feed da Comunidade: medalhas e viagens partilhadas por todos
export default function CommunityScreen() {
  const { colors } = useTheme();
  const { t } = useLanguage();
  const globalStyles = useGlobalStyles();
  const { posts, loading, hasError, remove, uid } = useCommunity();

  // useCallback: a mesma função entre renders, para o memo dos cartões funcionar
  const confirmDelete = useCallback(
    (postId: string) => {
      Alert.alert(t.community.deleteTitle, t.community.deleteMessage, [
        { text: t.community.cancel, style: 'cancel' },
        {
          text: t.community.delete,
          style: 'destructive',
          onPress: () => {
            remove(postId).catch(error => console.error('Erro ao apagar publicação:', error));
          },
        },
      ]);
    },
    [t, remove]
  );

  if (loading) {
    return (
      <View style={[globalStyles.screen, styles.centered]}>
        <ActivityIndicator color={colors.primary} />
        <Text style={globalStyles.secondaryText}>{t.community.loading}</Text>
      </View>
    );
  }

  return (
    <FlatList
      style={globalStyles.screen}
      contentContainerStyle={[globalStyles.screenContent, styles.content]}
      data={posts}
      keyExtractor={post => post.id}
      renderItem={({ item }) => (
        <PostCard post={item} isMine={item.authorUid === uid} onDelete={confirmDelete} />
      )}
      ListHeaderComponent={
        <View style={styles.header}>
          <Text style={[styles.eyebrow, { color: colors.primary }]}>{t.community.eyebrow}</Text>
          <Text style={[styles.title, { color: colors.text }]}>{t.community.title}</Text>
          <Text style={globalStyles.secondaryText}>{t.community.subtitle}</Text>
        </View>
      }
      ListEmptyComponent={
        <View style={styles.centered}>
          <Ionicons
            name={hasError ? 'cloud-offline-outline' : 'people-outline'}
            size={48}
            color={colors.primary}
          />
          <Text style={[globalStyles.secondaryText, styles.message]}>
            {hasError ? t.community.error : t.community.empty}
          </Text>
        </View>
      }
    />
  );
}