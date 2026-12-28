import { useState } from 'react';
import {
    View, Text, TextInput, Pressable,
    Image, ScrollView, Alert, KeyboardAvoidingView
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { useGlobalStyles } from '../hooks/useGlobalStyles';
import { styles } from '../styles/AuthScreenStyles';
import AuthTabs from '../components/AuthTabs';
import { useAuth } from '../context/AuthContext';
import { isValidEmail } from '../utils/validation';
import PasswordInput from '../components/PasswordInput';
import { getAuthErrorMessage } from '../utils/authErrors';

export default function LoginScreen() {
    const { login, resetPassword } = useAuth();
    const { colors } = useTheme();
    const { t } = useLanguage();
    const globalStyles = useGlobalStyles();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async () => {
        if (!isValidEmail(email.trim())) {
            Alert.alert(t.auth.invalidEmail);
            return;
        }

        if (!password) {
            Alert.alert(t.auth.requiredPassword);
            return;
        }

        setLoading(true);

        try {
            await login(email.trim(), password);
        } catch(error) {
            Alert.alert(getAuthErrorMessage(error, t, t.login.error));
        } finally {
            setLoading(false);
        }
    };

    const handleResetPassword = async () => {
        if (!isValidEmail(email.trim())) {
            Alert.alert(t.auth.invalidEmail);
            return;
        }

        setLoading(true);

        try {
            await resetPassword(email.trim());
            Alert.alert(t.login.resetSuccess);
        } catch(error) {
            Alert.alert(getAuthErrorMessage(error, t, t.login.resetError));
        } finally {
            setLoading(false);
        }
    };

    return (
        <KeyboardAvoidingView style={globalStyles.screen} behavior="padding">
            <ScrollView style={globalStyles.screen} contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
                <Text style={[styles.logo, { color: colors.primary }]}>
                    TravelBuddy
                </Text>

                <Image
                    source={require('../images/mascot-camera.png')}
                    style={styles.mascot}
                    resizeMode="contain"
                />

                <Text style={[styles.title, { color: colors.text }]}>
                    {t.login.title}
                </Text>

                <Text style={globalStyles.secondaryText}>
                    {t.login.subtitle}
                </Text>

                <AuthTabs active="login"  disabled={loading} />

                <Text style={[styles.label, { color: colors.text }]}>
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

                <Text style={[styles.label, { color: colors.text }]}>
                    {t.auth.password}
                </Text>

                <PasswordInput
                    value={password}
                    onChangeText={setPassword}
                />

                <Pressable
                    style={styles.forgotPassword}
                    onPress={handleResetPassword}
                    disabled={loading}
                >
                    <Text style={{ color: colors.primary }}>
                        {t.login.forgotPassword}
                    </Text>
                </Pressable>

                <Pressable
                    style={[globalStyles.primaryButton, styles.button]}
                    onPress={handleLogin}
                    disabled={loading}
                >   
                    <Text style={globalStyles.primaryButtonText}>
                        {loading ? t.auth.loading : t.login.button}
                    </Text>
                </Pressable>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}