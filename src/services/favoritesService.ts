import AsyncStorage from '@react-native-async-storage/async-storage';
import { favoritesStorageKey } from '../utils/storageKeys';

// Lê os favoritos guardados; se não houver ou estiverem estragados, devolve []
export async function loadFavorites(uid: string): Promise<string[]> {
    const saved = await AsyncStorage.getItem(favoritesStorageKey(uid));
    if (!saved) return [];

    try {
        const parsed: unknown = JSON.parse(saved);
        const isList =
            Array.isArray(parsed) && parsed.every(item => typeof item === 'string');
        return isList ? parsed : [];
    } catch {
        return [];
    }
}

export async function saveFavorites(uid: string, ids: string[]): Promise<void> {
    await AsyncStorage.setItem(favoritesStorageKey(uid), JSON.stringify(ids));
}