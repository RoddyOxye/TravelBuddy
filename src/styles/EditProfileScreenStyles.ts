import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    container: {
        padding: 20,
        gap: 16,
    },
    back: {
        fontSize: 16,
        fontWeight: '600',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
    },
    preview: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 20,
        padding: 16,
        gap: 16,
    },
    previewImage: {
        width: 85,
        height: 85,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        rowGap: 10,
    },
    avatarCard: {
        width: '31%',
        borderWidth: 1,
        borderRadius: 16,
        padding: 8,
        alignItems: 'center',
        gap: 6,
    },
    avatarImage: {
        width: 75,
        height: 75,
        maxWidth: '100%',
    },
    avatarName: {
        fontSize: 12,
        fontWeight: '600',
        textAlign: 'center',
    },
});