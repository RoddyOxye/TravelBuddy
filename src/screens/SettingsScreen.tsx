import { useEffect, useState } from 'react';
import { View, Text, ScrollView, Pressable, Alert, StatusBar } from 'react-native';
import { styles } from '../styles/SettingsScreenStyles';
import { useTheme } from '../context/ThemeContext';
import SettingToggle from '../components/SettingToggle';
import { useNavigation } from '@react-navigation/native';
import type { RootNav } from '../navigation/types';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { loadPreferences, savePreferences, DEFAULT_PREFERENCES } from '../services/preferencesService';
import type { Preferences } from '../services/preferencesService';

// Definições: aparência, língua, localização e conta
export default function SettingsScreen(){

  const [preferences, setPreferences] = useState<Preferences>(DEFAULT_PREFERENCES);
  // Só depois de ler as preferências é que se pode gravar (senão gravava os valores por omissão)
  const [loaded, setLoaded] = useState(false);
  const { colors, mode, setMode } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const navigation = useNavigation<RootNav>();
  const isDark = mode === 'dark';
  const { user, logout, resetPassword } = useAuth();

  // Lê as preferências guardadas neste telemóvel
  useEffect(() => {
    loadPreferences()
      .then(setPreferences)
      .finally(() => setLoaded(true));
  }, []);

  // Grava sempre que uma preferência muda
  useEffect(() => {
    if (!loaded) return;

    savePreferences(preferences).catch(error =>
      console.error('Erro ao guardar definições:', error)
    );
  }, [preferences, loaded]);

  // Muda uma preferência (as outras ficam iguais)
  const updatePreference = <K extends keyof Preferences>(
    key: K,
    value: Preferences[K]
  ) => {
    setPreferences(prev => ({
      ...prev,
      [key]: value,
    }));
  };

  // Escolher a língua: os nomes aparecem na própria língua
  const changeLanguage = () => {
    Alert.alert(t.settings.language, t.settings.selectLanguage, [
      {
        text: 'Português',
        onPress: () => setLanguage('pt'),
      },
      {
        text: 'English',
        onPress: () => setLanguage('en'),
      },
      {
        text: t.settings.cancel,
        style: 'cancel',
      },
    ]);
  };

  // Envia um email do Firebase para a pessoa escolher uma palavra-passe nova
  const handleChangePassword = () => {
    const email = user?.email;
    if (!email) return;

    Alert.alert(t.settings.changePassword, `${t.settings.changePasswordConfirm} ${email}`, [
      { text: t.settings.cancel, style: 'cancel' },
      {
        text: t.settings.send,
        onPress: () => {
          resetPassword(email)
            .then(() => Alert.alert(t.settings.changePasswordSent))
            .catch(() => Alert.alert(t.settings.changePasswordError));
        },
      },
    ]);
  };

  const handleLogout = async () => {
    try {
      await logout();
    } catch {
      Alert.alert(t.settings.logoutError);
    }
  };

  // Enquanto as preferências não chegam, mostra só o fundo
  if (!loaded) {
    return (
      <View
        style={[
          styles.container,
          { backgroundColor: colors.background },
        ]}
      />
    );
  }

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.background },
      ]}
    >
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Voltar e título */}
        <View style={styles.header}>
          <Pressable onPress={() => navigation.goBack()}>
            <Text
              style={[
                styles.backButton,
                { color: colors.text },
              ]}
            >
              {'‹'}
            </Text>
          </Pressable>

          <Text
            style={[
              styles.title,
              { color: colors.text },
            ]}
          >
            {t.settings.title}
          </Text>
        </View>

        <Text
          style={[
            styles.subtitle,
            { color: colors.textSecondary },
          ]}
        >
         {t.settings.subtitle}
        </Text>

        {/* Aparência: modo escuro */}
        <Text
          style={[
            styles.sectionTitle,
            { color: colors.primary },
          ]}
        >
          {t.settings.appearance}
        </Text>

        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.surface,
              borderColor: colors.border,
            },
          ]}
        >
          <View style={styles.settingRow}>
            <Text style={[styles.settingIcon, { color: colors.primary }]}>☾</Text>

            <Text
              style={[
                styles.settingText,
                { color: colors.text },
              ]}
            >
              {t.settings.theme}
            </Text>

            <View style={[styles.themeSelector, { backgroundColor: colors.background }]}>
              <Pressable
                style={[
                  styles.themeButton,
                  !isDark && { backgroundColor: colors.primary },
                ]}
                onPress={() => setMode('light')}
              >
                <Text style={[styles.themeButtonText, { color: !isDark ? colors.primaryForeground : colors.textSecondary }]}>
                  {t.settings.light}
                </Text>
              </Pressable>

              <Pressable
                style={[
                  styles.themeButton,
                  isDark && { backgroundColor: colors.primary },
                ]}
                onPress={() => setMode('dark')}
              >
                <Text style={[styles.themeButtonText, { color: isDark ? colors.primaryForeground : colors.textSecondary }]}>
                  {t.settings.dark}
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
        {/* Língua */}
        <Text
          style={[
            styles.sectionTitle,
            { color: colors.primary },
          ]}
        >
          {t.settings.languageSection}
        </Text>

        <Pressable
          style={[
            styles.card,
            {
              backgroundColor: colors.surface,
              borderColor: colors.border,
            },
          ]}
          onPress={changeLanguage}
        >
          <View style={styles.settingRow}>
            <Text style={[styles.settingIcon, { color: colors.primary }]}>◎</Text>

            <Text
              style={[
                styles.settingText,
                { color: colors.text },
              ]}
            >
              {t.settings.language}
            </Text>

            <Text
              style={[
                styles.valueText,
                { color: colors.textSecondary },
              ]}
            >
              {language === 'pt'
                ? 'Português (PT)'
                : 'English (EN)'}{' '}
              ›
            </Text>
          </View>
        </Pressable>
        {/* Na viagem: usar ou não a localização */}
        <Text
          style={[
            styles.sectionTitle,
            { color: colors.primary },
          ]}
        >
          {t.settings.travel}
        </Text>

        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.surface,
              borderColor: colors.border,
            },
          ]}
        >
          <SettingToggle
            icon="⌖"
            title={t.settings.location}
            value={preferences.location}
            onChange={value =>
              updatePreference('location', value)
            }
          />
        </View>

        {/* Conta: palavra-passe e terminar sessão */}
        <Text
          style={[
            styles.sectionTitle,
            { color: colors.primary },
          ]}
        >
          {t.settings.account}
        </Text>

        <Pressable
          style={styles.actionRow}
          onPress={handleChangePassword}
        >
          <Text
            style={[
              styles.settingText,
              { color: colors.text },
            ]}
          >
            ♙ {t.settings.changePassword}
          </Text>

          <Text style={{ color: colors.textSecondary }}>
            ›
          </Text>
        </Pressable>

        <Pressable
          style={styles.actionRow}
          onPress={handleLogout}
        >
          <Text
            style={[
              styles.settingText,
              { color: colors.primary },
            ]}
          >
            ⇥ {t.settings.logout}
          </Text>
        </Pressable>

        {/* Só em desenvolvimento: abrir as boas-vindas para testar */}
        {__DEV__ && (
          <>
            <Text
              style={[
                styles.sectionTitle,
                { color: colors.primary },
              ]}
            >
              {t.settings.development}
            </Text>

            <Pressable
              style={[
                styles.testButton,
                { borderColor: colors.primary },
              ]}
              onPress={() => navigation.navigate('Welcome')}
            >
              <Text
                style={[
                  styles.testButtonText,
                  { color: colors.primary },
                ]}
              >
                🦊 {t.settings.testWelcome}
              </Text>
            </Pressable>
          </>
        )}

        <Text
          style={[
            styles.version,
            { color: colors.textSecondary },
          ]}
        >
          TravelBuddy · 1.0.0
        </Text>
      </ScrollView>
    </View>
  );
}