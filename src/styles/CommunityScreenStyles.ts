import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  content: { gap: 14, paddingBottom: 40 },

  // Título do ecrã
  header: { gap: 4, marginBottom: 8 },
  eyebrow: { fontSize: 13, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1 },
  title: { fontSize: 32, fontWeight: '800' },

  // Cartão de uma publicação
  card: { borderRadius: 22, padding: 16, gap: 12 },
  authorRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: { width: 44, height: 44 },
  authorText: { flex: 1, gap: 2 },
  authorName: { fontSize: 16, fontWeight: '700' },
  deleteButton: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  contentRow: { flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: 16, padding: 12 },
  contentIcon: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  contentText: { flex: 1, fontSize: 15, lineHeight: 21 },
  highlight: { fontWeight: '700' },

  // Estados (a carregar, erro, vazio)
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12, padding: 24 },
  message: { textAlign: 'center' },
});