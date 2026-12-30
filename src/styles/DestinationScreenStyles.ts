import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    // Foto e botoões por cima dela
    hero: { width: '100%', height: 340 },
    backButton: {
        position: 'absolute',
        top: 16,
        left: 16,
        width: 48,
        height: 48,
        borderRadius: 24,
        alignItems: 'center',
        justifyContent: 'center',
    },
    favoriteButton: {
        position: 'absolute',
        top: 16,
        right: 16,
        width: 48,
        height: 48,
        borderRadius: 24,
        alignItems: 'center',
        justifyContent: 'center',
    },
    countryBadge: {
        position: 'absolute',
        bottom: 16,
        left: 16,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        borderRadius: 20,
        paddingHorizontal: 14,
        paddingVertical: 8,
    },
    countryText: { fontSize: 13, fontWeight: '700', textTransform: 'uppercase' },

    // Conteúdo por baixo da foto
    body: { padding: 20 },
    headerRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
    headerText: { flex: 1, gap: 4 },
    name: { fontSize: 36, fontWeight: '800' },

    // Mini-cartão do tempo
    weatherBox: { borderRadius: 18, paddingHorizontal: 14, paddingVertical: 10, alignItems: 'center' },
    weatherRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    weatherTemp: { fontSize: 22, fontWeight: '800' },

    // Separador "Descobrir" e texto
    tab: { alignSelf: 'flex-start', borderBottomWidth: 3, paddingBottom: 8, marginTop: 24 },
    tabText: { fontSize: 16, fontWeight: '700' },
    description: { fontSize: 16, lineHeight: 24, marginTop: 16 },

    // Estados (a carregar, erro)
    centered: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12, padding: 20 },
});