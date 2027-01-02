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
    
    // Cartão de uma viagem no passaporte de memórias
    tripCard: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
    },
    tripIcon: {
        width: 64,
        height: 64,
        borderRadius: 18,
        alignItems: 'center',
        justifyContent: 'center',
    },
    tripInfo: {
        flex: 1,
        gap: 4,
    },
    tripName: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    badge: {
        alignSelf: 'flex-start',
        borderRadius: 12,
        paddingHorizontal: 10,
        paddingVertical: 4,
        marginTop: 4,
    },
    badgeText: {
        fontSize: 12,
        fontWeight: '600',
    },
});