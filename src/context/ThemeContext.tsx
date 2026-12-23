import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { ThemeColors, lightColors, darkColors } from '../theme/colors';
import AsyncStorage from '@react-native-async-storage/async-storage';

type ThemeMode = 'light' | 'dark';
const STORAGE_KEY = 'travelbuddy_theme';

type ThemeContextValue = {
    mode: ThemeMode;
    colors: ThemeColors;
    setMode: (mode: ThemeMode) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
    const [mode, setModeState] = useState<ThemeMode>('light');
    const setMode = (newMode: ThemeMode) => {
        setModeState(newMode);
        AsyncStorage.setItem(STORAGE_KEY, newMode).catch(error => console.error('Erro ao guardar o tema:', error));
    };

    useEffect(() => {
        AsyncStorage.getItem(STORAGE_KEY).then(saved => {
            if(saved === 'light' || saved === 'dark'){
                setModeState(saved);
            }
        }).catch(error => console.error('Erro ao carregar o tema:', error));
    }, []);

    const colors = mode === 'dark' ? darkColors : lightColors;

    return(
        <ThemeContext value={{ mode, colors, setMode }}>
            {children}
        </ThemeContext>
    )
}

export function useTheme() {
    const context = useContext(ThemeContext);

    if(!context){
        throw new Error('useTheme tem de ser usado dentro de <ThemeProvider>');
    }

    return context;
}