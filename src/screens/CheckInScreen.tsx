import { useState } from 'react';
import { View, Text, Pressable, ScrollView, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { useChallenges } from '../context/ChallengesContext';
import { useGlobalStyles } from '../hooks/useGlobalStyles';
import { getUserLocation } from '../services/locationService';
import { takePhoto } from '../services/cameraService';
import { CHALLENGES, CHECK_IN_RADIUS_KM } from '../constants/challenges';
import { distanceInKm, formatDistance } from '../utils/distance';
import { styles } from '../styles/ChallengeStyles';

type Props = NativeStackScreenProps<RootStackParamList, 'CheckIn'>;

// Check-in num local: confirma a distância e regista a visita com fotografia (mock-up 12)
export default function CheckInScreen({ route, navigation }: Props) {
  const { challengeId, placeId } = route.params;
  const { colors } = useTheme();
  const { t } = useLanguage();
  const globalStyles = useGlobalStyles();
  const { isVisited, progressOf, addCheckIn } = useChallenges();

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [tooFar, setTooFar] = useState(false);

  const challenge = CHALLENGES.find(item => item.id === challengeId);
  const place = challenge?.places.find(item => item.id === placeId);
  if (!challenge || !place) return null;

  const progress = progressOf(challenge);
  const missing = progress.total - progress.done;

  // skipDistance: só para testes em desenvolvimento (ver botão em baixo)
  const handleCheckIn = async (skipDistance: boolean) => {
    setBusy(true);
    setError(null);
    setTooFar(false);

    try {
      // 1. A pessoa tem de estar perto do local
      if (!skipDistance) {
        const location = await getUserLocation();
        if (!location) {
          setError(t.checkIn.noLocation);
          return;
        }

        const km = distanceInKm(location, place);
        if (km > CHECK_IN_RADIUS_KM) {
          setError(`${t.checkIn.tooFar} ${formatDistance(km)}`);
          setTooFar(true);
          return;
        }
      }

      // 2. Fotografia
      const photo = await takePhoto();
      if ('error' in photo) {
        if (photo.error === 'denied') setError(t.checkIn.cameraDenied);
        return;
      }

      // 3. Regista a visita; se era o último local, mostra a medalha
      addCheckIn(place.id, photo.uri);
      const completesChallenge = challenge.places.every(
        item => item.id === place.id || isVisited(item.id)
      );

      if (completesChallenge) navigation.replace('Medal', { challengeId: challenge.id });
      else navigation.goBack();
    } finally {
      setBusy(false);
    }
  };

  return (
    <ScrollView
      style={globalStyles.screen}
      contentContainerStyle={[globalStyles.screenContent, styles.content]}
    >
      {/* Voltar, nome do ecrã e visitas em falta */}
      <View style={styles.topBar}>
        <Pressable
          style={[styles.backButton, { backgroundColor: colors.surface }]}
          onPress={() => navigation.goBack()}
          accessibilityRole="button"
          accessibilityLabel={t.checkIn.back}
        >
          <Ionicons name="arrow-back" size={22} color={colors.text} />
        </Pressable>
        <Text style={[styles.topBarTitle, { color: colors.text }]}>{t.checkIn.title}</Text>
        <View style={[styles.pill, { backgroundColor: colors.surfaceSecondary }]}>
          <Text style={[styles.pillText, { color: colors.primary }]}>
            {missing} {t.checkIn.toRegister}
          </Text>
        </View>
      </View>

      <View style={styles.headerText}>
        <Text style={[styles.title, { color: colors.text }]}>{t.checkIn.heading}</Text>
        <Text style={globalStyles.secondaryText}>{t.checkIn.text}</Text>
      </View>

      {/* Zona da fotografia */}
      <View style={[styles.photoBox, { backgroundColor: colors.surfaceSecondary }]}>
        <Ionicons name="camera-outline" size={64} color={colors.primary} />
      </View>

      {/* O local */}
      <View style={[styles.listCard, { backgroundColor: colors.surface }]}>
        <View style={styles.listRow}>
          <View style={[styles.iconBox, { backgroundColor: colors.surfaceSecondary }]}>
            <Ionicons name="location-outline" size={24} color={colors.primary} />
          </View>
          <View style={styles.listText}>
            <Text style={[styles.listTitle, { color: colors.text }]}>{place.name}</Text>
            <Text style={globalStyles.secondaryText}>{place.area} · Lisboa</Text>
          </View>
        </View>
      </View>

      {error && <Text style={{ color: colors.primary, fontWeight: '600' }}>{error}</Text>}

      {/* Tirar fotografia */}
      <Pressable
        style={globalStyles.primaryButton}
        onPress={() => handleCheckIn(false)}
        disabled={busy}
        accessibilityRole="button"
      >
        {busy ? (
          <ActivityIndicator color={colors.primaryForeground} />
        ) : (
          <View style={styles.buttonContent}>
            <Ionicons name="camera-outline" size={20} color={colors.primaryForeground} />
            <Text style={globalStyles.primaryButtonText}>{t.checkIn.takePhoto}</Text>
          </View>
        )}
      </Pressable>

      {/* Só em desenvolvimento: permite testar longe do local */}
      {__DEV__ && tooFar && !isVisited(place.id) && (
        <Pressable
          style={globalStyles.secondaryButton}
          onPress={() => handleCheckIn(true)}
          disabled={busy}
          accessibilityRole="button"
        >
          <Text style={globalStyles.secondaryButtonText}>{t.checkIn.devSkip}</Text>
        </Pressable>
      )}
    </ScrollView>
  );
}