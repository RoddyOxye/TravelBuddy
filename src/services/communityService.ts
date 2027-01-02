import { collection, deleteDoc, doc, limit, onSnapshot, orderBy, query, serverTimestamp, setDoc, Timestamp,} from 'firebase/firestore';
import type { DocumentData } from 'firebase/firestore';
import { db } from '../config/firebase';
import { isAvatarId } from '../constants/avatars';
import { CHALLENGES } from '../constants/challenges';
import type { Post, PostContent } from '../types/post';

const postsRef = collection(db, 'posts');

// O id de cada publicação junta a conta e o que se partilha.
// Assim a mesma medalha ou viagem não é publicada duas vezes.
export const medalPostId = (uid: string, challengeId: string) => `${uid}_medal_${challengeId}`;
export const tripPostId = (uid: string, tripId: string) => `${uid}_trip_${tripId}`;

// Converte um documento do Firestore numa publicação (ou null se estiver incompleto)
function toPost(id: string, data: DocumentData): Post | null {
  const { authorUid, authorName, avatarId, createdAt } = data;

  if (
    typeof authorUid !== 'string' ||
    typeof authorName !== 'string' ||
    !isAvatarId(avatarId) ||
    !(createdAt instanceof Timestamp)
  ) {
    return null;
  }

  const base = { id, authorUid, authorName, avatarId, createdAt: createdAt.toMillis() };

  if (data.type === 'medal' && CHALLENGES.some(challenge => challenge.id === data.challengeId)) {
    return { ...base, type: 'medal', challengeId: data.challengeId };
  }

  if (data.type === 'trip' && typeof data.destination === 'string' && typeof data.days === 'number') {
    return { ...base, type: 'trip', destination: data.destination, days: data.days };
  }

  return null;
}

// Segue as 50 publicações mais recentes (o feed atualiza sozinho)
export function watchPosts(onChange: (posts: Post[]) => void, onError: () => void) {
  const recentPosts = query(postsRef, orderBy('createdAt', 'desc'), limit(50));

  return onSnapshot(
    recentPosts,
    snapshot => {
      const posts = snapshot.docs
        // 'estimate': enquanto o servidor não confirma a hora, usa uma estimativa local
        .map(item => toPost(item.id, item.data({ serverTimestamps: 'estimate' })))
        .filter((post): post is Post => post !== null);
      onChange(posts);
    },
    onError
  );
}

type Author = { uid: string; name: string; avatarId: string };

export async function createPost(postId: string, author: Author, content: PostContent) {
  await setDoc(doc(postsRef, postId), {
    ...content,
    authorUid: author.uid,
    authorName: author.name,
    avatarId: author.avatarId,
    createdAt: serverTimestamp(), // a hora é dada pelo servidor (não pelo telemóvel)
  });
}

export async function deletePost(postId: string) {
  await deleteDoc(doc(postsRef, postId));
}