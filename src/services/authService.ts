import {
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    sendPasswordResetEmail,
    onAuthStateChanged,
    updateProfile,
    signOut
} from 'firebase/auth';
import type { User } from 'firebase/auth';
import { auth } from '../config/firebase';
import {getAuthErrorCode} from '../utils/authErrors';

export type AuthUser = {
    uid: string;
    email: string | null;
    displayName: string | null;
    photoURL: string | null;
    creationTime: string | null;
};

function getUserData(user: User): AuthUser {
    return {
        uid: user.uid,
        email: user.email,
        displayName: user.displayName,
        photoURL: user.photoURL,
        creationTime: user.metadata.creationTime ?? null
    };
}

export async function login(email: string, password: string) {
    await signInWithEmailAndPassword(auth, email.trim(), password);
}

export async function register(
    name: string,
    email: string,
    password: string
) {
    const result = await createUserWithEmailAndPassword(
        auth, email.trim(), password
    );

    let profileSaved = true;

    try {
        await updateProfile(result.user, {
            displayName: name.trim()
        });
    } catch {
        profileSaved = false;
    }

    return {
        user: getUserData(result.user),
        profileSaved
    };
}

export async function logout() {
    await signOut(auth);
}

export async function resetPassword(email: string) {
    try{
        await sendPasswordResetEmail(auth, email.trim());
    }catch(error){
        if(getAuthErrorCode(error) !== 'auth/user-not-found'){
            throw error;
        }
    }
}

export function watchAuth(callback: (user: AuthUser | null) => void) {
    return onAuthStateChanged(auth, user => {
        callback(user ? getUserData(user) : null);
    });
}

export async function updateName(name: string) {
    const user = auth.currentUser;

    if(!user){
        throw new Error('Utilizador não autenticado');
    }

    await updateProfile(user, {
        displayName: name.trim()
    });
    return getUserData(user);
}