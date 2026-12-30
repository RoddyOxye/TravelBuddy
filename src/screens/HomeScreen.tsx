import { useCallback } from 'react';
import { useNavigation } from '@react-navigation/native';
import type { RootNav } from '../navigation/types';
import { useGlobalStyles } from '../hooks/useGlobalStyles';
import { useTheme } from '../context/ThemeContext';
import { View, Text, Image, FlatList, TextInput, ScrollView, ActivityIndicator, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { useDestinations } from '../hooks/useDestinations';
import { styles } from '../styles/ExploreScreenStyles';
import CategoryChip from '../components/CategoryChip';
import DestinationCard from '../components/DestinationCard';
import type { CategoryFilter } from '../hooks/useDestinations';
import WeatherCard from '../components/WeatherCard';
import { useWeather } from '../hooks/useWeather';

// Os filtros pela ordem do mock-up ("Para ti" primeiro), mais os favoritos
const categoryFilters: CategoryFilter[] = ['all', 'favorites', 'cities', 'nature', 'culture'];

export default function HomeScreen() {
  const { colors } = useTheme();
  const { t } = useLanguage();
  const { user } = useAuth();
  const globalStyles= useGlobalStyles();
  const { destinations, loading, hasError, reload, search, setSearch, category, setCategory } = useDestinations();
  const { weather, city, usingDefault } = useWeather();
  const navigation = useNavigation<RootNav>();

  // useCallback: a mesma função entre renders, para o mesmo dos cartões funcionar
  const openDestination = useCallback(
    (id: string) => navigation.navigate('Destination', { id }),
    [navigation]
  );

  // Só o primeiro nome ("Ana Silva" -> "Ana")
  const firstName = user?.displayName?.split(' ')[0] || t.explore.defaultName;

  return (
    <FlatList
      style={globalStyles.screen}
      contentContainerStyle={globalStyles.screenContent}
      data={destinations}
      keyExtractor={item => item.id}
      keyboardShouldPersistTaps="handled"
      renderItem={({ item }) => <DestinationCard destination={item} onPress={openDestination} />}
      ListEmptyComponent={
        <View style={styles.stateBox}>
          {loading ? (
            <>
              <ActivityIndicator color={colors.primary} />
              <Text style={globalStyles.secondaryText}>{t.explore.loading}</Text>
            </>
          ) : hasError ? (
            <>
              <Text style={globalStyles.bodyText}>{t.explore.error}</Text>
              <Pressable style={globalStyles.primaryButton} onPress={reload}>
                <Text style={globalStyles.primaryButtonText}>{t.explore.retry}</Text>
              </Pressable>
            </>
          ) : (
            <Text style={[globalStyles.secondaryText, { textAlign: 'center' }]}>
              {category === 'favorites' ? t.explore.emptyFavorites : t.explore.empty}
            </Text>
          )}
        </View>
      }
      ListHeaderComponent={
        <View>
          <View style={styles.header}>
            <View style={styles.headerText}>
              <View style={styles.eyebrowRow}>
                <Ionicons name="location-outline" size={16} color={colors.primary} />
                <Text style={[styles.eyebrow, { color: colors.primary }]}>
                  {t.explore.eyebrow}
                </Text>
              </View>
              <Text style={[styles.title, { color: colors.text }]}>
                {t.explore.greeting}, {firstName}?
              </Text>
            </View>
            <Image
              source={require('../images/mascot-camera.png')}
              style={styles.mascot}
              resizeMode="contain"
            />
          </View>

          <View style={[styles.searchBox, { backgroundColor: colors.surface }]}>
            <Ionicons name="search-outline" size={22} color={colors.textSecondary} />
            <TextInput
              style={[styles.searchInput, { color: colors.text }]}
              placeholder={t.explore.searchPlaceholder}
              placeholderTextColor={colors.textSecondary}
              value={search}
              onChangeText={setSearch}
              autoCorrect={false}
              returnKeyType="search"
            />
          </View>
          {weather && (
            <WeatherCard weather={weather} city={city} usingDefault={usingDefault} />
          )}
          <View style={globalStyles.section}>
            <Text style={globalStyles.sectionTitle}>{t.explore.discoverTitle}</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.chipsRow}
            >
              {categoryFilters.map(filter => (
                <CategoryChip
                  key={filter}
                  label={t.explore.categories[filter]}
                  selected={category === filter}
                  onPress={() => setCategory(filter)}
                />
              ))}
            </ScrollView>
          </View>
        </View>
        
      }
    />
  );
}