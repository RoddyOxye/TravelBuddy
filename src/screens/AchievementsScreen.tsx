import { View, Text, Pressable, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { useChallenges } from '../context/ChallengesContext';
import { useGlobalStyles } from '../hooks/useGlobalStyles';
import { useCommunity } from '../hooks/useCommunity';
import { medalPostId } from '../services/communityService';
import { CHALLENGES } from '../constants/challenges';
import ProgressBar from '../components/ProgressBar';
import { styles } from '../styles/ChallengeStyles';

type Props = NativeStackScreenProps<RootStackParamList, 'Achievements'>;

// Caderneta de conquistas: medalhas ganhas e próximas (mock-up 14)
export default function AchievementsScreen({ navigation }: Props) {
  const { colors } = useTheme();
  const { t } = useLanguage();
  const globalStyles = useGlobalStyles();
  const { completedCount, progressOf } = useChallenges();
  const { uid, isShared, confirmAndShare } = useCommunity();

  const earned = CHALLENGES.filter(challenge => progressOf(challenge).completed);
  const next = CHALLENGES.filter(challenge => !progressOf(challenge).completed);

  return (
    <ScrollView
      style={globalStyles.screen}
      contentContainerStyle={[globalStyles.screenContent, styles.content]}
    >
      {/* Voltar */}
      <View style={styles.topBar}>
        <Pressable
          style={[styles.backButton, { backgroundColor: colors.surface }]}
          onPress={() => navigation.goBack()}
          accessibilityRole="button"
          accessibilityLabel={t.achievements.back}
        >
          <Ionicons name="arrow-back" size={22} color={colors.text} />
        </Pressable>
      </View>

      {/* Título */}
      <View style={styles.headerText}>
        <Text style={[styles.eyebrow, { color: colors.primary }]}>{t.achievements.eyebrow}</Text>
        <Text style={[styles.title, { color: colors.text }]}>{t.achievements.title}</Text>
        <Text style={globalStyles.secondaryText}>{t.achievements.subtitle}</Text>
      </View>

      {/* Resumo */}
      <View style={[styles.highlightCard, styles.highlightRow, { backgroundColor: colors.primary }]}>
        <View style={[styles.iconCircle, { backgroundColor: colors.accent }]}>
          <Ionicons name="trophy-outline" size={32} color={colors.primary} />
        </View>
        <View style={styles.listText}>
          <Text style={[styles.listTitle, { color: colors.primaryForeground, fontSize: 22 }]}>
            {completedCount} {completedCount === 1 ? t.achievements.medalWon : t.achievements.medalsWon}
          </Text>
          <Text style={{ color: colors.primaryForeground }}>{t.achievements.summaryText}</Text>
        </View>
      </View>

      {/* Medalhas conquistadas */}
      <Text style={[styles.sectionTitle, { color: colors.text }]}>{t.achievements.earned}</Text>
      <View style={[styles.listCard, { backgroundColor: colors.surface }]}>
        {earned.length === 0 ? (
          <Text style={[globalStyles.secondaryText, { textAlign: 'center' }]}>
            {t.profile.emptyAchievements}
          </Text>
        ) : (
          <View style={styles.medalGrid}>
            {earned.map(challenge => {
              // Tocar numa medalha partilha-a na Comunidade (se ainda não foi)
              const postId = uid ? medalPostId(uid, challenge.id) : null;
              const shared = postId !== null && isShared(postId);
              return (
                <Pressable
                  key={challenge.id}
                  style={styles.medalItem}
                  onPress={() =>
                    postId &&
                    confirmAndShare(
                      postId,
                      { type: 'medal', challengeId: challenge.id },
                      t.community.shareMedalTitle
                    )
                  }
                  disabled={shared}
                  accessibilityRole="button"
                  accessibilityLabel={shared ? t.community.shared : t.community.share}
                >
                  <View style={[styles.iconCircle, { backgroundColor: colors.surfaceSecondary }]}>
                    <Ionicons name={challenge.icon} size={30} color={colors.primary} />
                  </View>
                  <Text style={[styles.medalItemText, { color: colors.text }]}>
                    {t.challenges.items[challenge.id].title}
                  </Text>
                  <Ionicons
                    name={shared ? 'checkmark-circle' : 'share-social-outline'}
                    size={16}
                    color={colors.primary}
                  />
                </Pressable>
              );
            })}
          </View>
        )}
      </View>

      {/* Próximas medalhas (desafios por concluir) */}
      {next.length > 0 && (
        <Text style={[styles.sectionTitle, { color: colors.text }]}>{t.achievements.next}</Text>
      )}
      {next.map(challenge => {
        const progress = progressOf(challenge);
        return (
          <Pressable
            key={challenge.id}
            style={[styles.listCard, { backgroundColor: colors.surface }]}
            onPress={() => navigation.navigate('ChallengeDetail', { id: challenge.id })}
            accessibilityRole="button"
          >
            <View style={styles.listRow}>
              <View style={[styles.iconBox, { backgroundColor: colors.surfaceSecondary }]}>
                <Ionicons name={challenge.icon} size={26} color={colors.primary} />
              </View>
              <View style={styles.listText}>
                <Text style={[styles.listTitle, { color: colors.text }]}>
                  {t.challenges.items[challenge.id].title}
                </Text>
                <Text style={globalStyles.secondaryText}>
                  {progress.done} {t.challenges.of} {progress.total} {t.achievements.placesVisited}
                </Text>
                <ProgressBar
                  progress={progress.done / progress.total}
                  fillColor={colors.primary}
                  trackColor={colors.surfaceSecondary}
                />
              </View>
            </View>
          </Pressable>
        );
      })}

      <Pressable
        style={globalStyles.secondaryButton}
        onPress={() => navigation.navigate('Challenges')}
        accessibilityRole="button"
      >
        <Text style={globalStyles.secondaryButtonText}>{t.achievements.viewChallenges}</Text>
      </Pressable>
    </ScrollView>
  );
}