import { doc, onSnapshot, setDoc } from 'firebase/firestore';
import { db } from '../config/firebase';
import {
    DEFAULT_AVATAR,
    isAvatarId,
} from '../constants/avatars';
import type { AvatarId } from '../constants/avatars';

export function watchAvatar(uid: string, callback: (avatarId: AvatarId) => void, onError: () => void) {
    return onSnapshot(
        doc(db, 'profiles', uid),
        snapshot => {
            const avatarId = snapshot.data()?.avatarId;
            callback(
                isAvatarId(avatarId)
                    ? avatarId
                    : DEFAULT_AVATAR
            );
        },
        onError
    )
}

export async function saveAvatar(uid: string, avatarId: AvatarId) {
    await setDoc(
        doc(db, 'profiles', uid),
        { avatarId },
        { merge: true }
    );
}