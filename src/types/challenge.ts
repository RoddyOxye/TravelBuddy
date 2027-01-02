import type { Ionicons } from '@expo/vector-icons';

// Os desafios que existem (os textos de cada um estão nas traduções)
export type ChallengeId = 'viewpoints' | 'lisbon' | 'flavours';

// Um local que é preciso visitar para cumprir o desafio
export type ChallengePlace = {
  id: string;
  name: string;
  area: string;
  latitude: number;
  longitude: number;
};

export type Challenge = {
  id: ChallengeId;
  icon: keyof typeof Ionicons.glyphMap;
  places: ChallengePlace[];
};

// Uma visita registada com fotografia
export type CheckIn = {
  placeId: string;
  photoUri: string;
  date: string; // 'AAAA-MM-DD'
};