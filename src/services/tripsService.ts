import { loadUserList, saveUserList } from './userDataService';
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

// Lê as viagens da conta; as estragadas são ignoradas
export async function loadTrips(uid: string): Promise<Trip[]> {
  const items = await loadUserList(uid, 'trips');
  return items.filter(isTrip);
}

export async function saveTrips(uid: string, trips: Trip[]): Promise<void> {
  await saveUserList(uid, 'trips', trips);
}