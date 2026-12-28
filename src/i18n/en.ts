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
        tab: 'Iniciar sessão',
        title: 'Que bom ver-te por aqui.',
        subtitle: 'Entra e continua a tua próxima aventura.',
        forgotPassword: 'Esqueceste-te da palavra-passe?',
        button: 'Entrar',
        error: 'Não foi possível iniciar sessão.',
        resetSuccess: 'Se a conta existir, receberás um email de recuperação.',
        resetError: 'Não foi possível recuperar a palavra-passe.',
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

