import { loadUserList, saveUserList } from './userDataService';

// Lê os favoritos da conta (só os ids que são texto)
export async function loadFavorites(uid: string): Promise<string[]> {
  const items = await loadUserList(uid, 'favorites');
  return items.filter((item): item is string => typeof item === 'string');
}

export async function saveFavorites(uid: string, ids: string[]): Promise<void> {
  await saveUserList(uid, 'favorites', ids);
}