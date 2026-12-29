import { useState } from 'react';
import {
    View, Text, TextInput, Pressable, Image,
    ScrollView, Alert, KeyboardAvoidingView
} from 'react-native';

import { useNavigation } from '@react-navigation/native';
import type { RootNav } from '../navigation/types';

import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { useGlobalStyles } from '../hooks/useGlobalStyles';
import { useProfile } from '../hooks/useProfile';

import { AVATARS } from '../constants/avatars';
import type { AvatarId } from '../constants/avatars';
import { styles } from '../styles/EditProfileScreenStyles';

export default function EditProfileScreen() {
    const { user, avatarId, loading, error, saveProfile } =
        useProfile();

    const { colors } = useTheme();
    const { t } = useLanguage();
    const globalStyles = useGlobalStyles();
    const navigation = useNavigation<RootNav>();

    const [name, setName] =
        useState(user?.displayName ?? '');

    const [selectedAvatar, setSelectedAvatar] =
        useState<AvatarId | null>(null);

    const [saving, setSaving] = useState(false);

    const selected = selectedAvatar ?? avatarId;
    const avatarOptions = Object.keys(AVATARS) as AvatarId[];

    const handleSave = async () => {
        if (!name.trim()) {
            Alert.alert(t.register.requiredName);
            return;
        }

        setSaving(true);

        try {
            await saveProfile(name, selected);
            navigation.goBack();
        } catch {
            Alert.alert(t.profile.saveError);
        } finally {
            setSaving(false);
        }
    };

    return (
        <KeyboardAvoidingView
            style={globalStyles.screen}
            behavior="padding"
        >
            <ScrollView
                contentContainerStyle={styles.container}
                keyboardShouldPersistTaps="handled"
            >
                <Pressable
                    onPress={() => navigation.goBack()}
                    disabled={saving}
                >
                    <Text style={[
                        styles.back,
                        { color: colors.primary }
                    ]}>
                        ‹ {t.tabs.profile}
                    </Text>
                </Pressable>

                <Text style={[
                    styles.title,
                    { color: colors.text }
                ]}>
                    {t.profile.editProfile}
                </Text>

                {/* Nome */}
                <Text style={globalStyles.bodyText}>
                    {t.profile.name}
                </Text>

                <TextInput
                    style={globalStyles.input}
                    value={name}
                    onChangeText={setName}
                    editable={!saving}
                    placeholder={t.register.namePlaceholder}
                    placeholderTextColor={colors.textSecondary}
                />

                {/* Avatar selecionado */}
                <View style={[
                    styles.preview,
                    { backgroundColor: colors.surfaceSecondary }
                ]}>
                    <Image
                        source={AVATARS[selected]}
                        style={styles.previewImage}
                        resizeMode="contain"
                    />

                    <View>
                        <Text style={{ color: colors.primary }}>
                            {t.profile.selectedAvatar}
                        </Text>

                        <Text style={globalStyles.bodyText}>
                            {t.profile.avatars[selected]}
                        </Text>
                    </View>
                </View>

                <Text style={globalStyles.sectionTitle}>
                    {t.profile.chooseAvatar}
                </Text>

                {/* Opções de avatares */}
                <View style={styles.grid}>
                    {avatarOptions.map(id => (
                        <Pressable
                            key={id}
                            disabled={saving}
                            onPress={() => setSelectedAvatar(id)}
                            style={[
                                styles.avatarCard,
                                {
                                    backgroundColor:
                                        id === selected
                                            ? colors.surfaceSecondary
                                            : colors.surface,
                                    borderColor:
                                        id === selected
                                            ? colors.primary
                                            : colors.border
                                }
                            ]}
                        >
                            <Image
                                source={AVATARS[id]}
                                style={styles.avatarImage}
                                resizeMode="contain"
                            />

                            <Text style={[
                                styles.avatarName,
                                {
                                    color: id === selected
                                        ? colors.primary
                                        : colors.text
                                }
                            ]}>
                                {id === selected ? '✓ ' : ''}
                                {t.profile.avatars[id]}
                            </Text>
                        </Pressable>
                    ))}
                </View>

                {error && (
                    <Text style={globalStyles.secondaryText}>
                        {t.profile.avatarLoadError}
                    </Text>
                )}

                {/* Guardar */}
                <Pressable
                    style={globalStyles.primaryButton}
                    onPress={handleSave}
                    disabled={saving || loading || error}
                >
                    <Text style={globalStyles.primaryButtonText}>
                        {saving
                            ? t.auth.loading
                            : t.profile.save}
                    </Text>
                </Pressable>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}