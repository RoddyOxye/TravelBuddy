import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { RootStackParamList } from './types';
import Shell from './Shell';
import SettingsScreen from '../screens/SettingsScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
    return (
        <Stack.Navigator>
            <Stack.Screen name="Shell" component={Shell} options={{ headerShown: false}} />
            <Stack.Screen name = "Settings" component={SettingsScreen} options={{ headerShown: false}} />
        </Stack.Navigator>
    );
}