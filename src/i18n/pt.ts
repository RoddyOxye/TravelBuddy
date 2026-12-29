export const pt = {
    tabs: {
        explore: 'Explorar',
        itinerary: 'Roteiros',
        map: 'Mapa',
        community: 'Comunidade',
        profile: 'Perfil',
    },

    explore: {
        eyebrow: 'Portugal, à tua espera',
        greeting: 'Onde vamos hoje?',
        defaultName: 'viajante',
        searchPlaceholder: 'Destinos, monumentos, aventuras...',
        discoverTitle: 'A tua próxima descoberta',
        categories: {
            all: 'Para ti',
            cities: 'Cidades',
            nature: 'Natureza',
            culture: 'Cultura',
        },
        loading: 'A carregar destinos...',
        error: 'Não foi possível carregar os destinos.',
        retry: 'Tentar outra vez',
        empty: 'Nenhum destino encontrado.',
    },

    auth: {
        email: 'Email',
        emailPlaceholder: 'email@exemplo.com',
        password: 'Palavra-passe',
        passwordPlaceholder: 'Introduz a palavra-passe',
        loading: 'Aguarda...',
        invalidEmail: 'Introduz um email válido.',
        requiredPassword: 'Introduz a palavra-passe.',
        showPassword: 'Mostrar palavra-passe',
        hidePassword: 'Ocultar palavra-passe',

        errors: {
            invalidCredentials: 'Email ou palavra-passe incorretos.',
            emailInUse: 'Este email já está registado.',
            weakPassword: 'A palavra-passe não cumpre os requisitos.',
            networkError: 'Verifica a tua ligação à Internet.',
            tooManyRequests: 'Demasiadas tentativas. Tenta novamente mais tarde.',
        },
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

    register: {
        title: 'A tua próxima aventura começa aqui.',
        subtitle: 'Cria uma conta e começa a explorar.',
        tab: 'Criar conta',
        name: 'Nome',
        namePlaceholder: 'Introduz o teu nome',
        confirmPassword: 'Confirmar palavra-passe',
        button: 'Criar conta',
        requiredName: 'Introduz o teu nome.',
        passwordLength: 'A palavra-passe deve ter pelo menos 8 caracteres.',
        passwordMismatch: 'As palavras-passe não coincidem.',
        error: 'Não foi possível criar a conta.',
        profileError: 'Conta criada, mas não foi possível guardar o nome.',
    },
};

export type Translations = typeof pt;