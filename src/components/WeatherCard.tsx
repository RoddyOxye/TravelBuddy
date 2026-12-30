import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { styles } from '../styles/ExploreScreenStyles';
import type { Weather, WeatherCondition } from '../types/weather';
import { WEATHER_ICONS } from '../constants/weatherIcons';

// Condições em que a frase convida a sair de casa
const goodConditions: WeatherCondition[] = ['clear', 'partlyCloudy', 'cloudy'];

type Props = {
    weather: Weather;
    city: string | null;
    usingDefault: boolean;
};

// Cartão do tempo na página inicial (cidade, frase, temperatura e condição)
export default function WeatherCard({ weather, city, usingDefault }: Props) {
    const  { colors } = useTheme();
    const { t } = useLanguage();

    const cityName = usingDefault ? t.weather.defaultCity : city ?? t.weather.yourLocation;
    const message = goodConditions.includes(weather.condition)
        ? t.weather.goodDay
        : t.weather.indoorDay;

    return (
        <View style={[styles.weatherCard, { backgroundColor: colors.surfaceSecondary }]}>
            <Ionicons name={WEATHER_ICONS[weather.condition]} size={36} color={colors.primary} />

            <View style={styles.weatherInfo}>
                <Text style={[styles.weatherCity, { color: colors.primary }]}>{cityName}</Text>
                <Text style={{ color: colors.textSecondary }}>{message}</Text>
            </View>

            <View style={styles.weatherRight}>
                <Text style={[styles.weatherTemp, { color: colors.primary }]}>
                    {weather.temperature}º
                </Text>
                <Text style={{ color: colors.textSecondary }}>
                    {t.weather.conditions[weather.condition]}
                </Text>
            </View>
        </View>
    );
}