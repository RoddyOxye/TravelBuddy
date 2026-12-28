import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, Pressable, Alert, StatusBar } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { styles } from '../styles/SettingsScreenStyles';
import { useTheme } from '../context/ThemeContext';
import SettingToggle from '../components/SettingToggle';
import { useNavigation } from '@react-navigation/native';
import type { RootNav } from '../navigation/types';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';

type Preferences = {
  notifications: boolean;
  location: boolean;
};

const defaultPreferences: Preferences = {
  notifications: true,
  location: true,
};

const STORAGE_KEY = 'travelbuddy_preferences';

export default function SettingsScreen(){

  const [preferences, setPreferences] =
    useState<Preferences>(defaultPreferences);

  const [loaded, setLoaded] = useState(false);
  const { colors, mode, setMode } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const navigation = useNavigation<RootNav>();
  const isDark = mode === 'dark';
  const { logout } = useAuth();

  useEffect(() => {
    const loadPreferences = async () => {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);

        if (saved) {
          const parsed = JSON.parse(saved);

          setPreferences({
            notifications:
              typeof parsed.notifications === 'boolean'
                ? parsed.notifications
                : defaultPreferences.notifications,
            location:
              typeof parsed.location === 'boolean'
                ? parsed.location
                : defaultPreferences.location,
          });
        }
      } catch (error) {
        console.error('Erro ao carregar definições:', error);
      } finally {
        setLoaded(true);
      }
    };

    loadPreferences();
  }, []);

  useEffect(() => {
    if (!loaded) return;

    const savePreferences = async () => {
      try {
        await AsyncStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(preferences)
        );
      } catch (error) {
        console.error('Erro ao guardar definições:', error);
      }
    };

    savePreferences();
  }, [preferences, loaded]);

  const updatePreference = <K extends keyof Preferences>(
    key: K,
    value: Preferences[K]
  ) => {
    setPreferences(prev => ({
      ...prev,
      [key]: value,
    }));
  };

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

  const handleLogout = async () => {
    try {
      await logout();
    } catch {
      Alert.alert(t.settings.logoutError);
    }
  };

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
            icon="♧"
            title={t.settings.notifications}
            value={preferences.notifications}
            onChange={value =>
              updatePreference('notifications', value)
            }
          />

          <SettingToggle
            icon="⌖"
            title={t.settings.location}
            value={preferences.location}
            onChange={value =>
              updatePreference('location', value)
            }
          />
        </View>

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
          onPress={() =>
            Alert.alert(t.settings.inDevelopment, t.settings.changePasswordInfo)
          }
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
          TravelBuddy · 0.2
        </Text>
      </ScrollView>
    </View>
  );
}
