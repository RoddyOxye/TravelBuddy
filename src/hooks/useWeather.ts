import { useEffect, useState } from 'react';
import { getUserLocation } from '../services/locationService';
import { getWeather } from '../services/weatherService';
import type { Weather } from '../types/weather';

// Cidade por omissão, quando não há acesso à localização
const LISBON = { latitude: 38.72, longitude: -9.14 };

export function useWeather() {
    const [weather, setWeather] = useState<Weather | null>(null);
    const [city, setCity] = useState<string | null>(null);
    const [usingDefault, setUsingDefault] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let cancelled = false;

        async function load() {
            const location = await getUserLocation();
            const coords = location ?? LISBON;

            try {
                const data = await getWeather(coords.latitude, coords.longitude);
                if (cancelled) return;

                setWeather(data);
                setCity(location?.city ?? null);
                setUsingDefault(location === null);
            } catch (error) {
                // Sem internet: o cartão do tempo não aparece
                console.warn('Tempo indisponível: ', error);
            } finally {
                if (!cancelled) setLoading(false);
            }
        }

        load();

        return () => {
            cancelled = true;
        };
    }, []);

    return { weather, city, usingDefault, loading };
}