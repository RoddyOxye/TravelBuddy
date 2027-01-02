import { StyleSheet } from 'react-native';

// Estilos partilhados pelos formulários (nova viagem, atividade)
export const styles = StyleSheet.create({
    header: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 24 },
    backButton: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
    title: { fontSize: 28, fontWeight: '800' },

    form: { gap: 16 },
    field: { gap: 6 },
    label: { fontSize: 14, fontWeight: '700' },
    row: { flexDirection: 'row', gap: 12 },
    rowItem: { flex: 1 },

    // Campo de data/hora: parece uma caixa de texto, mas abre o seletor
    dateButton: { flexDirection: 'row', alignItems: 'center', gap: 8 },

    error: { fontSize: 14, fontWeight: '600' },
    submit: { marginTop: 8 },
})