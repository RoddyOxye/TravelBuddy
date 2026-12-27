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
                tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border },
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