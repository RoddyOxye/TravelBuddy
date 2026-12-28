import { initializeApp } from 'firebase/app';
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
    apiKey: "AIzaSyDdREDn1zEwSxTKvFL_k5Ronx3W3lycYUY",
    authDomain: "travelbuddy-69372.firebaseapp.com",
    projectId: "travelbuddy-69372",
    storageBucket: "travelbuddy-69372.firebasestorage.app",
    messagingSenderId: "1043472585072",
    appId: "1:1043472585072:web:ebe5840941418b2bb53fb5"
};

const app = initializeApp(firebaseConfig);
export const auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage)
});