import { useWeatherAt } from '../hooks/useWeatherAt';
import { WEATHER_ICONS } from '../constants/weatherIcons';
import { View, Text, ScrollView, Pressable, ActivityIndicator } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { useGlobalStyles } from '../hooks/useGlobalStyles';
import { useDestination } from '../hooks/useDestination';
import { useFavorites } from '../context/FavoritesContext';
import { styles } from '../styles/DestinationScreenStyles';

type Props = NativeStackScreenProps<RootStackParamList, 'Destination'>;

export default function DestinationScreen({ route, navigation }: Props) {
    const { id } = route.params;
    const { colors } = useTheme();
    const { t } = useLanguage();
    const globalStyles = useGlobalStyles();
    const { destination, loading, hasError, reload } = useDestination(id);
    const weather = useWeatherAt(destination?.latitude ?? null, destination?.longitude ?? null);
    const { isFavorite, toggleFavorite } = useFavorites();
    const favorite = isFavorite(id);

    // A carregar
    if (loading) {
        return (
            <View style={[globalStyles.screen, styles.centered]}>
                <ActivityIndicator color={colors.primary} />
                <Text style={globalStyles.secondaryText}>{t.destination.loading}</Text>
            </View>
        );
    }

    // Erro
    if (hasError || !destination) {
        return (
            <View style={[globalStyles.screen, styles.centered]}>
                <Text style={globalStyles.bodyText}>{t.destination.error}</Text>
                <Pressable style={globalStyles.primaryButton} onPress={reload}>
                    <Text style={globalStyles.primaryButtonText}>{t.destination.retry}</Text>
                </Pressable>
                <Pressable onPress={() => navigation.goBack()}>
                    <Text style={{ color: colors.primary }}>{t.destination.back}</Text>
                </Pressable>
            </View>
        );
    }

    return (
        <ScrollView style={globalStyles.screen}>
            {/* Foto com o botão voltar e o país por cima */}
            <View>
                {destination.image ? (
                    <Image
                        source={{ uri: destination.image }}
                        style={styles.hero}
                        contentFit="cover"
                        transition={200}
                        accessibilityLabel={destination.name}
                    />
                ) : (
                    <View style={[styles.hero, { backgroundColor: colors.surfaceSecondary }]} />
                )}

                <Pressable
                    style={[styles.backButton, { backgroundColor: colors.surface }]}
                    onPress={() => navigation.goBack()}
                    accessibilityRole="button"
                    accessibilityLabel={t.destination.back}
                >
                    <Ionicons name="chevron-back" size={24} color={colors.text} />
                </Pressable>

                <Pressable
                    style={[styles.favoriteButton, { backgroundColor: colors.surface }]}
                    onPress={() => toggleFavorite(id)}
                    accessibilityRole="button"
                    accessibilityState={{ selected: favorite }}
                    accessibilityLabel={
                        favorite ? t.destination.removeFavorite : t.destination.addFavorite
                    }
                >
                    <Ionicons
                        name={favorite ? 'heart' : 'heart-outline'}
                        size={24}
                        color={favorite ? colors.primary : colors.text}
                    />
                </Pressable>

                <View style={[styles.countryBadge, { backgroundColor: colors.surface }]}>
                    <Ionicons name="location-outline" size={16} color={colors.primary} />
                    <Text style={[styles.countryText, { color: colors.primary }]}>
                        {t.destination.country}
                    </Text>
                </View>
            </View>
            {/* Nome, frase curta e tempo */}
            <View style={styles.body}>
                <View style={styles.headerRow}>
                    <View style={styles.headerText}>
                        <Text style={[styles.name, { color: colors.text }]}>
                            {destination.name}
                        </Text>
                        <Text style={globalStyles.secondaryText}>{destination.tagline}</Text>
                    </View>

                    {weather && (
                        <View style={[styles.weatherBox, { backgroundColor: colors.surfaceSecondary }]}>
                            <View style={styles.weatherRow}>
                                <Ionicons
                                    name={WEATHER_ICONS[weather.condition]}
                                    size={22}
                                    color={colors.primary}
                                />
                                <Text style={[styles.weatherTemp, { color: colors.primary }]}>
                                    {weather.temperature}º
                                </Text>
                            </View>
                            <Text style={{ color: colors.primary }}>
                                {t.weather.conditions[weather.condition]}
                            </Text>
                        </View>
                    )}
                </View>

                {/* Separador "Descobrir" e texto da Wikipedia */}
                <View style={[styles.tab, { borderBottomColor: colors.primary }]}>
                    <Text style={[styles.tabText, { color: colors.primary }]}>
                        {t.destination.discover}
                    </Text>
                </View>

                <Text style={[styles.description, { color: colors.textSecondary }]}>
                    {destination.description}
                </Text>
            </View>
        </ScrollView>
    );
}