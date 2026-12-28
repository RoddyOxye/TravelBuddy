import type { Translations } from '../i18n/pt';

export function getAuthErrorCode(error: unknown): string {
    if (
        typeof error === 'object' &&
        error !== null &&
        'code' in error &&
        typeof error.code === 'string'
    ) {
        return error.code;
    }

    return '';
}

export function getAuthErrorMessage(
    error: unknown,
    t: Translations,
    fallback: string
): string {

    switch (getAuthErrorCode(error)) {
        case 'auth/invalid-credential':
        case 'auth/wrong-password':
        case 'auth/user-not-found':
            return t.auth.errors.invalidCredentials;

        case 'auth/email-already-in-use':
            return t.auth.errors.emailInUse;

        case 'auth/invalid-email':
            return t.auth.invalidEmail;

        case 'auth/weak-password':
        case 'auth/password-does-not-meet-requirements':
            return t.auth.errors.weakPassword;

        case 'auth/network-request-failed':
            return t.auth.errors.networkError;

        case 'auth/too-many-requests':
            return t.auth.errors.tooManyRequests;

        default:
            return fallback;
    }
}