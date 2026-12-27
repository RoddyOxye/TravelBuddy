import React from 'react';
import {View, Text, Image, Pressable} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { styles } from '../styles/welcomeStyles';
import { useNavigation } from '@react-navigation/native';
import type { RootNav } from '../navigation/types';

export default function WelcomeScreen() {
    const navigation = useNavigation<RootNav>();

    const handleStart = async () => {
        try {
            await AsyncStorage.setItem('hasSeenWelcome', 'true');
            navigation.reset({ index: 0, routes: [{ name: 'Shell'}] });
        } catch (error) {
            console.error('Error saving welcome status:', error);
        }
    };
    return (
        <View style = {styles.container}>
            <Text style = {styles.logo}>
                TravelBuddy
            </Text>
            <Image
                source={require('../images/mascot-camera.png')}
                style = {styles.mascot}
                resizeMode = "contain"
            />
            <Text style = {styles.title}>
                O mundo é melhor com companhia!
            </Text>
            <Text style = {styles.description}>
                Planeia a viagem. Vive a aventura.
                Coleciona memórias, não separadores.
            </Text>
            <Pressable
                style = {styles.button}
                onPress = {handleStart}
            >
                <Text style = {styles.buttonText}>
                    Começar a explorar →
                </Text>
            </Pressable>

            <Text style = {styles.footer}>
                O teu próximo “vamos?” começa aqui.
            </Text>
        </View>
    );
}