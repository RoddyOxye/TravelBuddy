import type { Translations } from './pt';

export const en: Translations = {
    tabs: {
        explore: 'Explore',
        itinerary: 'Itinerary',
        map: 'Map',
        community: 'Community',
        profile: 'Profile',
    },

    login: {
        tab: 'Sign in',
        title: 'Good to see you again.',
        subtitle: 'Sign in and continue your next adventure.',
        email: 'Email',
        password: 'Password',
        passwordPlaceholder: 'Enter your password',
        forgotPassword: 'Forgot your password?',
        button: 'Sign in',
        loading: 'Please wait...',
        invalidEmail: 'Enter a valid email address.',
        requiredPassword: 'Enter your password.',
        error: 'Unable to sign in.',
        resetSuccess: 'If the account exists, you will receive a recovery email.',
        resetError: 'Unable to reset your password.',
    },

    register: {
        title: 'Your next adventure starts here.',
        subtitle: 'Create an account and start exploring.',
        tab: 'Create account',
        name: 'Name',
        namePlaceholder: 'Enter your name',
        confirmPassword: 'Confirm password',
        button: 'Create account',
        requiredName: 'Enter your name.',
        passwordLength: 'Your password must be at least 8 characters long.',
        passwordMismatch: 'Passwords do not match.',
        error: 'Unable to create your account.',
        profileError: 'Account created, but your name could not be saved.',
    },
};

