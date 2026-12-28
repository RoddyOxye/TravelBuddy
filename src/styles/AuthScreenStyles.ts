import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        padding: 24,
        justifyContent: 'center',
        gap: 14,
    },
    logo: {
        fontSize: 24,
        fontWeight: 'bold',
    },
    mascot: {
        width: 90,
        height: 90,
        marginVertical: 16,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        marginTop: 10,
    },
    passwordRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    passwordInput: {
        flex: 1,
    },
    forgotPassword: {
        alignSelf: 'flex-end',
        marginBottom: 10,
    },
    button: {
        marginTop: 10,
    },

    tabs: {
        flexDirection: 'row',
        borderRadius: 16,
        padding: 4,
        marginVertical: 10,
    },
    tab: {
        flex: 1,
        padding: 14,
        borderRadius: 12,
        alignItems: 'center',
    },
});