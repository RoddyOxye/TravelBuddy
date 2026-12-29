import { Pressable, Text } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { styles } from '../styles/ExploreScreenStyles';

// Componente usado para cada filtro na página inicial (filtro em botão em forma de pílula)

type Props = {
    label: string;
    selected: boolean;
    onPress: () => void;
};

export default function CategoryChip({ label, selected, onPress } : Props) {
    const { colors } = useTheme();

    return (
        <Pressable
            style={[
                styles.chip,
                { backgroundColor: selected ? colors.primary : colors.surfaceSecondary },
            ]}
            onPress={onPress}
            accessibilityRole="button"
            accessibilityState={{ selected }}
        >
            <Text
                style={[
                    styles.chipText,
                    { color: selected ? colors.primaryForeground : colors.textSecondary },
                ]}
            >
                {label}
            </Text>
        </Pressable>
    );
}