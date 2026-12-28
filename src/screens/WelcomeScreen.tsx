import { View, Text, Image, Pressable } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { styles } from '../styles/welcomeStyles';
import { WELCOME_STORAGE_KEY } from '../utils/storageKeys';

type Props = {
    onContinue: () => void;
};

export default function WelcomeScreen({ onContinue }: Props) {

    const handleStart = async () => {
        try {
            await AsyncStorage.setItem(WELCOME_STORAGE_KEY, 'true');
        } catch (error) {
            console.error('Erro ao guardar boas-vindas:', error);
        }

        onContinue();
    };

    return (
        <View style={styles.container}>
            <Text style={styles.logo}>
                TravelBuddy
            </Text>

            <Image
                source={require('../images/mascot-camera.png')}
                style={styles.mascot}
                resizeMode="contain"
            />

            <Text style={styles.title}>
                O mundo é melhor com companhia!
            </Text>

            <Text style={styles.description}>
                Planeia a viagem. Vive a aventura.
                Coleciona memórias, não separadores.
            </Text>

            <Pressable
                style={styles.button}
                onPress={handleStart}
            >
                <Text style={styles.buttonText}>
                    Começar a explorar →
                </Text>
            </Pressable>

            <Text style={styles.footer}>
                O teu próximo “vamos?” começa aqui.
            </Text>
        </View>
    );
}