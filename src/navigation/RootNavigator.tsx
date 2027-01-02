import { useEffect, useState } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAuth } from '../context/AuthContext';
import type { RootStackParamList } from './types';
import Shell from './Shell';
import SettingsScreen from '../screens/SettingsScreen';
import WelcomeScreen from '../screens/WelcomeScreen';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import LoadingScreen from '../screens/LoadingScreen';
import { WELCOME_STORAGE_KEY } from '../utils/storageKeys';
import EditProfileScreen from '../screens/EditProfileScreen';
import DestinationScreen from '../screens/DestinationScreen';
import CreateTripScreen from '../screens/CreateTripScreen';
import ActivityFormScreen from '../screens/ActivityFormScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {

    const { user, loading } = useAuth();
    const [hasSeenWelcome, setHasSeenWelcome] = useState<boolean | null>(null);

    useEffect(() => {
        AsyncStorage.getItem(WELCOME_STORAGE_KEY)
            .then(value => {
                setHasSeenWelcome(value === 'true');
            })
            .catch(error => {
                console.error(error);
                setHasSeenWelcome(false);
            });
    }, []);

    if (loading || hasSeenWelcome === null) {
        return <LoadingScreen />;
    }

    if (!hasSeenWelcome) {
        return (
            <WelcomeScreen
                onContinue={() => setHasSeenWelcome(true)}
            />
        );
    }

    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            {user ? (
                <>
                    <Stack.Screen name="Shell" component={Shell} />
                    <Stack.Screen name="Settings" component={SettingsScreen} />
                    <Stack.Screen name="EditProfile" component={EditProfileScreen} />
                    <Stack.Screen name="Destination" component={DestinationScreen} />
                    <Stack.Screen name="CreateTrip" component={CreateTripScreen} />
                    <Stack.Screen name="ActivityForm" component={ActivityFormScreen} />

                    {__DEV__ && (
                        <Stack.Screen name="Welcome">
                            {({ navigation }) => (
                                <WelcomeScreen
                                    onContinue={() => navigation.goBack()}
                                />
                            )}
                        </Stack.Screen>
                    )}
                </>
            ) : (
                <>
                    <Stack.Screen name="Login" component={LoginScreen} />
                    <Stack.Screen name="Register" component={RegisterScreen} />
                </>
            )}
        </Stack.Navigator>
    );
}