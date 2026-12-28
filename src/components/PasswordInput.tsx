import { useState } from 'react';
import { View, TextInput, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { useGlobalStyles } from '../hooks/useGlobalStyles';
import { styles } from '../styles/AuthScreenStyles';

type Props = {
    value: string;
    onChangeText: (value: string) => void;
    placeholder?: string;
};

export default function PasswordInput({
    value,
    onChangeText,
    placeholder
}: Props) {

    const { colors } = useTheme();
    const { t } = useLanguage();
    const globalStyles = useGlobalStyles();

    const [showPassword, setShowPassword] = useState(false);

    return (
        <View style={styles.passwordRow}>
            <TextInput
                style={[
                    globalStyles.input,
                    styles.passwordInput
                ]}
                placeholder={placeholder ?? t.auth.passwordPlaceholder}
                placeholderTextColor={colors.textSecondary}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                autoCorrect={false}
                value={value}
                onChangeText={onChangeText}
            />

            <Pressable
                onPress={() => setShowPassword(!showPassword)}
                accessibilityRole="button"
                accessibilityLabel={
                    showPassword
                        ? t.auth.hidePassword
                        : t.auth.showPassword
                }
            >
                <Ionicons
                    name={showPassword
                        ? 'eye-off-outline'
                        : 'eye-outline'}
                    size={24}
                    color={colors.textSecondary}
                />
            </Pressable>
        </View>
    );
}