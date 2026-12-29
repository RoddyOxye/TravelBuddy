import type { Translations } from './pt';

export const en: Translations = {
    tabs: {
        explore: 'Explore',
        itinerary: 'Itinerary',
        map: 'Map',
        community: 'Community',
        profile: 'Profile',
    },

    explore: {
        eyebrow: 'Portugal, waiting for you',
        greeting: 'Where are we going today?',
        defaultName: 'traveler',
        searchPlaceholder: 'Destinations, monuments, adventures...',
        discoverTitle: 'Your next discovery',
        categories: {
            all: 'For you',
            cities: 'Cities',
            nature: 'Nature',
            culture: 'Culture',
        },
        loading: 'Loading destinations...',
        error: 'Unable to load destinations.',
        retry: 'Try again',
        empty: 'No destinations found.',
    },

    login: {
        tab: 'Sign in',
        title: 'Good to see you again.',
        subtitle: 'Sign in and continue your next adventure.',
        forgotPassword: 'Forgot your password?',
        button: 'Sign in',
        error: 'Unable to sign in.',
        resetSuccess: 'If the account exists, you will receive a recovery email.',
        resetError: 'Unable to reset your password.',
    },

    auth: {
        email: 'Email',
        emailPlaceholder: 'email@example.com',
        password: 'Password',
        passwordPlaceholder: 'Enter your password',
        loading: 'Please wait...',
        invalidEmail: 'Enter a valid email address.',
        requiredPassword: 'Enter your password.',
        showPassword: 'Show password',
        hidePassword: 'Hide password',

        errors: {
            invalidCredentials: 'Incorrect email or password.',
            emailInUse: 'This email is already registered.',
            weakPassword: 'The password does not meet the requirements.',
            networkError: 'Check your Internet connection.',
            tooManyRequests: 'Too many attempts. Try again later.',
        },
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

