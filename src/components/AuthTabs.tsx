import { View, Text, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { styles } from '../styles/AuthScreenStyles';
import type { RootNav } from '../navigation/types';

type Props = {
    active: 'login' | 'register';
    disabled?: boolean;
};

export default function AuthTabs({ active, disabled }: Props) {
    const { colors } = useTheme();
    const { t } = useLanguage();
    const navigation = useNavigation<RootNav>();

    return (
        <View style={[
            styles.tabs,
            { backgroundColor: colors.surfaceSecondary }
        ]}>
            <Pressable
                style={[
                    styles.tab,
                    active === 'login' && {
                        backgroundColor: colors.surface
                    }
                ]}
                onPress={() => navigation.replace('Login')}
                disabled={ disabled || active === 'login'}
            >
                <Text style={{
                    color: active === 'login'
                        ? colors.primary
                        : colors.textSecondary
                }}>
                    {t.login.tab}
                </Text>
            </Pressable>

            <Pressable
                style={[
                    styles.tab,
                    active === 'register' && {
                        backgroundColor: colors.surface
                    }
                ]}
                onPress={() => navigation.replace('Register')}
                disabled={disabled || active === 'register'}
            >
                <Text style={{
                    color: active === 'register'
                        ? colors.primary
                        : colors.textSecondary
                }}>
                    {t.register.tab}
                </Text>
            </Pressable>
        </View>
    );
}