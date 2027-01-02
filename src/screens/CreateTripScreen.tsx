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
import { toDateKey, fromDateKey, formatLongDate } from '../utils/dates';
import { styles } from '../styles/FormScreenStyles';

type Props = NativeStackScreenProps<RootStackParamList, 'CreateTrip'>;
type DateField = 'start' | 'end';

export default function CreateTripScreen({ navigation }: Props) {
    const { colors } = useTheme();
    const { t, language } = useLanguage();
    const globalStyles = useGlobalStyles();
    const { addTrip } = useTrips();

    const [destination, setDestination] = useState('');
    const [startDate, setStartDate] = useState(() => toDateKey(new Date()));
    const [endDate, setEndDate] = useState(() => toDateKey(new Date()));
    const [budget, setBudget] = useState('');
    const [picking, setPicking] = useState<DateField | null>(null);
    const [error, setError] = useState<string | null>(null);

    // Devolve a mensagem do primeiro problema, ou null se estiver tudo certo
    const validate = (budgetValue: number): string | null => {
        if (!destination.trim()) return t.createTrip.destinationRequired;
        if (!Number.isFinite(budgetValue) || budgetValue <= 0) return t.createTrip.budgetInvalid;
        if (endDate < startDate) return t.createTrip.endBeforeStart;
        return null;
    };

    const handleSave = () => {
        // Aceita vírgula ou ponto nas casas decimais ("12,50" ou "12.50")
        const budgetValue = Number(budget.replace(',', '.'));
        const problem = validate(budgetValue);

        if (problem) {
            setError(problem);
            return;
        }

        addTrip({ destination: destination.trim(), startDate, endDate, budget: budgetValue });
        navigation.goBack();
    };

    // Guarda a data escolhida no campo certo e fecha o calendário
    const handleDatePicked = (date: Date) => {
        const key = toDateKey(date);
        if (picking === 'start') setStartDate(key);
        else setEndDate(key);
        setPicking(null);
    };

    const dateFields: { field: DateField; label: string; value: string }[] = [
        { field: 'start', label: t.createTrip.startDate, value: startDate },
        { field: 'end', label: t.createTrip.endDate, value: endDate },
    ];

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
                    accessibilityLabel={t.createTrip.back}
                >
                    <Ionicons name="chevron-back" size={24} color={colors.text} />
                </Pressable>
                <Text style={[styles.title, { color: colors.text }]}>{t.createTrip.title}</Text>
            </View>

            <View style={styles.form}>
                {/* Destino*/}
                <View style={styles.field}>
                    <Text style={[styles.label, { color: colors.text }]}>{t.createTrip.destination}</Text>
                    <TextInput
                        style={globalStyles.input}
                        value={destination}
                        onChangeText={setDestination}
                        placeholder={t.createTrip.destinationPlaceholder}
                        placeholderTextColor={colors.textSecondary}
                    />
                </View>

                {/* Datas: parecem caixas de texto, mas abrem o calendário */}
                <View style={styles.row}>
                    {dateFields.map(({ field, label, value }) => (
                        <View key={field} style={[styles.field, styles.rowItem]}>
                            <Text style={[styles.label, { color: colors.text }]}>{label}</Text>
                            <Pressable
                                style={[globalStyles.input, styles.dateButton]}
                                onPress={() => setPicking(field)}
                                accessibilityRole="button"
                            >
                                <Ionicons name="calendar-outline" size={18} color={colors.primary} />
                                <Text style={globalStyles.bodyText}>{formatLongDate(value, language)}</Text>
                            </Pressable>
                        </View>
                    ))}
                </View>

                {/* Orçamento */}
                <View style={styles.field}>
                    <Text style={[styles.label, { color: colors.text }]}>{t.createTrip.budget}</Text>
                    <TextInput
                        style={globalStyles.input}
                        value={budget}
                        onChangeText={setBudget}
                        placeholder={t.createTrip.budgetPlaceholder}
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
                    <Text style={globalStyles.primaryButtonText}>{t.createTrip.save}</Text>
                </Pressable>
            </View>

            {/* Calendário (só existe enquanto está aberto) */}
            {picking && (
                <DateTimePicker
                    value={fromDateKey(picking === 'start' ? startDate : endDate)}
                    mode="date"
                    display={Platform.OS === 'ios' ? 'inline' : 'default'}
                    minimumDate={picking === 'end' ? fromDateKey(startDate) : undefined}
                    onValueChange={(_event, date) => handleDatePicked(date)}
                    onDismiss={() => setPicking(null)}
                />
            )}
        </ScrollView>
    );
}