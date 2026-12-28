import { useState } from 'react';
import {
    View, Text, TextInput, Pressable,
    Image, ScrollView, Alert, KeyboardAvoidingView
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import {
    signInWithEmailAndPassword,
    sendPasswordResetEmail
} from 'firebase/auth';

import { auth } from '../config/firebase';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { useGlobalStyles } from '../hooks/useGlobalStyles';
import { styles } from '../styles/AuthScreenStyles';
import type { RootNav } from '../navigation/types';
import AuthTabs from '../components/AuthTabs';


export default function LoginScreen() {
    const { colors } = useTheme();
    const { t } = useLanguage();
    const globalStyles = useGlobalStyles();
    const navigation = useNavigation<RootNav>();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const handleLogin = async () => {
        if (!validEmail.test(email.trim())) {
            Alert.alert(t.login.invalidEmail);
            return;
        }

        if (!password) {
            Alert.alert(t.login.requiredPassword);
            return;
        }

        setLoading(true);

        try {
            await signInWithEmailAndPassword(
                auth, email.trim(), password
            );

            navigation.reset({
                index: 0,
                routes: [{ name: 'Shell' }]
            });
        } catch {
            Alert.alert(t.login.error);
        } finally {
            setLoading(false);
        }
    };

    const handleResetPassword = async () => {
        if (!validEmail.test(email.trim())) {
            Alert.alert(t.login.invalidEmail);
            return;
        }

        setLoading(true);

        try {
            await sendPasswordResetEmail(auth, email.trim());
            Alert.alert(t.login.resetSuccess);
        } catch {
            Alert.alert(t.login.resetError);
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

                <AuthTabs active="login" />

                <Text style={[styles.label, { color: colors.text }]}>
                    {t.login.email}
                </Text>

                <TextInput
                    style={globalStyles.input}
                    placeholder="email@exemplo.com"
                    placeholderTextColor={colors.textSecondary}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                    value={email}
                    onChangeText={setEmail}
                />

                <Text style={[styles.label, { color: colors.text }]}>
                    {t.login.password}
                </Text>

                <View style={styles.passwordRow}>
                    <TextInput
                        style={[
                            globalStyles.input,
                            styles.passwordInput
                        ]}
                        placeholder={t.login.passwordPlaceholder}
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
                        {loading ? t.login.loading : t.login.button}
                    </Text>
                </Pressable>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}