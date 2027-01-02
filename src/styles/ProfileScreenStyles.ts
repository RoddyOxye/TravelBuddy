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
        // Cabeçalho da secção de conquistas ("Ver todas" à direita)
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    link: {
        fontWeight: '700',
        marginBottom: 12,
    },
    // Medalhas ganhas
    medalRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: 16,
    },
    medal: {
        width: 90,
        alignItems: 'center',
        gap: 6,
    },
    medalIcon: {
        width: 60,
        height: 60,
        borderRadius: 30,
        alignItems: 'center',
        justifyContent: 'center',
    },
    // Botão de partilhar uma viagem
    shareButton: {
        width: 44,
        height: 44,
        alignItems: 'center',
        justifyContent: 'center',
    },
});