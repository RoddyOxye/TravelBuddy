import * as Location from 'expo-location';
import { loadPreferences } from './preferencesService';

export type UserLocation = {
    latitude: number;
    longitude: number;
    city: string | null;
};

// Pede autorização e devolve a localização da pessoa, ou null se não for possível
export async function getUserLocation(): Promise<UserLocation | null> {
    try {
        const { granted } = await Location.requestForegroundPermissionsAsync();
        if(!granted) return null;

        const position = await Location.getCurrentPositionAsync({
            accuracy: Location.Accuracy.Balanced,
        });
        const { latitude, longitude } = position.coords;

        // O nome da cidade é um extra: se falhar, o tempo continua a funcionar
        let city: string | null = null;
        try {
            // A pessoa pode desligar a localização nas Definições
            const { location: enabled } = await loadPreferences();
            if (!enabled) return null;

            const { granted } = await Location.requestForegroundPermissionsAsync();
            city = address?.city ?? address?.subregion ?? null;
        } catch {
            city = null;
        }

        return { latitude, longitude, city};
    } catch (error) {
        console.warn('Localização indisponível: ', error);
        return null;
    }
}

// Avisa sempre que muda a direção para onde o telemóvel aponta (bússola), em graus
export function watchHeading(onChange: (degrees: number) => void) {
    return Location.watchHeadingAsync(heading => {
        // trueHeading é -1 sem autorização de localização: usa o norte magnético
        const degrees = heading.trueHeading >= 0 ? heading.trueHeading : heading.magHeading;
        onChange(Math.round(degrees) % 360);
    });
}