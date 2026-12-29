import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    // Cabeçalho
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    headerText: { flex: 1, marginRight: 12 },
    eyebrowRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 8 },
    eyebrow: { fontSize: 13, fontWeight: '700', letterSpacing: 0.5, textTransform: 'uppercase' },
    title: { fontSize: 34, fontWeight: '800', lineHeight: 40 },
    mascot: { width: 72, height: 72 },

    // Pesquisa
    searchBox: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        borderRadius: 20,
        paddingHorizontal: 16,
        minHeight: 52,
    },
    searchInput: { flex: 1, fontSize: 16, paddingVertical: 12 },

    // Filtros de categoria
    chipsRow: { gap: 10, paddingVertical: 4 },
    chip: { borderRadius: 20, paddingHorizontal: 18, paddingVertical: 10 },
    chipText: { fontSize: 15, fontWeight: '600' },

    // Cartão de destino
    card: { borderRadius: 24, overflow: 'hidden', marginBottom: 16 },
    cardImage: { width: '100%', height: 220 },
    cardBody: { padding: 16, gap: 4 },
    cardTagline: { fontSize: 12, fontWeight: '700', letterSpacing: 0.5, textTransform: 'uppercase' },
    cardTitle: { fontSize: 24, fontWeight: '800' },
    cardDescription: { fontSize: 14, lineHeight: 20 },

    // Estados (a carregar, erro, vazio)
    stateBox: { alignItems: 'center', paddingVertical: 32, gap: 12 },

    // Cartão do tempo
    weatherCard: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
        borderRadius: 24,
        padding: 18,
        marginTop: 16,
    },
    weatherInfo: { flex: 1, gap: 2 },
    weatherCity: { fontSize: 18, fontWeight: '700' },
    weatherRight: { alignItems: 'flex-end' },
    weatherTemp: { fontSize: 36, fontWeight: '800' },
});