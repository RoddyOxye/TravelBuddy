import { useEffect, useState } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../config/firebase';
import type { RootStackParamList } from './types';
import Shell from './Shell';
import SettingsScreen from '../screens/SettingsScreen';
import WelcomeScreen from '../screens/WelcomeScreen';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import LoadingScreen from '../screens/LoadingScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
    const [loggedIn, setLoggedIn] = useState<boolean | null>(null);
    const [hasSeenWelcome, setHasSeenWelcome] = useState<boolean | null>(null);

    useEffect(() => {
        return onAuthStateChanged(auth, user => {
            setLoggedIn(!!user);
        });
    }, []);

    useEffect(() => {
        AsyncStorage.getItem('hasSeenWelcome')
            .then(value => {
                setHasSeenWelcome(value === 'true');
            })
            .catch(error => {
                console.error(error);
                setHasSeenWelcome(false);
            });
    }, []);

    if (loggedIn === null || hasSeenWelcome === null) {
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
            {loggedIn ? (
                <>
                    <Stack.Screen name="Shell" component={Shell} />

                    <Stack.Screen
                        name="Settings"
                        component={SettingsScreen}
                    />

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

                    <Stack.Screen
                        name="Register"
                        component={RegisterScreen}
                    />
                </>
            )}
        </Stack.Navigator>
    );
}