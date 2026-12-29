import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
        flex: 1,
    },
    settingsButton: {
        padding: 12,
        borderRadius: 16,
    },
    profile: {
        alignItems: 'center',
        paddingVertical: 28,
        gap: 8,
    },
    avatar: {
        width: 110,
        height: 110,
        marginBottom: 8,
    },
    photo: {
        borderRadius: 55,
    },
    name: {
        fontSize: 26,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    stats: {
        flexDirection: 'row',
    },
    stat: {
        flex: 1,
        alignItems: 'center',
        gap: 6,
    },
    statValue: {
        fontSize: 26,
        fontWeight: 'bold',
    },
    statLabel: {
        fontSize: 12,
        textAlign: 'center',
    },
    emptyCard: {
        alignItems: 'center',
        paddingVertical: 24,
        gap: 12,
    },
});