import AsyncStorage from '@react-native-async-storage/async-storage';
import { PREFERENCES_STORAGE_KEY } from '../utils/storageKeys';

// Preferências deste telemóvel (não da conta), guardadas no AsyncStorage
export type Preferences = {
  location: boolean; // usar a localização (tempo, mapa, check-in)
};

export const DEFAULT_PREFERENCES: Preferences = { location: true };

// Lê as preferências; o que faltar ou estiver estragado fica com o valor por omissão
export async function loadPreferences(): Promise<Preferences> {
  try {
    const saved = await AsyncStorage.getItem(PREFERENCES_STORAGE_KEY);
    if (!saved) return DEFAULT_PREFERENCES;

    const parsed: unknown = JSON.parse(saved);
    const location =
      typeof parsed === 'object' && parsed !== null
        ? (parsed as Record<string, unknown>).location
        : undefined;

    return { location: typeof location === 'boolean' ? location : DEFAULT_PREFERENCES.location };
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

export async function savePreferences(preferences: Preferences): Promise<void> {
  await AsyncStorage.setItem(PREFERENCES_STORAGE_KEY, JSON.stringify(preferences));
}