import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import type { TabParamList } from './types';
import { useTheme } from '../context/ThemeContext';
import HomeScreen from '../screens/HomeScreen';
import ItineraryScreen from '../screens/ItineraryScreen';
import MapScreen from '../screens/MapScreen';
import CommunityScreen from '../screens/CommunityScreen';
import ProfileScreen from '../screens/ProfileScreen';
import { useLanguage } from '../context/LanguageContext';

const Tab = createBottomTabNavigator<TabParamList>();

const icons: Record<keyof TabParamList, keyof typeof Ionicons.glyphMap> = {
    Explore: 'compass-outline',
    Itinerary: 'git-branch-outline',
    Map: 'map-outline',
    Community: 'people-outline',
    Profile: 'person-outline',
};

export default function Shell() {
    const { colors } = useTheme();
    const { t } = useLanguage();

    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarActiveTintColor: colors.primary,
                tabBarInactiveTintColor: colors.textSecondary,
                // Barra arredondada e afastada das margens, como no mock-up
                tabBarStyle: {
                    backgroundColor: colors.surface,
                    borderTopWidth: 0,
                    marginHorizontal: 16,
                    marginBottom: 12,
                    borderRadius: 28,
                    elevation: 8, // sombra no Android
                    shadowColor: colors.text, // sombra no iOS
                    shadowOpacity: 0.08,
                    shadowRadius: 12,
                    shadowOffset: { width: 0, height: 4 },
                },
                // A tab ativa fica com um fundo arredondado
                tabBarActiveBackgroundColor: colors.surfaceSecondary,
                tabBarItemStyle: { borderRadius: 22, marginHorizontal: 4, marginVertical: 6 },
                tabBarIcon: ({ color, size }) => (
                    <Ionicons name={icons[route.name]} size={size} color={color} />
                ),
            })}
        >
            <Tab.Screen name="Explore" component={HomeScreen} options={{ title: t.tabs.explore }} />
            <Tab.Screen name="Itinerary" component={ItineraryScreen} options={{ title: t.tabs.itinerary }} />
            <Tab.Screen name="Map" component={MapScreen} options={{ title: t.tabs.map }} />
            <Tab.Screen name="Community" component={CommunityScreen} options={{ title: t.tabs.community }} />
            <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: t.tabs.profile }} />
        </Tab.Navigator>
    );
}