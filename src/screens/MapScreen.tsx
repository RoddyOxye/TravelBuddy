import { useMemo, useState } from 'react';
import { View, Text, Pressable, ActivityIndicator } from 'react-native';
import { Image } from 'expo-image';
import { useNavigation } from '@react-navigation/native';
import type { RootNav } from '../navigation/types';
import { distanceInKm, formatDistance } from '../utils/distance';
import { Ionicons } from '@expo/vector-icons';
import MapView, { Marker } from 'react-native-maps';
import type { Region } from 'react-native-maps';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { useGlobalStyles } from '../hooks/useGlobalStyles';
import { useDestinations } from '../hooks/useDestinations';
import { useUserLocation } from '../hooks/useUserLocation';
import { useHeading, toDirectionIndex } from '../hooks/useHeading';
import { styles } from '../styles/MapScreenStyles';

//Vista de Portugal continental, para quando não há localização
const PORTUGAL: Region = { latitude: 39.6, longitude: -8.0, latitudeDelta: 6, longitudeDelta: 6};

export default function MapScreen() {
    const { colors } = useTheme();
    const { t } = useLanguage();
    const globalStyles = useGlobalStyles();
    const { location, loading: locationLoading } = useUserLocation();
    const { destinations, loading, hasError, reload } = useDestinations();
    const heading = useHeading();
    const navigation = useNavigation<RootNav>();
    const [selectedId, setSelectedId] = useState<string | null>(null);

    // Destinos com a distância até à pessoa, do mais perto para o mais longe
    const nearby = useMemo(() => {
        if (!location) return [];

        return destinations
            .flatMap(destination =>
                destination.latitude === null || destination.longitude === null
                ? []
                :[{
                    destination,
                    km: distanceInKm(location, {
                        latitude: destination.latitude,
                        longitude: destination.longitude,
                    }),
                }]
            )
            .sort((a, b) => a.km - b.km);
    }, [location, destinations]);

    // O destino tocado no mapa, ou então o mais perto
    const shown = nearby.find(item => item.destination.id === selectedId) ?? nearby[0];

    // A carregar (localização ou destinos)
    if (loading || locationLoading) {
        return (
            <View style={[globalStyles.screen, styles.centered]}>
                <ActivityIndicator color={colors.primary} />
                <Text style={globalStyles.secondaryText}>{t.map.loading}</Text>
            </View>
        );
    }

    // Erro ao carregar os destinos
    if (hasError) {
        return (
            <View style={[globalStyles.screen, styles.centered]}>
                <Text style={globalStyles.bodyText}>{t.map.error}</Text>
                <Pressable style={globalStyles.primaryButton} onPress={reload}>
                    <Text style={globalStyles.primaryButtonText}>{t.map.retry}</Text>
                </Pressable>
            </View>
        );
    }

    // Centra o mapa na pessoa; sem localização, mostra Portugal
    const initialRegion: Region = location
        ? {
            latitude: location.latitude,
            longitude: location.longitude,
            latitudeDelta: 0.3,
            longitudeDelta: 0.3,
        }
        : PORTUGAL;

    return (
        <View style={styles.container}>
            <MapView style={styles.map} initialRegion={initialRegion} showsUserLocation>
                {/* Um marcador por destino (só os que têm coordenadas */}
                {destinations.map(destination =>
                    destination.latitude !== null && destination.longitude !== null ? (
                        <Marker
                            key={destination.id}
                            coordinate={{ latitude: destination.latitude, longitude: destination.longitude }}
                            title={destination.name}
                            description={destination.tagline}
                            pinColor={colors.primary}
                            onPress={() => setSelectedId(destination.id)}
                        />
                    ) : null
                )}
            </MapView>

            {/* Chip do GPS */}
            <View
                style={[
                    styles.gpsChip,
                    { backgroundColor: location ? colors.surfaceSecondary : colors.surface },
                ]}
            >
                <Text
                    style={[styles.gpsText, { color: location ? colors.primary : colors.textSecondary }]}
                >
                    {location ? t.map.gpsOn : t.map.gpsOff}
                </Text>
            </View>

            {/* Zona de baixo: bússola (e, no passo 9, o cartão) */}
            <View style={styles.bottomArea}>
                {heading !== null && (
                    <View style={styles.compassRow}>
                        <View style={[styles.compassPill, { backgroundColor: colors.surface }]}>
                            <Ionicons name="compass-outline" size={20} color={colors.primary} />
                            <Text style={[styles.compassPillText, { color: colors.primary }]}>
                                {t.map.compass} · {heading}º {t.map.directions[toDirectionIndex(heading)]}
                            </Text>
                        </View>

                        {/* A seta roda ao contrário do telemóvel, para apontar sempre para norte */}
                        <View style={[styles.compassBox, { backgroundColor: colors.surface }]}>
                            <Text style={[styles.compassNorth, { color: colors.primary }]}>N</Text>
                            <Ionicons
                                name="arrow-up"
                                size={30}
                                color={colors.primary}
                                style={{ transform: [{ rotate: `${-heading}deg` }] }}
                            />
                        </View>
                    </View>
                )}

                {/* Cartão: destino escolhido ou mais perto */}
                <View style={[styles.card, { backgroundColor: colors.surface }]}>
                    {shown ? (
                        <>
                            <Text style={[styles.cardEyebrow, { color: colors.primary }]}>
                                {t.map.nextDiscovery}
                            </Text>

                            <View style={styles.cardRow}>
                                <View style={styles.cardText}>
                                    <Text
                                        style={[styles.cardTitle, { color: colors.text }]}
                                        numberOfLines={2}
                                    >
                                        {shown.destination.name}
                                    </Text>
                                    <View style={styles.cardMeta}>
                                        <Ionicons name="locate-outline" size={18} color={colors.primary} />
                                        <Text style={globalStyles.secondaryText}>
                                            {formatDistance(shown.km)} {t.map.away}
                                        </Text>
                                    </View>
                                </View>

                                {shown.destination.image ? (
                                    <Image
                                        source={{ uri: shown.destination.image }}
                                        style={styles.cardImage}
                                        contentFit="cover"
                                        transition={200}
                                    />
                                ) : null}
                            </View>

                            <Pressable
                                style={globalStyles.primaryButton}
                                onPress={() =>
                                    navigation.navigate('Destination', { id: shown.destination.id })
                                }
                                accessibilityRole="button"
                            >
                                <View style={styles.buttonContent}>
                                    <Text style={globalStyles.primaryButtonText}>
                                        {t.map.viewDestination}
                                    </Text>
                                    <Ionicons
                                        name="arrow-forward"
                                        size={18}
                                        color={colors.primaryForeground}
                                    />
                                </View>
                            </Pressable>
                        </>
                    ) : (
                        <Text style={globalStyles.secondaryText}>{t.map.noLocation}</Text>
                    )}
                </View>
            </View>
        </View>
    );
}