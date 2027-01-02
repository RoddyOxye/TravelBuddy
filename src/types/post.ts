import type { AvatarId } from '../constants/avatars';
import type { ChallengeId } from './challenge';

// O que se partilha: uma medalha (desafio concluído) ou uma viagem concluída
export type PostContent =
  | { type: 'medal'; challengeId: ChallengeId }
  | { type: 'trip'; destination: string; days: number };

// Uma publicação da Comunidade, como vem do Firestore
export type Post = PostContent & {
  id: string;
  authorUid: string;
  authorName: string;
  avatarId: AvatarId;
  createdAt: number; // milissegundos desde 1970 (Date.now())
};