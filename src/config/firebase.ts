import { initializeApp } from 'firebase/app';
import { initializeAuth } from 'firebase/auth';
// @ts-expect-error - Tipos incompletos do Firebase para React Native
import { getReactNativePersistence } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
    apiKey: "AIzaSyDdREDn1zEwSxTKvFL_k5Ronx3W3lycYUY",
    authDomain: "travelbuddy-69372.firebaseapp.com",
    projectId: "travelbuddy-69372",
    storageBucket: "travelbuddy-69372.firebasestorage.app",
    messagingSenderId: "1043472585072",
    appId: "1:1043472585072:web:ebe5840941418b2bb53fb5"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage)
});