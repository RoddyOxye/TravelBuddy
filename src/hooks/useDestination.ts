import { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { getDestination } from '../services/destinationService';
import type { Destination } from '../types/destination';

// Carrega um só destino (ecrã Destino)
export function useDestination(id: string) {
    const { language } = useLanguage();

    const [destination, setDestination] = useState<Destination | null>(null);
    const [loading, setLoading] = useState(true);
    const [hasError, setHasError] = useState(false);
    const [reloadKey, setReloadKey] = useState(0);

    useEffect(() => {
        let cancelled = false;

        getDestination(id, language)
            .then(data => {
                if (cancelled) return;
                setDestination(data);
                setHasError(false);
            })
            .catch(error => {
                if (cancelled) return;
                console.error('Erro ao carregar o destino: ', error);
                setHasError(true);
            })
            .finally(() => {
                if (!cancelled) setLoading(false);
            });

        return () => {
            cancelled = true;
        };
    }, [id, language, reloadKey]);

    const reload = () => {
        setLoading(true);
        setReloadKey(key => key + 1);
    };

    return { destination, loading, hasError, reload };
}