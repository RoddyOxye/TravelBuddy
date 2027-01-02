import { View, Text, Pressable, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { useGlobalStyles } from '../hooks/useGlobalStyles';
import { useCommunity } from '../hooks/useCommunity';
import { medalPostId } from '../services/communityService';
import { CHALLENGES } from '../constants/challenges';
import { styles } from '../styles/ChallengeStyles';

type Props = NativeStackScreenProps<RootStackParamList, 'Medal'>;

// Medalha desbloqueada ao concluir um desafio (mock-up 13)
export default function MedalScreen({ route, navigation }: Props) {
  const { challengeId } = route.params;
  const { colors } = useTheme();
  const { t } = useLanguage();
  const globalStyles = useGlobalStyles();
  const { uid, isShared, confirmAndShare } = useCommunity();

  const challenge = CHALLENGES.find(item => item.id === challengeId);
  if (!challenge || !uid) return null;

  const total = challenge.places.length;
  const postId = medalPostId(uid, challenge.id);
  const shared = isShared(postId);

  return (
    <ScrollView
      style={globalStyles.screen}
      contentContainerStyle={[globalStyles.screenContent, styles.content]}
    >
      {/* Fechar */}
      <View style={styles.topBar}>
        <Pressable
          style={[styles.backButton, { backgroundColor: colors.surface }]}
          onPress={() => navigation.goBack()}
          accessibilityRole="button"
          accessibilityLabel={t.medal.close}
        >
          <Ionicons name="close" size={22} color={colors.text} />
        </Pressable>
        <Text style={[styles.topBarTitle, { color: colors.text }]}>{t.medal.title}</Text>
      </View>

      {/* A medalha */}
      <View style={[styles.medalCard, { backgroundColor: colors.surfaceSecondary }]}>
        <View style={[styles.pill, { backgroundColor: colors.surface }]}>
          <Text style={[styles.pillText, { color: colors.primary }]}>{t.medal.unlocked}</Text>
        </View>
        <View
          style={[styles.medalCircle, { borderColor: colors.accent, backgroundColor: colors.background }]}
        >
          <Ionicons name={challenge.icon} size={56} color={colors.primary} />
        </View>
        <Text style={[styles.medalTitle, { color: colors.text }]}>
          {t.challenges.items[challenge.id].title}
        </Text>
        <Text style={[globalStyles.secondaryText, { textAlign: 'center' }]}>
          {t.challenges.items[challenge.id].medal}
        </Text>
      </View>

      {/* Desafio concluído */}
      <View style={[styles.listCard, styles.spaceBetween, { backgroundColor: colors.surface }]}>
        <Text style={[styles.listTitle, { color: colors.primary }]}>{t.medal.challengeDone}</Text>
        <Text style={[styles.listTitle, { color: colors.primary }]}>
          {total} / {total}
        </Text>
      </View>

      {/* Partilhar na Comunidade (desativado depois de partilhar) */}
      <Pressable
        style={globalStyles.secondaryButton}
        onPress={() =>
          confirmAndShare(
            postId,
            { type: 'medal', challengeId: challenge.id },
            t.community.shareMedalTitle
          )
        }
        disabled={shared}
        accessibilityRole="button"
      >
        <View style={styles.buttonContent}>
          <Ionicons
            name={shared ? 'checkmark-circle' : 'share-social-outline'}
            size={20}
            color={colors.primary}
          />
          <Text style={globalStyles.secondaryButtonText}>
            {shared ? t.community.shared : t.community.share}
          </Text>
        </View>
      </Pressable>

      {/* Ações */}
      <Pressable
        style={globalStyles.primaryButton}
        onPress={() => navigation.replace('Achievements')}
        accessibilityRole="button"
      >
        <Text style={globalStyles.primaryButtonText}>{t.medal.viewAchievements}</Text>
      </Pressable>
      <Pressable
        style={globalStyles.secondaryButton}
        onPress={() => navigation.goBack()}
        accessibilityRole="button"
      >
        <Text style={globalStyles.secondaryButtonText}>{t.medal.backToChallenges}</Text>
      </Pressable>
    </ScrollView>
  );
}