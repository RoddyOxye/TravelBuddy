import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { pt, Translations } from '../i18n/pt';
import { en } from '../i18n/en';

export type Language = 'pt' | 'en';
const STORAGE_KEY = 'travelbuddy_language';

type LanguageContextValue = {
    language: Language;
    t: Translations;
    setLanguage: (language: Language) => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
    const [language, setLanguageState] = useState<Language>('pt');

    const setLanguage = (newLanguage: Language) => {
        setLanguageState(newLanguage);
        AsyncStorage.setItem(STORAGE_KEY, newLanguage).catch(error =>
            console.error('Erro ao guardar o idioma:', error)
        );
    };

    useEffect(() => {
        AsyncStorage.getItem(STORAGE_KEY)
            .then(saved => {
                if (saved === 'pt' || saved === 'en') {
                    setLanguageState(saved);
                }
            })
            .catch(error => console.error('Erro ao carregar o idioma:', error));
    }, []);

    const t = language === 'en' ? en : pt;

    return (
        <LanguageContext value={{ language, t, setLanguage }}>
            {children}
        </LanguageContext>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);

    if (!context) {
        throw new Error('useLanguage tem de ser usado dentro de <LanguageProvider>');
    }

    return context;
}