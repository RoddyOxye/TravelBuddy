import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },

  logo: {
    fontSize: 24,
    fontWeight: 'bold',
  },

  mascot: {
    width: 220,
    height: 220,
    alignSelf: 'center',
    marginVertical: 40,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
  },

  description: {
    fontSize: 14,
    marginTop: 10,
  },

  button: {
    padding: 16,
    borderRadius: 12,
    marginTop: 30,
    alignItems: 'center',
  },

  buttonText: {
    fontWeight: 'bold',
  },

  footer: {
    textAlign: 'center',
    marginTop: 15,
    fontSize: 12,
  },
});