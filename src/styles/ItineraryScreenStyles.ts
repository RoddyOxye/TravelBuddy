import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  content: { gap: 20, paddingBottom: 40 },

  // Cabeçalho (texto + botão "+")
  header: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  headerText: { flex: 1, gap: 4 },
  eyebrow: { fontSize: 13, fontWeight: '700', textTransform: 'uppercase' },
  title: { fontSize: 34, fontWeight: '800' },
  addButton: { width: 60, height: 60, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },

  // Separadores dos dias
  dayChips: { gap: 10 },
  dayChip: { minWidth: 96, paddingHorizontal: 16, paddingVertical: 14, borderRadius: 16, alignItems: 'center' },
  dayChipText: { fontSize: 15, fontWeight: '700' },

  // Orçamento
  budgetCard: { borderRadius: 24, padding: 20, gap: 8 },
  budgetTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  budgetAmount: { flexDirection: 'row', alignItems: 'baseline', gap: 8 },
  budgetValue: { fontSize: 36, fontWeight: '800' },
  progressTrack: { height: 8, borderRadius: 4, overflow: 'hidden', marginTop: 8 },
  progressFill: { height: 8, borderRadius: 4 },

  // Título de secção com contador à direita
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sectionTitle: { fontSize: 24, fontWeight: '800' },

  // Linha do tempo das atividades
  activityRow: { flexDirection: 'row', gap: 12, marginBottom: 12 },
  timeColumn: { width: 56, alignItems: 'flex-start', paddingTop: 16 },
  timeText: { fontSize: 16, fontWeight: '700' },
  timelineDot: { width: 12, height: 12, borderRadius: 6, marginTop: 20 },
  activityCard: { flex: 1, borderRadius: 20, padding: 16, gap: 8 },
  activityTop: { flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
  activityTitle: { flex: 1, fontSize: 17, fontWeight: '700' },
  activityMeta: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  activityActions: { flexDirection: 'row', gap: 4 },
  iconButton: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  addActivityButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },

  // Checklist "Antes de sair"
  checklistCard: { borderRadius: 20, padding: 16, gap: 14 },
  checkRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkText: { flex: 1, fontSize: 16 },
  addItemRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  addItemInput: { flex: 1 },

  // Estados (a carregar, sem viagens)
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12, padding: 24 },
  emptyTitle: { fontSize: 22, fontWeight: '800', textAlign: 'center' },
});