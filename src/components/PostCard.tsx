import { memo } from 'react';
import { View, Text, Image, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { useGlobalStyles } from '../hooks/useGlobalStyles';
import { AVATARS } from '../constants/avatars';
import { CHALLENGES } from '../constants/challenges';
import { toDateKey, formatLongDate } from '../utils/dates';
import { styles } from '../styles/CommunityScreenStyles';
import type { Post } from '../types/post';

type Props = {
  post: Post;
  isMine: boolean;
  onDelete: (postId: string) => void;
};

// Uma publicação da Comunidade: quem publicou, quando, e a medalha ou viagem
function PostCard({ post, isMine, onDelete }: Props) {
  const { colors } = useTheme();
  const { t, language } = useLanguage();
  const globalStyles = useGlobalStyles();

  const date = formatLongDate(toDateKey(new Date(post.createdAt)), language);
  const icon =
    post.type === 'medal'
      ? CHALLENGES.find(challenge => challenge.id === post.challengeId)?.icon ?? 'medal-outline'
      : 'airplane-outline';

  return (
    <View style={[styles.card, { backgroundColor: colors.surface }]}>
      {/* Autor e data */}
      <View style={styles.authorRow}>
        <Image source={AVATARS[post.avatarId]} style={styles.avatar} resizeMode="contain" />
        <View style={styles.authorText}>
          <Text style={[styles.authorName, { color: colors.text }]}>{post.authorName}</Text>
          <Text style={globalStyles.secondaryText}>{date}</Text>
        </View>

        {/* Só quem publicou pode apagar */}
        {isMine && (
          <Pressable
            style={styles.deleteButton}
            onPress={() => onDelete(post.id)}
            accessibilityRole="button"
            accessibilityLabel={t.community.delete}
          >
            <Ionicons name="trash-outline" size={20} color={colors.textSecondary} />
          </Pressable>
        )}
      </View>

      {/* O que foi partilhado */}
      <View style={[styles.contentRow, { backgroundColor: colors.surfaceSecondary }]}>
        <View style={[styles.contentIcon, { backgroundColor: colors.surface }]}>
          <Ionicons name={icon} size={24} color={colors.primary} />
        </View>
        {post.type === 'medal' ? (
          <Text style={[styles.contentText, { color: colors.text }]}>
            {t.community.medalPost}{' '}
            <Text style={styles.highlight}>{t.challenges.items[post.challengeId].title}</Text>
          </Text>
        ) : (
          <Text style={[styles.contentText, { color: colors.text }]}>
            {t.community.tripPost} <Text style={styles.highlight}>{post.destination}</Text> ·{' '}
            {post.days} {post.days === 1 ? t.itinerary.day : t.itinerary.days}
          </Text>
        )}
      </View>
    </View>
  );
}

// memo: o cartão só volta a desenhar-se se a publicação mudar
export default memo(PostCard);