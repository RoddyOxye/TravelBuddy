import type { Language } from '../context/LanguageContext';

export type LocalizedText = Record<Language, string>;

export type Category = 'cities' | 'nature' | 'culture';

export type DestinationEntry = {
    id: string;
    category: Category;
    wikiTitle: LocalizedText;
};

export type Destination = {
    id: string;
    category: Category;
    name: string;
    tagline: string;
    description: string;
    image: string | null;
    latitude: number | null;
    longitude: number | null;
};