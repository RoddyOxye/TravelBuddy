import React { useEffect, useState } from 'react';
import {
    View,
    Text,
    ScrollView,
    Pressable,
    Switch,
    Alert,
    StatusBar,
}from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { styles } from '../styles/SettingsScreenStyles';

type SettingsScreenProps = {
    onOpenWelcome: () => void;
    onBack?: () => void;
    onLogout?: () => void;
};

type Preferences = {
    theme: 'light' | 'dark';
    language: 'en' | 'pt';
    notifications: boolean;
    location: boolean;
}

const defaultPreferences: Preferences = {
    theme: 'light',
    language: 'en',
    notifications: true,
    location: true,
}

const STORAGE_KEY = 'userPreferences';

export default function settingsScreen({
    onOpenWelcome,
    onBack,
    onLogout,
}: SettingsScreenProps) {
    const [preferences, setPreferences] = useState <Preferences>(defaultPreferences);
    
    const [loaded, setLoaded] = useState(false);
    const isDark = preferences.theme === 'dark';

    useEffect (() => {
        const loadPreferences = async () => {
            try {
                const saved = await asyncStorage.getItem(STORAGE_KEY);
                
                if (saved) {
                    const parsed = JSON.parse(saved);
                    setPreferences({
                        theme : parsed.theme === 'dark' ? 'dark' : 'light',
                        language: parsed.language === 'pt' ? 'pt' : 'en',
                        notifications: typeof parsed.notifications === 'boolean' ? parsed.notifications : defaultPreferences.notifications,
                        location: typeof parsed.location === 'boolean' ? parsed.location : defaultPreferences.location,
                    });
                }
            } catch (error) {
                console.error ('Erro ao carregar defenições: ', error);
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
                await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
            } catch (error) {
                console.error (' Erro ao guardar defenições:', error);
            }
        };
        savePreferences();
    }, [preferences, loaded]);
}