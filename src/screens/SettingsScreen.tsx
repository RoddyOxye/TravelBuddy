import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  Switch,
  Alert,
  StatusBar,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { styles } from '../styles/SettingsScreenStyles';
import { useTheme } from '../context/ThemeContext';

type SettingsScreenProps = {
  onOpenWelcome: () => void;
  onBack?: () => void;
  onLogout?: () => void;
};

type Preferences = {
  language: 'pt' | 'en';
  notifications: boolean;
  location: boolean;
};

const defaultPreferences: Preferences = {
  language: 'pt',
  notifications: true,
  location: true,
};

const STORAGE_KEY = 'travelbuddy_preferences';

export default function SettingsScreen({
  onOpenWelcome,
  onBack,
  onLogout,
}: SettingsScreenProps) {
  const [preferences, setPreferences] =
    useState<Preferences>(defaultPreferences);

  const [loaded, setLoaded] = useState(false);
  const { colors, mode, setMode } = useTheme();
  const isDark = mode === 'dark';

  // Carregar as preferências guardadas
  useEffect(() => {
    const loadPreferences = async () => {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);

        if (saved) {
          const parsed = JSON.parse(saved);

          setPreferences({
            language: parsed.language === 'en' ? 'en' : 'pt',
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

  // Guardar as preferências quando forem alteradas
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

  // Atualizar uma preferência
  const updatePreference = <K extends keyof Preferences>(
    key: K,
    value: Preferences[K]
  ) => {
    setPreferences(prev => ({
      ...prev,
      [key]: value,
    }));
  };

  // Escolher idioma
  const changeLanguage = () => {
    Alert.alert('Idioma', 'Seleciona o idioma:', [
      {
        text: 'Português',
        onPress: () => updatePreference('language', 'pt'),
      },
      {
        text: 'English',
        onPress: () => updatePreference('language', 'en'),
      },
      {
        text: 'Cancelar',
        style: 'cancel',
      },
    ]);
  };

  // Terminar sessão
  const handleLogout = () => {
    if (!onLogout) {
      Alert.alert(
        'Em desenvolvimento',
        'A funcionalidade de terminar sessão será integrada com o Supabase.'
      );
      return;
    }

    Alert.alert(
      'Terminar sessão',
      'Tens a certeza de que queres sair?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Sair', onPress: onLogout },
      ]
    );
  };

  // Componente reutilizável para os interruptores
  const SettingToggle = ({
    icon,
    title,
    value,
    onChange,
  }: {
    icon: string;
    title: string;
    value: boolean;
    onChange: (value: boolean) => void;
  }) => (
    <View style={styles.settingRow}>
      <Text style={[styles.settingIcon, { color: colors.primary }]}>{icon}</Text>

      <Text style={[styles.settingText, { color: colors.text }]}>
        {title}
      </Text>

      <Switch
        value={value}
        onValueChange={onChange}
        trackColor={{
          false: colors.border,
          true: colors.primary,
        }}
        thumbColor={value ? colors.background : colors.textSecondary}
      />
    </View>
  );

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
        {/* CABEÇALHO */}
        <View style={styles.header}>
          <Pressable onPress={onBack} disabled={!onBack}>
            <Text
              style={[
                styles.backButton,
                { color: colors.text },
              ]}
            >
              {onBack ? '‹' : ''}
            </Text>
          </Pressable>

          <Text
            style={[
              styles.title,
              { color: colors.text },
            ]}
          >
            Definições
          </Text>
        </View>

        <Text
          style={[
            styles.subtitle,
            { color: colors.textSecondary },
          ]}
        >
          A aventura, à tua medida.
        </Text>

        {/* APARÊNCIA */}
        <Text
          style={[
            styles.sectionTitle,
            { color: colors.primary },
          ]}
        >
          APARÊNCIA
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
              Tema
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
                  Claro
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
                  Escuro
                </Text>
              </Pressable>
            </View>
          </View>
        </View>

        {/* IDIOMA */}
        <Text
          style={[
            styles.sectionTitle,
            { color: colors.primary },
          ]}
        >
          IDIOMA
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
              Idioma
            </Text>

            <Text
              style={[
                styles.valueText,
                { color: colors.textSecondary },
              ]}
            >
              {preferences.language === 'pt'
                ? 'Português (PT)'
                : 'English (EN)'}{' '}
              ›
            </Text>
          </View>
        </Pressable>

        {/* NA VIAGEM */}
        <Text
          style={[
            styles.sectionTitle,
            { color: colors.primary },
          ]}
        >
          NA VIAGEM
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
            title="Notificações de proximidade"
            value={preferences.notifications}
            onChange={value =>
              updatePreference('notifications', value)
            }
          />

          <SettingToggle
            icon="⌖"
            title="Localização durante a viagem"
            value={preferences.location}
            onChange={value =>
              updatePreference('location', value)
            }
          />
        </View>

        {/* CONTA */}
        <Text
          style={[
            styles.sectionTitle,
            { color: colors.primary },
          ]}
        >
          CONTA
        </Text>

        <Pressable
          style={styles.actionRow}
          onPress={() =>
            Alert.alert(
              'Em desenvolvimento',
              'A alteração da palavra-passe será integrada com o Supabase.'
            )
          }
        >
          <Text
            style={[
              styles.settingText,
              { color: colors.text },
            ]}
          >
            ♙ Alterar palavra-passe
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
            ⇥ Terminar sessão
          </Text>
        </Pressable>

        {/* TESTES - VISÍVEL APENAS EM DESENVOLVIMENTO */}
        {__DEV__ && (
          <>
            <Text
              style={[
                styles.sectionTitle,
                { color: colors.primary },
              ]}
            >
              DESENVOLVIMENTO
            </Text>

            <Pressable
              style={[
                styles.testButton,
                { borderColor: colors.primary },
              ]}
              onPress={onOpenWelcome}
            >
              <Text
                style={[
                  styles.testButtonText,
                  { color: colors.primary },
                ]}
              >
                🦊 Testar página de boas-vindas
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
