import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    container: { flex: 1 },
  map: StyleSheet.absoluteFill,

  // Chip do GPS (canto de cima)
  gpsChip: {
    position: 'absolute',
    top: 16,
    right: 16,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  gpsText: { fontSize: 13, fontWeight: '700' },

  // Zona de baixo: bússola por cima do cartão
  bottomArea: { position: 'absolute', left: 16, right: 16, bottom: 16, gap: 12 },
  compassRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' },
  compassPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  compassPillText: { fontSize: 15, fontWeight: '700' },
  compassBox: {
    width: 72,
    height: 80,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  compassNorth: { fontSize: 13, fontWeight: '800' },

  // Cartão "A tua próxima descoberta"
  card: { borderRadius: 28, padding: 20, gap: 12 },
  cardEyebrow: { fontSize: 13, fontWeight: '700', textTransform: 'uppercase' },
  cardRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  cardText: { flex: 1, gap: 6 },
  cardTitle: { fontSize: 26, fontWeight: '800' },
  cardMeta: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  cardImage: { width: 96, height: 96, borderRadius: 20 },
  buttonContent: { flexDirection: 'row', alignItems: 'center', gap: 8 },

  // Estados (a carregar, erro)
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12, padding: 20 },
});