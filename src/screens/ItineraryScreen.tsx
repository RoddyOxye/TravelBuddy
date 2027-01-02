import { useMemo, useState } from 'react';
import {
  View,
  Text,
  Pressable,
  ScrollView,
  FlatList,
  TextInput,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { RootNav } from '../navigation/types';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { useTrips } from '../context/TripsContext';
import { useGlobalStyles } from '../hooks/useGlobalStyles';
import {
  toDateKey,
  getTripDays,
  formatDayChip,
  formatLongDate,
  formatDuration,
} from '../utils/dates';
import { styles } from '../styles/ItineraryScreenStyles';

// "14 €" ou "12.50 €" (casas decimais só quando são precisas)
const formatEuros = (value: number) =>
  `${Number.isInteger(value) ? value : value.toFixed(2)} €`;

export default function ItineraryScreen() {
  const { colors } = useTheme();
  const { t, language } = useLanguage();
  const globalStyles = useGlobalStyles();
  const { trips, loading, removeActivity, addChecklistItem, toggleChecklistItem } = useTrips();
  const navigation = useNavigation<RootNav>();
  const [selectedDay, setSelectedDay] = useState<string | null>(null);
  const [newItem, setNewItem] = useState('');

  const today = toDateKey(new Date());

  // Viagem atual: a que está a decorrer ou a próxima (as que já acabaram vão para o Perfil)
  const trip = useMemo(
    () =>
      trips
        .filter(item => item.endDate >= today)
        .sort((a, b) => a.startDate.localeCompare(b.startDate))[0],
    [trips, today]
  );

  const days = useMemo(() => (trip ? getTripDays(trip.startDate, trip.endDate) : []), [trip]);

  // Dia ativo: o escolhido; senão hoje (se for dia da viagem); senão o primeiro
  const activeDay =
    selectedDay && days.includes(selectedDay)
      ? selectedDay
      : days.includes(today)
        ? today
        : days[0];

  // Atividades do dia ativo, ordenadas pela hora
  const dayActivities = useMemo(
    () =>
      trip
        ? trip.activities
            .filter(activity => activity.date === activeDay)
            .sort((a, b) => a.time.localeCompare(b.time))
        : [],
    [trip, activeDay]
  );

  // Total gasto: soma do preço de todas as atividades da viagem
  const spent = useMemo(
    () => (trip ? trip.activities.reduce((sum, activity) => sum + activity.cost, 0) : 0),
    [trip]
  );

  // A carregar
  if (loading) {
    return (
      <View style={[globalStyles.screen, styles.centered]}>
        <ActivityIndicator color={colors.primary} />
        <Text style={globalStyles.secondaryText}>{t.itinerary.loading}</Text>
      </View>
    );
  }

  // Sem viagem atual ou futura
  if (!trip) {
    return (
      <View style={[globalStyles.screen, styles.centered]}>
        <Ionicons name="map-outline" size={48} color={colors.primary} />
        <Text style={[styles.emptyTitle, { color: colors.text }]}>{t.itinerary.emptyTitle}</Text>
        <Text style={[globalStyles.secondaryText, { textAlign: 'center' }]}>
          {t.itinerary.emptyText}
        </Text>
        <Pressable
          style={globalStyles.primaryButton}
          onPress={() => navigation.navigate('CreateTrip')}
          accessibilityRole="button"
        >
          <Text style={globalStyles.primaryButtonText}>{t.itinerary.createFirst}</Text>
        </Pressable>
      </View>
    );
  }

  const dayLabel = days.length === 1 ? t.itinerary.day : t.itinerary.days;
  const activityLabel =
    dayActivities.length === 1 ? t.itinerary.activity : t.itinerary.activitiesCount;

  // Orçamento: quanto sobra e quanto da barra está cheio (no máximo 100%)
  const remaining = trip.budget - spent;
  const progress = Math.min(spent / trip.budget, 1) * 100;

  const doneCount = trip.checklist.filter(item => item.done).length;

  // Pede confirmação antes de apagar
  const confirmDelete = (activityId: string) => {
    Alert.alert(t.itinerary.deleteTitle, t.itinerary.deleteMessage, [
      { text: t.itinerary.cancel, style: 'cancel' },
      {
        text: t.itinerary.delete,
        style: 'destructive',
        onPress: () => removeActivity(trip.id, activityId),
      },
    ]);
  };

  // Acrescenta um item à checklist (texto vazio é ignorado)
  const handleAddItem = () => {
    const text = newItem.trim();
    if (!text) return;
    addChecklistItem(trip.id, text);
    setNewItem('');
  };

  return (
    <FlatList
      style={globalStyles.screen}
      contentContainerStyle={[globalStyles.screenContent, styles.content]}
      keyboardShouldPersistTaps="handled"
      data={dayActivities}
      keyExtractor={activity => activity.id}
      ListHeaderComponent={
        <View style={styles.content}>
          {/* Cabeçalho: destino, datas, número de dias e botão "+" */}
          <View style={styles.header}>
            <View style={styles.headerText}>
              <Text style={[styles.eyebrow, { color: colors.primary }]}>
                {t.itinerary.eyebrow}
              </Text>
              <Text style={[styles.title, { color: colors.text }]}>{t.itinerary.title}</Text>
              <Text style={globalStyles.secondaryText}>
                {trip.destination} · {formatLongDate(trip.startDate, language)} –{' '}
                {formatLongDate(trip.endDate, language)} · {days.length} {dayLabel}
              </Text>
            </View>

            <Pressable
              style={[styles.addButton, { backgroundColor: colors.primary }]}
              onPress={() => navigation.navigate('CreateTrip')}
              accessibilityRole="button"
              accessibilityLabel={t.itinerary.newTrip}
            >
              <Ionicons name="add" size={32} color={colors.primaryForeground} />
            </Pressable>
          </View>

          {/* Separadores dos dias (deslizam para o lado se forem muitos) */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.dayChips}
          >
            {days.map(day => {
              const selected = day === activeDay;
              return (
                <Pressable
                  key={day}
                  style={[
                    styles.dayChip,
                    { backgroundColor: selected ? colors.primary : colors.surfaceSecondary },
                  ]}
                  onPress={() => setSelectedDay(day)}
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                >
                  <Text
                    style={[
                      styles.dayChipText,
                      { color: selected ? colors.primaryForeground : colors.textSecondary },
                    ]}
                  >
                    {formatDayChip(day, language)}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>

          {/* Orçamento */}
          <View style={[styles.budgetCard, { backgroundColor: colors.surfaceSecondary }]}>
            <View style={styles.budgetTop}>
              <Text style={{ color: colors.primary }}>{t.itinerary.budget}</Text>
              <Text style={{ color: colors.primary, fontWeight: '700' }}>
                {remaining >= 0
                  ? `${formatEuros(remaining)} ${t.itinerary.available}`
                  : `${formatEuros(-remaining)} ${t.itinerary.overBudget}`}
              </Text>
            </View>
            <View style={styles.budgetAmount}>
              <Text style={[styles.budgetValue, { color: colors.primary }]}>
                {formatEuros(spent)}
              </Text>
              <Text style={{ color: colors.primary }}>
                {t.itinerary.of} {formatEuros(trip.budget)}
              </Text>
            </View>
            <View style={[styles.progressTrack, { backgroundColor: colors.border }]}>
              <View
                style={[
                  styles.progressFill,
                  { width: `${progress}%`, backgroundColor: colors.primary },
                ]}
              />
            </View>
          </View>

          {/* Título das atividades, com o contador */}
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              {t.itinerary.activities}
            </Text>
            <Text style={globalStyles.secondaryText}>
              {dayActivities.length} {activityLabel}
            </Text>
          </View>
        </View>
      }
      renderItem={({ item: activity }) => (
        // Uma atividade na linha do tempo: hora, ponto e cartão
        <View style={styles.activityRow}>
          <View style={styles.timeColumn}>
            <Text style={[styles.timeText, { color: colors.primary }]}>{activity.time}</Text>
          </View>
          <View style={[styles.timelineDot, { backgroundColor: colors.primary }]} />

          <View style={[styles.activityCard, { backgroundColor: colors.surface }]}>
            <View style={styles.activityTop}>
              <Text style={[styles.activityTitle, { color: colors.text }]}>{activity.title}</Text>

              <View style={styles.activityActions}>
                <Pressable
                  style={styles.iconButton}
                  onPress={() =>
                    navigation.navigate('ActivityForm', {
                      tripId: trip.id,
                      date: activity.date,
                      activityId: activity.id,
                    })
                  }
                  accessibilityRole="button"
                  accessibilityLabel={t.itinerary.edit}
                >
                  <Ionicons name="pencil-outline" size={20} color={colors.textSecondary} />
                </Pressable>
                <Pressable
                  style={styles.iconButton}
                  onPress={() => confirmDelete(activity.id)}
                  accessibilityRole="button"
                  accessibilityLabel={t.itinerary.delete}
                >
                  <Ionicons name="trash-outline" size={20} color={colors.textSecondary} />
                </Pressable>
              </View>
            </View>

            <View style={styles.activityMeta}>
              <Ionicons name="time-outline" size={16} color={colors.textSecondary} />
              <Text style={globalStyles.secondaryText}>
                {formatDuration(activity.durationMinutes)} ·{' '}
                {activity.cost === 0 ? t.itinerary.free : formatEuros(activity.cost)}
              </Text>
            </View>
          </View>
        </View>
      )}
      ListEmptyComponent={
        <Text style={[globalStyles.secondaryText, { textAlign: 'center' }]}>
          {t.itinerary.noActivities}
        </Text>
      }
      ListFooterComponent={
        <View style={styles.content}>
          {/* Adicionar atividade ao dia ativo */}
          <Pressable
            style={[globalStyles.secondaryButton, styles.addActivityButton]}
            onPress={() => navigation.navigate('ActivityForm', { tripId: trip.id, date: activeDay })}
            accessibilityRole="button"
          >
            <Ionicons name="add" size={20} color={colors.primary} />
            <Text style={globalStyles.secondaryButtonText}>{t.itinerary.addActivity}</Text>
          </Pressable>

          {/* Checklist "Antes de sair" */}
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              {t.itinerary.checklist}
            </Text>
            <Text style={{ color: colors.primary, fontWeight: '700' }}>
              {doneCount} / {trip.checklist.length}
            </Text>
          </View>

          <View style={[styles.checklistCard, { backgroundColor: colors.surface }]}>
            {trip.checklist.map(item => (
              <Pressable
                key={item.id}
                style={styles.checkRow}
                onPress={() => toggleChecklistItem(trip.id, item.id)}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: item.done }}
              >
                <View
                  style={[
                    styles.checkbox,
                    {
                      borderColor: colors.primary,
                      backgroundColor: item.done ? colors.primary : 'transparent',
                    },
                  ]}
                >
                  {item.done && (
                    <Ionicons name="checkmark" size={16} color={colors.primaryForeground} />
                  )}
                </View>
                <Text
                  style={[
                    styles.checkText,
                    { color: item.done ? colors.textSecondary : colors.text },
                  ]}
                >
                  {item.text}
                </Text>
              </Pressable>
            ))}

            {/* Acrescentar um item */}
            <View style={styles.addItemRow}>
              <TextInput
                style={[globalStyles.input, styles.addItemInput]}
                value={newItem}
                onChangeText={setNewItem}
                placeholder={t.itinerary.checklistPlaceholder}
                placeholderTextColor={colors.textSecondary}
                onSubmitEditing={handleAddItem}
                returnKeyType="done"
              />
              <Pressable
                style={globalStyles.primaryButton}
                onPress={handleAddItem}
                accessibilityRole="button"
                accessibilityLabel={t.itinerary.addItem}
              >
                <Ionicons name="add" size={20} color={colors.primaryForeground} />
              </Pressable>
            </View>
          </View>
        </View>
      }
    />
  );
}