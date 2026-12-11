import React from 'react';
import {View, Text, Image, Pressable, StyleSheet} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { styles } from '../styles/welcomeStyles';

type WelcomeSreenProps = {
    onFinish: () => void;
}

export default function WelcomeSreen({ onFinish,} : WelcomeSreenProps) {
    const handleStart = async () => {
        try {
            await AsyncStorage.setItem('hasSeenWelcome', 'true');
            onFinish();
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
                source={require('../assets/welcome-image.png')}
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
                O teu Próximo "vamos?" começa aqui.
            </Text>
        </View>
    );
}