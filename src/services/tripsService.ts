import AsyncStorage from '@react-native-async-storage/async-storage';
import { tripsStorageKey } from '../utils/storageKeys';
import type { Trip } from '../types/trip';

// Confirma os campos essenciais de uma viagem lida do armazenamento
function isTrip(value: unknown): value is Trip {
    if (typeof value !== 'object' || value === null) return false;

    const trip = value as Record<string, unknown>;
    return (
        typeof trip.id === 'string' &&
        typeof trip.destination === 'string' &&
        typeof trip.startDate === 'string' &&
        typeof trip.endDate === 'string' &&
        typeof trip.budget === 'number' &&
        Array.isArray(trip.activities) &&
        Array.isArray(trip.checklist)
    );
}

// Lê as viagens guardadas; as estragadas são ignoradas
export async function loadTrips(uid: string): Promise<Trip[]> {
    const saved = await AsyncStorage.getItem(tripsStorageKey(uid));
    if (!saved) return [];

    try {
        const parsed: unknown = JSON.parse(saved);
        return Array.isArray(parsed) ? parsed.filter(isTrip) : [];
    } catch {
        return [];
    }
}

export async function saveTrips(uid: string, trips: Trip[]) : Promise<void> {
    await AsyncStorage.setItem(tripsStorageKey(uid), JSON.stringify(trips));
}