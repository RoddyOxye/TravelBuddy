import { useState } from 'react';
import { View, Text, TextInput, Pressable, ScrollView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { useTrips } from '../context/TripsContext';
import { useGlobalStyles } from '../hooks/useGlobalStyles';
import { createId } from '../utils/createId';
import { styles } from '../styles/FormScreenStyles';

type Props = NativeStackScreenProps<RootStackParamList, 'ActivityForm'>;

// O seletor de hora trabalha com Date; nós guardamos 'HH:MM'
const timeToDate = (time: string) => {
    const [hours, minutes] = time.split(':').map(Number);
    const date = new Date();
    date.setHours(hours, minutes, 0, 0);
    return date;
};

const dateToTime = (date: Date) =>
    `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;

// Adicionar (sem activityId) ou editar (com activityId) uma atividade
export default function ActivityFormScreen({ route, navigation }: Props) {
    const { tripId, date, activityId } = route.params;
    const { colors } = useTheme();
    const { t } = useLanguage();
    const globalStyles = useGlobalStyles();
    const { trips, saveActivity } = useTrips();

    // Ao editar: a atividade que já existe (ao criar fica undefined)
    const existing = trips
        .find(trip => trip.id === tripId)
        ?.activities.find(item => item.id === activityId);

    const [title, setTitle] = useState(existing?.title ?? '');
    const [time, setTime] = useState(existing?.time ?? '09:00');
    const [duration, setDuration] = useState(existing ? String(existing.durationMinutes) : '');
    const [cost, setCost] = useState(existing ? String(existing.cost) : '');
    const [pickingTime, setPickingTime] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Devolve a mensagem do primeiro problema, ou null se estiver tudo certo
    const validate = (durationValue: number, costValue: number): string | null => {
        if (!title.trim()) return t.activityForm.nameRequired;
        if (!Number.isInteger(durationValue) || durationValue <= 0) return t.activityForm.durationInvalid;
        if (!Number.isFinite(costValue) || costValue < 0) return t.activityForm.costInvalid;
        return null;
    };

    const handleSave = () => {
        const durationValue = Number(duration);
        // Preço vazio conta como gratuito; aceita vírgula ou ponto
        const costValue = cost.trim() === '' ? 0 : Number(cost.replace(',', '.'));
        const problem = validate(durationValue, costValue);

        if (problem) {
            setError(problem);
            return;
        }

        saveActivity(tripId, {
            id: existing?.id ?? createId(),
            date: existing?.date ?? date,
            time,
            title: title.trim(),
            durationMinutes: durationValue,
            cost: costValue,
        });
        navigation.goBack();
    };

    // No android o seletor fecha ao escolher; no iOS a roda fica aberta
    const handleTimePicked = (picked: Date) => {
        setTime(dateToTime(picked));
        if (Platform.OS === 'android') setPickingTime(false);
    };

    return (
        <ScrollView
            style={globalStyles.screen}
            contentContainerStyle={globalStyles.screenContent}
            keyboardShouldPersistTaps="handled"
        >
            {/* Voltar e título */}
            <View style={styles.header}>
                <Pressable
                    style={[styles.backButton, { backgroundColor: colors.surface }]}
                    onPress={() => navigation.goBack()}
                    accessibilityRole="button"
                    accessibilityLabel={t.activityForm.back}
                >
                    <Ionicons name="chevron-back" size={24} color={colors.text} />
                </Pressable>
                <Text style={[styles.title, { color: colors.text }]}>
                    {existing ? t.activityForm.editTitle : t.activityForm.newTitle}
                </Text>
            </View>

            <View style={styles.form}>
                {/* Nome */}
                <View style={styles.field}>
                    <Text style={[styles.label, { color: colors.text }]}>{t.activityForm.name}</Text>
                    <TextInput
                        style={globalStyles.input}
                        value={title}
                        onChangeText={setTitle}
                        placeholder={t.activityForm.namePlaceholder}
                        placeholderTextColor={colors.textSecondary}
                    />
                </View>

                {/* Hora e duração, lado a lado */}
        <View style={styles.row}>
          <View style={[styles.field, styles.rowItem]}>
            <Text style={[styles.label, { color: colors.text }]}>{t.activityForm.time}</Text>
            <Pressable
              style={[globalStyles.input, styles.dateButton]}
              onPress={() => setPickingTime(open => !open)}
              accessibilityRole="button"
            >
              <Ionicons name="time-outline" size={18} color={colors.primary} />
              <Text style={globalStyles.bodyText}>{time}</Text>
            </Pressable>
          </View>

          <View style={[styles.field, styles.rowItem]}>
            <Text style={[styles.label, { color: colors.text }]}>{t.activityForm.duration}</Text>
            <TextInput
              style={globalStyles.input}
              value={duration}
              onChangeText={setDuration}
              placeholder={t.activityForm.durationPlaceholder}
              placeholderTextColor={colors.textSecondary}
              keyboardType="number-pad"
            />
          </View>
        </View>

        {/* Seletor de hora (só existe enquanto está aberto) */}
        {pickingTime && (
          <DateTimePicker
            value={timeToDate(time)}
            mode="time"
            is24Hour
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            onValueChange={(_event, picked) => handleTimePicked(picked)}
            onDismiss={() => setPickingTime(false)}
          />
        )}

        {/* Preço */}
        <View style={styles.field}>
          <Text style={[styles.label, { color: colors.text }]}>{t.activityForm.cost}</Text>
          <TextInput
            style={globalStyles.input}
            value={cost}
            onChangeText={setCost}
            placeholder={t.activityForm.costPlaceholder}
            placeholderTextColor={colors.textSecondary}
            keyboardType="decimal-pad"
          />
        </View>

        {error && <Text style={[styles.error, { color: colors.primary }]}>{error}</Text>}

        <Pressable
          style={[globalStyles.primaryButton, styles.submit]}
          onPress={handleSave}
          accessibilityRole="button"
        >
          <Text style={globalStyles.primaryButtonText}>{t.activityForm.save}</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}