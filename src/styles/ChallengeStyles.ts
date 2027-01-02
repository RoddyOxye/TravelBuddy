import { StyleSheet } from 'react-native';

// Estilos partilhados pelos ecrãs dos desafios e da caderneta
export const styles = StyleSheet.create({
  content: { gap: 20, paddingBottom: 40 },

  // Barra de topo: botão voltar/fechar + nome do ecrã (+ etiqueta opcional à direita)
  topBar: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  backButton: { width: 48, height: 48, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  topBarTitle: { flex: 1, fontSize: 17, fontWeight: '700' },
  pill: { borderRadius: 16, paddingHorizontal: 12, paddingVertical: 6 },
  pillText: { fontSize: 13, fontWeight: '700' },

  // Títulos
  headerText: { gap: 4 },
  eyebrow: { fontSize: 13, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1 },
  title: { fontSize: 32, fontWeight: '800' },
  sectionTitle: { fontSize: 22, fontWeight: '800' },

  // Cartão laranja de destaque (desafio principal, progresso, resumo)
  highlightCard: { borderRadius: 28, padding: 22, gap: 14 },
  highlightRow: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  highlightTitle: { fontSize: 26, fontWeight: '800' },
  highlightLabel: { fontSize: 12, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1 },
  progressRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  progressBar: { flex: 1 },

  // Ícone dentro de uma caixa ou de um círculo
  iconBox: { width: 56, height: 56, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  iconCircle: { width: 72, height: 72, borderRadius: 36, alignItems: 'center', justifyContent: 'center' },

  // Cartão de lista (desafio, local, próxima medalha)
  listCard: { borderRadius: 22, padding: 16, gap: 12 },
  listRow: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  listText: { flex: 1, gap: 4 },
  listTitle: { fontSize: 17, fontWeight: '700' },
  thumbnail: { width: 56, height: 56, borderRadius: 16 },

  // Check-in: zona da fotografia
  photoBox: { height: 280, borderRadius: 28, alignItems: 'center', justifyContent: 'center', gap: 12 },

  // Medalha desbloqueada
  medalCard: { borderRadius: 28, padding: 24, alignItems: 'center', gap: 14 },
  medalCircle: {
    width: 150,
    height: 150,
    borderRadius: 75,
    borderWidth: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  medalTitle: { fontSize: 28, fontWeight: '800', textAlign: 'center' },
  divider: { height: 1 },
  spaceBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },

  // Grelha das medalhas conquistadas
  medalGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  medalItem: { width: '30%', alignItems: 'center', gap: 8 },
  medalItemText: { fontSize: 13, textAlign: 'center' },

  // Botões com ícone e texto lado a lado
  buttonContent: { flexDirection: 'row', alignItems: 'center', gap: 8 },

  // Estado a carregar
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
});