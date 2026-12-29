import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import * as authService from '../services/authService';
import type { AuthUser } from '../services/authService';

type AuthContextValue = {
    user: AuthUser | null;
    loading: boolean;
    login: (email: string, password: string) => Promise<void>;
    register: (name: string, email: string, password: string) => Promise<boolean>;
    logout: () => Promise<void>;
    resetPassword: (email: string) => Promise<void>;
    updateName: (name: string) => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {

    const [user, setUser] = useState<AuthUser | null>(null);
    const [loading, setLoading] = useState(true);
    const [registering, setRegistering] = useState(false);

    useEffect(() => {
        return authService.watchAuth(user => {
            setUser(user);
            setLoading(false);
        });
    }, []);

    const register = async (
        name: string,
        email: string,
        password: string
    ) => {
        setRegistering(true);

        try {
            const result = await authService.register(
                name, email, password
            );

            setUser(result.user);

            return result.profileSaved;
        } finally {
            setRegistering(false);
        }
    };

    const updateName = async (name: string) => {
        const updateUser = await authService.updateName(name);

        setUser(current => current?.uid === updateUser.uid ? updateUser : current);
    };

    return (
        <AuthContext value={{
            // O Firebase autentica o utilizador antes de guardar o nome.
            // Durante o registo, escondemos o utilizador para evitar
            // avançar para a HomeScreen antes de terminar a atualização do perfil.
            user: registering ? null : user,
            loading,
            login: authService.login,
            register,
            logout: authService.logout,
            resetPassword: authService.resetPassword,
            updateName
        }}>
            {children}
        </AuthContext>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error('useAuth deve ser usado dentro de AuthProvider');
    }

    return context;
}