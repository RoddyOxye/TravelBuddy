import * as ImagePicker from 'expo-image-picker';

// O endereço da foto tirada, ou o motivo de não haver foto
export type PhotoResult = { uri: string } | { error: 'denied' | 'cancelled' };

// Pede autorização e abre a câmara do telemóvel
export async function takePhoto(): Promise<PhotoResult> {
  const { granted } = await ImagePicker.requestCameraPermissionsAsync();
  if (!granted) return { error: 'denied' };

  const result = await ImagePicker.launchCameraAsync({ quality: 0.6 });
  const uri = result.canceled ? undefined : result.assets[0]?.uri;

  return uri ? { uri } : { error: 'cancelled' };
}