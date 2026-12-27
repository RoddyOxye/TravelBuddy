import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { RootNav } from '../navigation/types';
import { useTheme } from '../context/ThemeContext';

export default function ProfileScreen() {
    const { colors } = useTheme();
    const navigation = useNavigation<RootNav>();

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <Pressable
                style={[styles.settingsButton, { backgroundColor: colors.surface }]}
                onPress={() => navigation.navigate('Settings')}
                accessibilityLabel="Abrir definições"
            >
                <Ionicons name="settings-outline" size={24} color={colors.primary} />
            </Pressable>
            <Text style={[styles.title, { color: colors.text }]}>Perfil</Text>
            <Text style={{ color: colors.textSecondary }}>Em construção</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
    title: { fontSize: 24, fontWeight: 'bold', marginBottom: 8 },
    settingsButton: { position:'absolute', top: 16, right: 20, padding: 12, borderRadius: 16},
})