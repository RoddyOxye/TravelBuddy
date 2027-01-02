import type { NavigatorScreenParams } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { ChallengeId } from '../types/challenge';

export type TabParamList = {
    Explore: undefined;
    Itinerary: undefined;
    Map: undefined;
    Community: undefined;
    Profile: undefined;
};

export type RootStackParamList = {
    Welcome: undefined;
    Login: undefined;
    Register: undefined;
    Shell: NavigatorScreenParams<TabParamList>;
    Settings: undefined;
    EditProfile: undefined;
    Destination: { id: string };
    CreateTrip: undefined;
    ActivityForm: { tripId: string; date: string; activityId?: string };
    Challenges: undefined;
    ChallengeDetail: { id: ChallengeId };
    CheckIn: { challengeId: ChallengeId; placeId: string };
    Medal: { challengeId: ChallengeId };
    Achievements: undefined;
};

export type RootNav = NativeStackNavigationProp<RootStackParamList>;