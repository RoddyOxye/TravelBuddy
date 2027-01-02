import { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import LoadingScreen from './screens/LoadingScreen';
import { useGlobalStyles } from './hooks/useGlobalStyles';
import { SafeAreaProvider, SafeAreaView, } from 'react-native-safe-area-context';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import RootNavigator from './navigation/RootNavigator';
import { LanguageProvider } from './context/LanguageContext';
import { AuthProvider } from './context/AuthContext';
import { FavoritesProvider } from './context/FavoritesContext';
import { TripsProvider } from './context/TripsContext';
import { ChallengesProvider } from './context/ChallengesContext';

function AppContent() {
  const { mode, colors } = useTheme();
  const globalStyles = useGlobalStyles();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const baseTheme = mode === 'dark' ? DarkTheme : DefaultTheme;
  const navigationTheme = {
    ...baseTheme,
    colors: {
      ...baseTheme.colors,
      primary: colors.primary,
      background: colors.background,
      card: colors.surface,
      text: colors.text,
      border: colors.border,
    },
  };

  return (
    <SafeAreaView edges={['top']} style={globalStyles.screen}>
      <StatusBar style={mode === 'dark' ? 'light' : 'dark'} />
      {loading ? (
        <LoadingScreen />
      ) : (
        <NavigationContainer theme={navigationTheme}>
          <RootNavigator />
        </NavigationContainer>
      )}
    </SafeAreaView>
  );
}

export default function App() {
    return (
        <SafeAreaProvider>
            <ThemeProvider>
                <LanguageProvider>
                    <AuthProvider>
                      <FavoritesProvider>
                        <TripsProvider>
                          <ChallengesProvider>
                            <AppContent />
                          </ChallengesProvider>
                        </TripsProvider>
                      </FavoritesProvider>
                    </AuthProvider>
                </LanguageProvider>
            </ThemeProvider>
        </SafeAreaProvider>
    );
}