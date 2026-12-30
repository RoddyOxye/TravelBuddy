import { memo } from 'react';
import { View, Text, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { useTheme } from '../context/ThemeContext';
import { styles } from '../styles/ExploreScreenStyles';
import type { Destination } from '../types/destination';

type Props = {
    destination: Destination;
    onPress: (id: string) => void;
};

// Cartão de um destino na página inicial (foto, frase curta, nome e resumo)
function DestinationCard({ destination, onPress }: Props) {
    const { colors } = useTheme();

    return (
        <Pressable
            style={[styles.card, { backgroundColor: colors.surface }]}
            onPress={() => onPress(destination.id)}
            accessibilityRole="button"
        >
            {destination.image ? (
                <Image
                    source={{ uri: destination.image }}
                    style={styles.cardImage}
                    contentFit="cover"
                    transition={200}
                    accessibilityLabel={destination.name}
                />
            ) : (
                <View style={[styles.cardImage, { backgroundColor: colors.surfaceSecondary }]} />
            )}

            <View style={styles.cardBody}>
                <Text style={[styles.cardTagline, { color: colors.primary }]}>
                    {destination.tagline}
                </Text>
                <Text style={[styles.cardTitle, { color: colors.text }]}>
                    {destination.name}
                </Text>
                <Text
                    style={[styles.cardDescription, { color: colors.textSecondary }]}
                    numberOfLines={3}
                >
                    {destination.description}
                </Text>
            </View>
        </Pressable>
    );
}

// memo: o cartão só volta a desenhar-se se o destino mudar
export default memo(DestinationCard);