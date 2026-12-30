import { useEffect, useMemo, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useFavorites } from '../context/FavoritesContext';
import { getDestinations } from '../services/destinationService';
import type { Category, Destination } from '../types/destination';

export type CategoryFilter = 'all' | 'favorites' | Category;

export function useDestinations(){
    const { language } = useLanguage();
    const { favorites } = useFavorites();

    const [destinations, setDestinations] = useState<Destination[]>([]);
    const [loading, setLoading] = useState(true);
    const [hasError, setHasError] = useState(false);
    const [reloadKey, setReloadKey] = useState(0);
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState<CategoryFilter>('all');

    useEffect(() => {
        let cancelled = false;

        getDestinations(language)
            .then(data => {
                if (cancelled) return;
                setDestinations(data);
                setHasError(false);
            })
            .catch(error => {
                if (cancelled) return;
                console.error('Erro ao carregar destinos:', error);
                setHasError(true);
            })
            .finally(() => {
                if (!cancelled) setLoading(false);
            })
        
        return () => {
            cancelled = true;
        };
    }, [language, reloadKey]);

    const reload = () => {
        setLoading(true);
        setReloadKey(key => key + 1);
    };

    const filteredDestinations = useMemo(() => {
        const query = search.trim().toLowerCase();

        return destinations.filter(destination => {
            // "Para ti" mostra todos; "Favoritos" só os guardados; senão, a categoria
            const matchesCategory =
                category === 'all' ||
                (category === 'favorites'
                    ? favorites.includes(destination.id)
                    : destination.category === category);

            return matchesCategory && destination.name.toLowerCase().includes(query);
        });
    }, [destinations, search, category, favorites]);

    return { 
        destinations: filteredDestinations,
        loading,
        hasError,
        reload,
        search,
        setSearch,
        category,
        setCategory,
     };
}