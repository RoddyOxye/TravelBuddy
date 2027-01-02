export const WELCOME_STORAGE_KEY = 'travelbuddy_has_seen_welcome';

// Uma lista de favoritos por conta (a chave inclui o id do utilizador)
export const favoritesStorageKey = (uid: string) => `travelbuddy_favorites_${uid}`;

// As viagens (roteiros) de cada conta
export const tripsStorageKey = (uid: string) => `travelbuddy_trips_${uid}`;