import { loadUserList, saveUserList } from './userDataService';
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

// Lê as visitas da conta; as estragadas são ignoradas
export async function loadCheckIns(uid: string): Promise<CheckIn[]> {
  const items = await loadUserList(uid, 'checkIns');
  return items.filter(isCheckIn);
}

export async function saveCheckIns(uid: string, checkIns: CheckIn[]): Promise<void> {
  await saveUserList(uid, 'checkIns', checkIns);
}