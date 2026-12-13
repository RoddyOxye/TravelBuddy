
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  content: {
    paddingHorizontal: 24,
    paddingTop: 55,
    paddingBottom: 60,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },

  backButton: {
    fontSize: 32,
    width: 20,
  },

  title: {
    fontSize: 25,
    fontWeight: 'bold',
  },

  subtitle: {
    fontSize: 13,
    marginTop: 16,
    marginBottom: 18,
  },

  sectionTitle: {
    fontSize: 11,
    fontWeight: 'bold',
    marginTop: 24,
    marginBottom: 12,
  },

  card: {
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },

  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 54,
    gap: 10,
  },

  settingIcon: {
    fontSize: 20,
    width: 25,
    textAlign: 'center',
  },

  settingText: {
    flex: 1,
    fontSize: 13,
  },

  valueText: {
    fontSize: 12,
  },

  themeSelector: {
    flexDirection: 'row',
    backgroundColor: '#EDE1D4',
    borderRadius: 10,
    padding: 3,
  },

  themeButton: {
    paddingVertical: 9,
    paddingHorizontal: 12,
    borderRadius: 8,
  },

  themeSelected: {
    backgroundColor: '#F6A66D',
  },

  themeButtonText: {
    fontSize: 12,
    color: '#382820',
    fontWeight: '600',
  },

  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 54,
    paddingHorizontal: 8,
  },

  testButton: {
    borderWidth: 1,
    borderStyle: 'dashed',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },

  testButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },

  version: {
    textAlign: 'center',
    fontSize: 11,
    marginTop: 32,
  },
});
