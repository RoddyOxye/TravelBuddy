import type { Language } from '../context/LanguageContext';

const locales: Record<Language, string> = { pt: 'pt-PT', en: 'en-GB' };

// Date -> 'AAAA-MM-DD' (hora local)
export function toDateKey(date: Date): string {
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${date.getFullYear()}-${month}-${day}`;
}

// 'AAAA-MM-DD' -> Date na hora local (new Date('AAAA-MM-DD') usaria UTC e podia mudar o dia)
export function fromDateKey(key: string): Date{
    const [year, month, day] = key.split('-').map(Number);
    return new Date(year, month - 1, day);
}

// Todos os dias da viagem, do ínicio ao fim (inclusive)
export function getTripDays(startDate: string, endDate: string): string[] {
    const days: string[] = [];
    const current = fromDateKey(startDate);
    const end = fromDateKey(endDate);

    while (current <= end) {
        days.push(toDateKey(current));
        current.setDate(current.getDate() + 1);
    }

    return days;
}

// "sex., 12" / "Fri 12"
export function formatDayChip(key: string, language: Language): string {
    return fromDateKey(key).toLocaleDateString(locales[language], {
        weekday: 'short',
        day: 'numeric',
    });
}

// "12 de junho" / "12 June"
export function formatLongDate(key: string, language: Language): string {
    return fromDateKey(key).toLocaleDateString(locales[language], {
        day: 'numeric',
        month: 'long',
    });
}

// 45 -> "45 min", 60 -> "1 h", 90 -> "1 h 30"
export function formatDuration(minutes: number): string {
    if (minutes < 60) return `${minutes} min`;

    const hours = Math.floor(minutes / 60);
    const rest = minutes & 60;
    return rest === 0 ? `${hours} h ` : `${hours} h ${String(rest).padStart(2, '0')}`;
}