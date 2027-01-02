import { View, Text, Pressable, ScrollView, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { useChallenges } from '../context/ChallengesContext';
import { useGlobalStyles } from '../hooks/useGlobalStyles';
import { CHALLENGES } from '../constants/challenges';
import ProgressBar from '../components/ProgressBar';
import { styles } from '../styles/ChallengeStyles';

type Props = NativeStackScreenProps<RootStackParamList, 'Challenges'>;

// Lista de desafios (mock-up 07)
export default function ChallengesScreen({ navigation }: Props) {
  const { colors } = useTheme();
  const { t } = useLanguage();
  const globalStyles = useGlobalStyles();
  const { loading, progressOf } = useChallenges();

  if (loading) {
    return (
      <View style={[globalStyles.screen, styles.centered]}>
        <ActivityIndicator color={colors.primary} />
        <Text style={globalStyles.secondaryText}>{t.challenges.loading}</Text>
      </View>
    );
  }

  // Em destaque: o primeiro desafio por concluir (se estiverem todos feitos, o primeiro)
  const featured = CHALLENGES.find(challenge => !progressOf(challenge).completed) ?? CHALLENGES[0];
  const featuredProgress = progressOf(featured);
  const others = CHALLENGES.filter(challenge => challenge.id !== featured.id);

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
          accessibilityLabel={t.challenges.back}
        >
          <Ionicons name="arrow-back" size={22} color={colors.text} />
        </Pressable>
      </View>

      {/* Título */}
      <View style={styles.headerText}>
        <Text style={[styles.eyebrow, { color: colors.primary }]}>{t.challenges.eyebrow}</Text>
        <Text style={[styles.title, { color: colors.text }]}>{t.challenges.title}</Text>
        <Text style={globalStyles.secondaryText}>{t.challenges.subtitle}</Text>
      </View>

      {/* Desafio em destaque */}
      <Pressable
        style={[styles.highlightCard, { backgroundColor: colors.primary }]}
        onPress={() => navigation.navigate('ChallengeDetail', { id: featured.id })}
        accessibilityRole="button"
      >
        <View style={styles.highlightRow}>
          <View style={[styles.listText]}>
            <Text style={[styles.highlightLabel, { color: colors.primaryForeground }]}>
              {t.challenges.featured}
            </Text>
            <Text style={[styles.highlightTitle, { color: colors.primaryForeground }]}>
              {t.challenges.items[featured.id].title}
            </Text>
          </View>
          <View style={[styles.iconCircle, { backgroundColor: colors.accent }]}>
            <Ionicons name={featured.icon} size={32} color={colors.primary} />
          </View>
        </View>

        <Text style={{ color: colors.primaryForeground }}>
          {t.challenges.items[featured.id].description}
        </Text>

        <View style={styles.progressRow}>
          <View style={styles.progressBar}>
            <ProgressBar
              progress={featuredProgress.done / featuredProgress.total}
              fillColor={colors.accent}
              trackColor={colors.surfaceSecondary}
            />
          </View>
          <Text style={{ color: colors.primaryForeground, fontWeight: '700' }}>
            {featuredProgress.done} / {featuredProgress.total}
          </Text>
        </View>
      </Pressable>

      {/* Os outros desafios */}
      <Text style={[styles.sectionTitle, { color: colors.text }]}>{t.challenges.nextTitle}</Text>

      {others.map(challenge => {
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
                  {progress.completed
                    ? t.challenges.completed
                    : `${t.challenges.items[challenge.id].description} · ${progress.done} / ${progress.total}`}
                </Text>
              </View>
              <Ionicons
                name={progress.completed ? 'checkmark-circle' : 'arrow-forward'}
                size={22}
                color={colors.primary}
              />
            </View>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}