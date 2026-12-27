import { useMemo } from 'react';
import { useTheme } from '../context/ThemeContext';
import { createGlobalStyles } from '../styles/globalStyles';

export function useGlobalStyles() {
    const { colors } = useTheme();
    return useMemo(() => createGlobalStyles(colors), [colors]);
}