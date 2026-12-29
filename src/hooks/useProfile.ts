import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';

import { DEFAULT_AVATAR } from '../constants/avatars';
import type { AvatarId } from '../constants/avatars';

import * as profileService from '../services/profileService';

export function useProfile() {
    const {user, updateName} = useAuth();
    const [avatarId, setAvatarId] = useState<AvatarId>(DEFAULT_AVATAR);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const uid = user?.uid;

    useEffect(() => {
        if (!uid) {
            setLoading(false);
            return;
        }

        setAvatarId(DEFAULT_AVATAR);
        setLoading(true);
        setError(false);

        return profileService.watchAvatar(
            uid,
            avatarId => {
                setAvatarId(avatarId);
                setLoading(false);
            },
            () => {
                setError(true);
                setLoading(false);
            }
        );
    }, [uid]);

    const saveProfile = async (
        name: string,
        selectedAvatar: AvatarId
    ) => {
        if (!user) {
            throw new Error('Utilizador não autenticado');
        }
        await updateName(name);
        await profileService.saveAvatar(user.uid, selectedAvatar);
    };
    
    return {
        user,
        avatarId,
        loading,
        error,
        saveProfile
    };
}