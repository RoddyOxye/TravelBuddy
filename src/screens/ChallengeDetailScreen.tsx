import { View, Text, Pressable, ScrollView } from 'react-native';
import { Image } from 'expo-image';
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

type Props = NativeStackScreenProps<RootStackParamList, 'ChallengeDetail'>;

// Detalhe de um desafio: progresso e locais (mock-up 11)
export default function ChallengeDetailScreen({ route, navigation }: Props) {
  const { id } = route.params;
  const { colors } = useTheme();
  const { t } = useLanguage();
  const globalStyles = useGlobalStyles();
  const { checkIns, isVisited, progressOf } = useChallenges();

  const challenge = CHALLENGES.find(item => item.id === id);
  if (!challenge) return null;

  const progress = progressOf(challenge);
  // O próximo local por visitar (undefined se o desafio estiver concluído)
  const nextPlace = challenge.places.find(place => !isVisited(place.id));

  const openCheckIn = (placeId: string) =>
    navigation.navigate('CheckIn', { challengeId: challenge.id, placeId });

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
        <Text style={[styles.eyebrow, { color: colors.primary }]}>{t.challenges.detailEyebrow}</Text>
        <Text style={[styles.title, { color: colors.text }]}>
          {t.challenges.items[challenge.id].title}
        </Text>
        <Text style={globalStyles.secondaryText}>{t.challenges.items[challenge.id].description}</Text>
      </View>

      {/* Progresso */}
      <View style={[styles.highlightCard, { backgroundColor: colors.primary }]}>
        <View style={styles.highlightRow}>
          <View style={[styles.iconBox, { backgroundColor: colors.surfaceSecondary }]}>
            <Ionicons name={challenge.icon} size={28} color={colors.primary} />
          </View>
          <View style={styles.listText}>
            <Text style={[styles.highlightLabel, { color: colors.primaryForeground }]}>
              {t.challenges.yourProgress}
            </Text>
            <Text style={[styles.highlightTitle, { color: colors.primaryForeground }]}>
              {progress.done} {t.challenges.of} {progress.total}
            </Text>
          </View>
        </View>
        <ProgressBar
          progress={progress.done / progress.total}
          fillColor={colors.accent}
          trackColor={colors.surfaceSecondary}
        />
      </View>

      {/* Locais do desafio */}
      <Text style={[styles.sectionTitle, { color: colors.text }]}>{t.challenges.places}</Text>

      <View style={[styles.listCard, { backgroundColor: colors.surface }]}>
        {challenge.places.map(place => {
          const checkIn = checkIns.find(item => item.placeId === place.id);
          return (
            <Pressable
              key={place.id}
              style={styles.listRow}
              onPress={() => openCheckIn(place.id)}
              disabled={Boolean(checkIn)}
              accessibilityRole="button"
            >
              {/* Visitado: a fotografia do check-in; por visitar: ícone de local */}
              {checkIn ? (
                <Image source={{ uri: checkIn.photoUri }} style={styles.thumbnail} contentFit="cover" />
              ) : (
                <View style={[styles.iconBox, { backgroundColor: colors.surfaceSecondary }]}>
                  <Ionicons name="location-outline" size={24} color={colors.primary} />
                </View>
              )}
              <View style={styles.listText}>
                <Text style={[styles.listTitle, { color: colors.text }]}>{place.name}</Text>
                <Text style={globalStyles.secondaryText}>
                  {checkIn ? t.challenges.visited : t.challenges.pending}
                </Text>
              </View>
              <Ionicons
                name={checkIn ? 'checkmark-circle' : 'chevron-forward'}
                size={22}
                color={colors.primary}
              />
            </Pressable>
          );
        })}
      </View>

      {/* Check-in no próximo local, ou desafio concluído */}
      {nextPlace ? (
        <Pressable
          style={globalStyles.primaryButton}
          onPress={() => openCheckIn(nextPlace.id)}
          accessibilityRole="button"
        >
          <View style={styles.buttonContent}>
            <Ionicons name="camera-outline" size={20} color={colors.primaryForeground} />
            <Text style={globalStyles.primaryButtonText}>
              {t.challenges.checkInAt} {nextPlace.name}
            </Text>
          </View>
        </Pressable>
      ) : (
        <Text style={[styles.sectionTitle, { color: colors.primary, textAlign: 'center' }]}>
          {t.challenges.allDone}
        </Text>
      )}
    </ScrollView>
  );
}