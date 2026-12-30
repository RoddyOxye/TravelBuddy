import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { useAuth } from './AuthContext';
import { loadFavorites, saveFavorites } from '../services/favoritesService';

type FavoritesContextValue = {
    favorites: string[];
    isFavorite: (id: string) => boolean;
    toggleFavorite: (id: string) => void;
};

const FavoritesContext = createContext<FavoritesContextValue | null>(null);

export function FavoritesProvider({ children }: { children: ReactNode }) {
    const { user } = useAuth();
    const uid = user?.uid;
    const [favorites, setFavorites] = useState<string[]>([]);

    // Carrega os favoritos da conta com sessão iniciada
    useEffect(() => {
        if (!uid) return;

        let cancelled = false;

        loadFavorites(uid)
            .then(ids => {
                if (!cancelled) setFavorites(ids);
            })
            .catch(error => console.error('Erro ao carregar favoritos:', error));
        
        return () => {
            cancelled = true;
        };
    }, [uid]);

    // Acrescenta ou tira um destino dos favoritos, e grava a lista
    const toggleFavorite = (id: string) => {
        if (!uid) return;

        const updated = favorites.includes(id)
            ? favorites.filter(item => item !== id)
            : [...favorites, id];

        setFavorites(updated);
        saveFavorites(uid, updated).catch(error =>
            console.error('Erro ao guardar favoritos:', error)
        );
    };

    const isFavorite = (id: string) => favorites.includes(id);

    return (
        <FavoritesContext value={{ favorites, isFavorite, toggleFavorite }}>
            {children}
        </FavoritesContext>
    );
}

export function useFavorites() {
    const context = useContext(FavoritesContext);

    if (!context) {
        throw new Error('useFavorites tem de ser usado dentro de <FAvoritesProvider>');
    }

    return context;
}