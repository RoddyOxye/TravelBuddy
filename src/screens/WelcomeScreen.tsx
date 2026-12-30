import { View, Text, Image, Pressable } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { styles } from '../styles/welcomeStyles';
import { WELCOME_STORAGE_KEY } from '../utils/storageKeys';

type Props = {
    onContinue: () => void;
};

// Exrã de boas-vindas (só aparece na primeira vez que a app abre)
export default function WelcomeScreen({ onContinue }: Props) {
    const { colors } = useTheme();
    const { t } = useLanguage();

    // Guarda que as boas-vindas já foram vistas e segue para a app
    const handleStart = async () => {
        try {
            await AsyncStorage.setItem(WELCOME_STORAGE_KEY, 'true');
        } catch (error) {
            console.error('Erro ao guardar boas-vindas:', error);
        }

        onContinue();
    };

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            {/* Nome da app: não se traduz */}
            <Text style={[styles.logo, { color: colors.primary }]}>
                TravelBuddy
            </Text>

            <Image
                source={require('../images/mascot-camera.png')}
                style={styles.mascot}
                resizeMode="contain"
            />

            <Text style={[styles.title, { color: colors.text }]}>
                {t.welcome.title}
            </Text>

            <Text style={[styles.description, { color: colors.textSecondary }]}>
                {t.welcome.description}
            </Text>

            <Pressable
                style={[styles.button, { backgroundColor: colors.primary }]}
                onPress={handleStart}
                accessibilityRole="button"
            >
                <Text style={[styles.buttonText, { color: colors.primaryForeground }]}>
                    {t.welcome.start}
                </Text>
            </Pressable>

            <Text style={[styles.footer, { color: colors.textSecondary }]}>
                {t.welcome.footer}
            </Text>
        </View>
    );
}