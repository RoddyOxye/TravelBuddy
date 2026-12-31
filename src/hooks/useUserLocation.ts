import { useEffect, useState } from 'react';
import { getUserLocation } from '../services/locationService';
import type { UserLocation } from '../services/locationService';

// Localização da pessoa (null se não deu autorização ou se falhou)
export function useUserLocation() {
    const [location, setLocation] = useState<UserLocation | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let cancelled = false;

        getUserLocation().then(data => {
            if (cancelled) return;
            setLocation(data);
            setLoading(false);
        });

        return () => {
            cancelled = true;
        };
    }, []);

    return { location, loading };
}