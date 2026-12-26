import { View, Text, Switch } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { styles } from '../styles/SettingsScreenStyles';

type SettingToggleProps = {
    icon: string;
    title: string;
    value: boolean;
    onChange: (value: boolean) => void;
};

export default function SettingToggle({ icon, title, value, onChange }: SettingToggleProps) {
    const { colors } = useTheme();

    return(
        <View style = {styles.settingRow}>
            <Text style={[styles.settingIcon, { color: colors.primary }]}>{icon}</Text>

            <Text style={[styles.settingText, { color: colors.text }]}>
                {title}
            </Text>

            <Switch
                value={value}
                onValueChange={onChange}
                trackColor={{ false: colors.border, true: colors.primary }}
                thumbColor={value ? colors.background : colors.textSecondary}
            />
        </View>
    );
}