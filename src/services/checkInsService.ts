import AsyncStorage from '@react-native-async-storage/async-storage';
import { checkInsStorageKey } from '../utils/storageKeys';
import type { CheckIn } from '../types/challenge';

// Confirma os campos de uma visita lida do armazenamento
function isCheckIn(value: unknown): value is CheckIn {
  if (typeof value !== 'object' || value === null) return false;

  const checkIn = value as Record<string, unknown>;
  return (
    typeof checkIn.placeId === 'string' &&
    typeof checkIn.photoUri === 'string' &&
    typeof checkIn.date === 'string'
  );
}

// Lê as visitas guardadas; as estragadas são ignoradas
export async function loadCheckIns(uid: string): Promise<CheckIn[]> {
  const saved = await AsyncStorage.getItem(checkInsStorageKey(uid));
  if (!saved) return [];

  try {
    const parsed: unknown = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed.filter(isCheckIn) : [];
  } catch {
    return [];
  }
}

export async function saveCheckIns(uid: string, checkIns: CheckIn[]): Promise<void> {
  await AsyncStorage.setItem(checkInsStorageKey(uid), JSON.stringify(checkIns));
}