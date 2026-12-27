import type { NavigatorScreenParams } from '@react-navigation/native';

export type TabParamList = {
    Explore: undefined;
    Itinerary: undefined;
    Map: undefined;
    Community: undefined;
    Profile: undefined;
};

export type RootStackParamList = {
    Welcome: undefined;
    Shell: NavigatorScreenParams<TabParamList>;
    Settings: undefined;
}