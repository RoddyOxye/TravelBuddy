import { useState } from 'react';
import {
    View, Text, TextInput, Pressable,
    Image, ScrollView, Alert, KeyboardAvoidingView
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { useGlobalStyles } from '../hooks/useGlobalStyles';
import { styles } from '../styles/AuthScreenStyles';
import AuthTabs from '../components/AuthTabs';
import { useAuth } from '../context/AuthContext';
import { isValidEmail } from '../utils/validation';

export default function RegisterScreen() {
    const { colors } = useTheme();
    const { register } = useAuth();
    const { t } = useLanguage();
    const globalStyles = useGlobalStyles();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleRegister = async () => {
        if (!name.trim()) {
            Alert.alert(t.register.requiredName);
            return;
        }

        if (!isValidEmail(email.trim())) {
            Alert.alert(t.auth.invalidEmail);
            return;
        }

        if (password.length < 8) {
            Alert.alert(t.register.passwordLength);
            return;
        }

        if (password !== confirmPassword) {
            Alert.alert(t.register.passwordMismatch);
            return;
        }

        setLoading(true);

        try {
            const profileSaved = await register(
                name, email, password
            );

            if (!profileSaved) {
                Alert.alert(t.register.profileError);
            }
        } catch {
            Alert.alert(t.register.error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <KeyboardAvoidingView
            style={globalStyles.screen}
            behavior="padding"
        >
            <ScrollView
                style={globalStyles.screen}
                contentContainerStyle={styles.container}
                keyboardShouldPersistTaps="handled"
            >
                <Text style={[
                    styles.logo, { color: colors.primary }
                ]}>
                    TravelBuddy
                </Text>

                <Image
                    source={require('../images/mascot-wave.png')}
                    style={styles.mascot}
                    resizeMode="contain"
                />

                <Text style={[
                    styles.title, { color: colors.text }
                ]}>
                    {t.register.title}
                </Text>

                <Text style={globalStyles.secondaryText}>
                    {t.register.subtitle}
                </Text>

                <AuthTabs active="register" />

                <Text style={[
                    styles.label, { color: colors.text }
                ]}>
                    {t.register.name}
                </Text>

                <TextInput
                    style={globalStyles.input}
                    placeholder={t.register.namePlaceholder}
                    placeholderTextColor={colors.textSecondary}
                    value={name}
                    onChangeText={setName}
                />

                <Text style={[
                    styles.label, { color: colors.text }
                ]}>
                    {t.auth.email}
                </Text>

                <TextInput
                    style={globalStyles.input}
                    placeholder={t.auth.emailPlaceholder}
                    placeholderTextColor={colors.textSecondary}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                    value={email}
                    onChangeText={setEmail}
                />

                <Text style={[
                    styles.label, { color: colors.text }
                ]}>
                    {t.auth.password}
                </Text>

                <View style={styles.passwordRow}>
                    <TextInput
                        style={[
                            globalStyles.input,
                            styles.passwordInput
                        ]}
                        placeholder={t.auth.passwordPlaceholder}
                        placeholderTextColor={colors.textSecondary}
                        secureTextEntry={!showPassword}
                        value={password}
                        onChangeText={setPassword}
                    />

                    <Pressable
                        onPress={() => setShowPassword(!showPassword)}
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

                <Text style={[
                    styles.label, { color: colors.text }
                ]}>
                    {t.register.confirmPassword}
                </Text>

                <TextInput
                    style={globalStyles.input}
                    placeholder={t.register.confirmPassword}
                    placeholderTextColor={colors.textSecondary}
                    secureTextEntry={!showPassword}
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                />

                <Pressable
                    style={[
                        globalStyles.primaryButton,
                        styles.button
                    ]}
                    onPress={handleRegister}
                    disabled={loading}
                >
                    <Text style={globalStyles.primaryButtonText}>
                        {loading
                            ? t.auth.loading
                            : t.register.button}
                    </Text>
                </Pressable>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}