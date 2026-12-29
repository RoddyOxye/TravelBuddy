import { useEffect, useState } from 'react';
import { getWeather } from '../services/weatherService';
import type { Weather } from '../types/weather';

// Tempo de um sítio concreto (por exemplo, o destino aberto)
export function useWeatherAt(latitude: number | null, longitude: number | null) {
    const [weather, setWeather] = useState<Weather | null>(null);

    useEffect(() => {
        if (latitude === null || longitude === null) return;

        let cancelled = false;

        getWeather(latitude, longitude)
            .then(data => {
                if (!cancelled) setWeather(data);
            })
            .catch(error => console.warn('Tempo do destino indisponível: ', error));
        
        return () => {
            cancelled = true;
        };
    }, [latitude, longitude]);

    return weather;
}