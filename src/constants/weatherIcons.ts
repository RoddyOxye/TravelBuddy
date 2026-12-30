import type { Ionicons } from '@expo/vector-icons';
import type { WeatherCondition } from '../types/weather';

// Ícone de cada condição do tempo (usado no Explorar e no Destino)
export const WEATHER_ICONS: Record<WeatherCondition, keyof typeof Ionicons.glyphMap> = {
    clear: 'sunny-outline',
    partlyCloudy: 'partly-sunny-outline',
    cloudy: 'cloud-outline',
    fog: 'cloudy-outline',
    rain: 'rainy-outline',
    snow: 'snow-outline',
    storm: 'thunderstorm-outline',
};