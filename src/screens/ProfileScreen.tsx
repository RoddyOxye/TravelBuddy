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

export default function ProfileScreen() {

    const { user, avatarId } = useProfile();
    const { colors } = useTheme();
    const { t } = useLanguage();
    const globalStyles = useGlobalStyles();
    const navigation = useNavigation<RootNav>();

    if (!user) return null;

    const year = user.creationTime
        ? new Date(user.creationTime).getUTCFullYear()
        : null;

    const stats = [
        t.profile.trips,
        t.profile.places,
        t.profile.medals
    ];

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
                {stats.map(label => (
                    <View key={label} style={styles.stat}>
                        <Text style={[
                            styles.statValue,
                            { color: colors.primary }
                        ]}>
                            —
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

            <Text style={globalStyles.secondaryText}>
                {t.profile.statsPending}
            </Text>

            {/* Conquistas */}
            <View style={globalStyles.section}>
                <Text style={globalStyles.sectionTitle}>
                    {t.profile.achievements}
                </Text>

                <View style={[
                    globalStyles.card,
                    styles.emptyCard
                ]}>
                    <Ionicons
                        name="medal-outline"
                        size={40}
                        color={colors.primary}
                    />

                    <Text style={[
                        globalStyles.secondaryText,
                        { textAlign: 'center' }
                    ]}>
                        {t.profile.emptyAchievements}
                    </Text>
                </View>
            </View>

            {/* Histórico de viagens */}
            <View style={globalStyles.section}>
                <Text style={globalStyles.sectionTitle}>
                    {t.profile.history}
                </Text>

                <View style={[
                    globalStyles.card,
                    styles.emptyCard
                ]}>
                    <Ionicons
                        name="airplane-outline"
                        size={40}
                        color={colors.primary}
                    />

                    <Text style={[
                        globalStyles.secondaryText,
                        { textAlign: 'center' }
                    ]}>
                        {t.profile.emptyHistory}
                    </Text>
                </View>
            </View>
        </ScrollView>
    );
}