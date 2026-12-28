import { useState } from 'react';
import {
    View, Text, TextInput, Pressable,
    Image, ScrollView, Alert, KeyboardAvoidingView
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import {
    createUserWithEmailAndPassword,
    updateProfile
} from 'firebase/auth';

import { auth } from '../config/firebase';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { useGlobalStyles } from '../hooks/useGlobalStyles';
import { styles } from '../styles/AuthScreenStyles';
import AuthTabs from '../components/AuthTabs';
import type { RootNav } from '../navigation/types';

export default function RegisterScreen() {
    const { colors } = useTheme();
    const { t } = useLanguage();
    const globalStyles = useGlobalStyles();
    const navigation = useNavigation<RootNav>();

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const handleRegister = async () => {
        if (!name.trim()) {
            Alert.alert(t.register.requiredName);
            return;
        }

        if (!validEmail.test(email.trim())) {
            Alert.alert(t.login.invalidEmail);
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
            const result = await createUserWithEmailAndPassword(
                auth, email.trim(), password
            );

            await updateProfile(result.user, {
                displayName: name.trim()
            }).catch(() => {
                Alert.alert(t.register.profileError);
            });

            navigation.reset({
                index: 0,
                routes: [{ name: 'Shell' }]
            });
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

                <Text style={[
                    styles.label, { color: colors.text }
                ]}>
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
                            ? t.login.loading
                            : t.register.button}
                    </Text>
                </Pressable>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}