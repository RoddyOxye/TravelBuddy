import AsyncStorage from '@react-native-async-storage/async-storage';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '../config/firebase';
import { favoritesStorageKey, tripsStorageKey, checkInsStorageKey } from '../utils/storageKeys';

// As listas de dados pessoais guardadas na conta
export type UserListName = 'favorites' | 'trips' | 'checkIns';

// Cada lista também tem uma cópia local (para funcionar sem internet)
const localKeys: Record<UserListName, (uid: string) => string> = {
  favorites: favoritesStorageKey,
  trips: tripsStorageKey,
  checkIns: checkInsStorageKey,
};

// Documento da lista no Firestore: users/{uid}/data/{name}, com o campo "items"
const listDoc = (uid: string, name: UserListName) => doc(db, 'users', uid, 'data', name);

// Lê a cópia local; se não existir ou estiver estragada, devolve []
async function readLocal(uid: string, name: UserListName): Promise<unknown[]> {
  const saved = await AsyncStorage.getItem(localKeys[name](uid));
  if (!saved) return [];

  try {
    const parsed: unknown = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeLocal(uid: string, name: UserListName, items: unknown[]) {
  await AsyncStorage.setItem(localKeys[name](uid), JSON.stringify(items));
}

// Lê a lista da conta. Sem internet, usa a cópia local.
export async function loadUserList(uid: string, name: UserListName): Promise<unknown[]> {
  try {
    const snapshot = await getDoc(listDoc(uid, name));

    // Primeira vez nesta conta: envia para o Firestore o que já existia no telemóvel
    if (!snapshot.exists()) {
      const local = await readLocal(uid, name);
      if (local.length > 0) await setDoc(listDoc(uid, name), { items: local });
      return local;
    }

    const items: unknown = snapshot.data().items;
    const list = Array.isArray(items) ? items : [];
    await writeLocal(uid, name, list); // atualiza a cópia local
    return list;
  } catch (error) {
    console.warn(`Firestore indisponível (${name}); a usar a cópia local:`, error);
    return readLocal(uid, name);
  }
}

// Grava a lista no telemóvel (logo) e na conta (o Firestore envia quando houver internet)
export async function saveUserList(uid: string, name: UserListName, items: unknown[]) {
  await writeLocal(uid, name, items);
  await setDoc(listDoc(uid, name), { items });
}