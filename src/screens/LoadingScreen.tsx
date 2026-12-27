import { View } from 'react-native';
import { Image } from 'expo-image';
import { useGlobalStyles } from '../hooks/useGlobalStyles';

// Splash Screen
export default function LoadingScreen() {
  const globalStyles = useGlobalStyles();
  return (
    <View
      style={[
        globalStyles.screen,
        { alignItems: 'center', justifyContent: 'center' },
      ]}
    >
      <Image
        source={require('../assets/loading.gif')}
        style={{ width: 220, height: 220 }}
        contentFit="contain"
        autoplay
        accessibilityLabel="A carregar o TravelBuddy"
      />
    </View>
  );
}