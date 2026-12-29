import * as Location from 'expo-location';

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
            const [address] = await Location.reverseGeocodeAsync({ latitude, longitude });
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