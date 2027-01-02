import {
    View, Text, Image, Pressable, ScrollView
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { RootNav } from '../navigation/types';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { useGlobalStyles } from '../hooks/useGlobalStyles';
import { styles } from '../styles/ProfileScreenStyles';
import { useProfile } from '../hooks/useProfile';
import { AVATARS } from '../constants/avatars';
import { useTravelStats } from '../hooks/useTravelStats';
import { formatLongDate } from '../utils/dates';
import { useChallenges } from '../context/ChallengesContext';
import { CHALLENGES } from '../constants/challenges';
import { useCommunity } from '../hooks/useCommunity';
import { tripPostId } from '../services/communityService';

export default function ProfileScreen() {

    const { user, avatarId } = useProfile();
    const { colors } = useTheme();
    const { t, language } = useLanguage();
    const globalStyles = useGlobalStyles();
    const navigation = useNavigation<RootNav>();
    const { completedTrips, tripsCount, placesCount } = useTravelStats();
    const { completedCount, progressOf } = useChallenges();
    const { isShared, confirmAndShare } = useCommunity();

    if (!user) return null;

    const year = user.creationTime
        ? new Date(user.creationTime).getUTCFullYear()
        : null;

    // Medalhas ficam "—" até existirem os Desafios
    const stats = [
        { label: t.profile.trips, value: String(tripsCount) },
        { label: t.profile.places, value: String(placesCount) },
        { label: t.profile.medals, value: String(completedCount) },
    ];

    // Desafios concluídos = medalhas ganhas
    const earnedMedals = CHALLENGES.filter(challenge => progressOf(challenge).completed);

    return (
        <ScrollView
            style={globalStyles.screen}
            contentContainerStyle={globalStyles.screenContent}
            showsVerticalScrollIndicator={false}
        >
            {/* Cabeçalho */}
            <View style={styles.header}>
                <Text style={[
                    styles.title,
                    { color: colors.text }
                ]}>
                    {t.profile.title}
                </Text>

                <Pressable
                    style={[
                        styles.settingsButton,
                        { backgroundColor: colors.surface }
                    ]}
                    onPress={() => navigation.navigate('Settings')}
                    accessibilityLabel={t.settings.title}
                    accessibilityRole="button"
                >
                    <Ionicons
                        name="settings-outline"
                        size={24}
                        color={colors.primary}
                    />
                </Pressable>
            </View>

            {/* Dados do utilizador */}
            <View style={styles.profile}>
                <Image
                    source={AVATARS[avatarId]}
                    style={styles.avatar}
                    resizeMode="contain"
                />

                <Text style={[
                    styles.name,
                    { color: colors.text }
                ]}>
                    {user.displayName || t.profile.defaultName}
                </Text>

                <Text style={globalStyles.secondaryText}>
                    {user.email}
                </Text>

                {year !== null && Number.isFinite(year) && (
                    <Text style={globalStyles.secondaryText}>
                        {t.profile.memberSince} {year}.
                    </Text>
                )}

                <Pressable
                    style={globalStyles.secondaryButton}
                    onPress={() => navigation.navigate('EditProfile')}
                >
                    <Text style={globalStyles.secondaryButtonText}>
                        {t.profile.editProfile}
                    </Text>
                </Pressable>
            </View>

            {/* Estatísticas */}
            <View style={[globalStyles.card, styles.stats]}>
                {stats.map(({label, value}) => (
                    <View key={label} style={styles.stat}>
                        <Text style={[
                            styles.statValue,
                            { color: colors.primary }
                        ]}>
                            {value}
                        </Text>

                        <Text style={[
                            styles.statLabel,
                            { color: colors.textSecondary }
                        ]}>
                            {label}
                        </Text>
                    </View>
                ))}
            </View>
            
            {/* Conquistas: medalhas ganhas e atalhos para a caderneta e os desafios */}
            <View style={globalStyles.section}>
                <View style={styles.sectionHeader}>
                    <Text style={globalStyles.sectionTitle}>
                        {t.profile.achievements}
                    </Text>
                    <Pressable
                        onPress={() => navigation.navigate('Achievements')}
                        accessibilityRole="button"
                    >
                        <Text style={[styles.link, { color: colors.primary }]}>
                            {t.profile.viewAll}
                        </Text>
                    </Pressable>
                </View>

                <View style={[globalStyles.card, styles.emptyCard]}>
                    {earnedMedals.length === 0 ? (
                        <>
                            <Ionicons name="medal-outline" size={40} color={colors.primary} />
                            <Text style={[globalStyles.secondaryText, { textAlign: 'center' }]}>
                                {t.profile.emptyAchievements}
                            </Text>
                        </>
                    ) : (
                        <View style={styles.medalRow}>
                            {earnedMedals.map(challenge => (
                                <View key={challenge.id} style={styles.medal}>
                                    <View style={[styles.medalIcon, { backgroundColor: colors.surfaceSecondary }]}>
                                        <Ionicons name={challenge.icon} size={28} color={colors.primary} />
                                    </View>
                                    <Text style={[styles.statLabel, { color: colors.text }]}>
                                        {t.challenges.items[challenge.id].title}
                                    </Text>
                                </View>
                            ))}
                        </View>
                    )}

                    <Pressable
                        style={globalStyles.secondaryButton}
                        onPress={() => navigation.navigate('Challenges')}
                        accessibilityRole="button"
                    >
                        <Text style={globalStyles.secondaryButtonText}>
                            {t.achievements.viewChallenges}
                        </Text>
                    </Pressable>
                </View>
            </View>

            {/* Histórico de viagens */}
            <View style={globalStyles.section}>
                <Text style={globalStyles.sectionTitle}>
                    {t.profile.history}
                </Text>

                {completedTrips.length === 0 ? (
                <View style={[globalStyles.card, styles.emptyCard]}>
                    <Ionicons name="airplane-outline" size={40} color={colors.primary} />
                    <Text style={[globalStyles.secondaryText, { textAlign: 'center' }]}>
                        {t.profile.emptyHistory}
                    </Text>
                </View>
                ) : (
                    completedTrips.map(({ trip, days }) => {
                        const postId = tripPostId(user.uid, trip.id);
                        const shared = isShared(postId);
                        return (
                            <View key={trip.id} style={[globalStyles.card, styles.tripCard]}>
                                <View style={[styles.tripIcon, { backgroundColor: colors.surfaceSecondary }]}>
                                    <Ionicons name="airplane-outline" size={28} color={colors.primary} />
                                </View>

                                <View style={styles.tripInfo}>
                                    <Text style={[styles.tripName, { color: colors.text }]}>
                                        {trip.destination}
                                    </Text>
                                    <Text style={globalStyles.secondaryText}>
                                        {formatLongDate(trip.startDate, language)} · {days}{' '}
                                        {days === 1 ? t.itinerary.day : t.itinerary.days}
                                    </Text>
                                    <View style={[styles.badge, { backgroundColor: colors.surfaceSecondary }]}>
                                        <Text style={[styles.badgeText, { color: colors.primary }]}>
                                            {t.profile.completedTrip}
                                        </Text>
                                    </View>
                                </View>

                                {/* Partilhar a viagem na Comunidade (desativado depois de partilhar) */}
                                <Pressable
                                    style={styles.shareButton}
                                    onPress={() =>
                                        confirmAndShare(
                                            postId,
                                            { type: 'trip', destination: trip.destination.slice(0, 60), days },
                                            t.community.shareTripTitle
                                        )
                                    }
                                    disabled={shared}
                                    accessibilityRole="button"
                                    accessibilityLabel={shared ? t.community.shared : t.community.share}
                                >
                                    <Ionicons
                                        name={shared ? 'checkmark-circle' : 'share-social-outline'}
                                        size={24}
                                        color={colors.primary}
                                    />
                                </Pressable>
                            </View>
                        );
                    })
                )}
            </View>
        </ScrollView>
    );
}