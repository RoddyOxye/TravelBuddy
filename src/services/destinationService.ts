import type { Language } from '../context/LanguageContext';
import type { Destination, DestinationEntry } from '../types/destination';

const destinationEntries: DestinationEntry[] = [
    { id: 'lisboa', category: 'cities', wikiTitle: { pt: 'Lisboa', en: 'Lisbon' } },
    { id: 'porto', category: 'cities', wikiTitle: { pt: 'Porto', en: 'Porto' } },
    { id: 'sintra', category: 'culture', wikiTitle: { pt: 'Sintra', en: 'Sintra' } },
    { id: 'evora', category: 'culture', wikiTitle: { pt: 'Évora', en: 'Évora' } },
    {
        id: 'geres',
        category: 'nature',
        wikiTitle: { pt: 'Parque Nacional da Peneda-Gerês', en: 'Peneda-Gerês National Park' },
    },
    { id: 'madeira', category: 'nature', wikiTitle: { pt: 'Ilha da Madeira', en: 'Madeira' } },
];

type WikiSummary = {
    title: string;
    description?: string;
    extract: string;
    thumbnail?: { source: string };
    coordinates?: { lat: number; lon: number };
};

async function fetchSummary(title: string, language: Language): Promise<WikiSummary> {
    const url = `https://${language}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`;

    const response = await fetch(url, {
        headers: { 'User-Agent': 'TravelBuddy/1.0 (projeto academico; React Native)' },
    });

    if (!response.ok) {
        throw new Error(`Erro ${response.status} ao carregar "${title}"`);
    }

    const data = (await response.json()) as WikiSummary;

    if (!data.title || !data.extract) {
        throw new Error(`Resposta incompleta para "${title}"`);
    }

    return data;
}

// A imagem da Wikipédia vem em miniatura no formato 330px. Pedimos por 960px para ficar nítida no cartão
function toLargeImage(url: string): string {
    return url.replace('/330px-', '/960px-');
}

// Junta uma entrada da lista com o resumo da Wikipedia
async function loadDestination(entry: DestinationEntry, language: Language): Promise<Destination> {
    const summary = await fetchSummary(entry.wikiTitle[language], language);

    return {
        id: entry.id,
        category: entry.category,
        name: summary.title,
        tagline: summary.description ?? '',
        description: summary.extract,
        image: summary.thumbnail ? toLargeImage(summary.thumbnail.source) : null,
        latitude: summary.coordinates?.lat ?? null,
        longitude: summary.coordinates?.lon ?? null,
    };
}

// Um só destino, para o ecrã Destino
export async function getDestination(id: string, language: Language): Promise<Destination> {
    const entry = destinationEntries.find(item => item.id === id);

    if (!entry) {
        throw new Error(`Destino desconhecido: "${id}"`);
    }

    return loadDestination(entry, language);
}

export async function getDestinations(language: Language): Promise<Destination[]> {
    const results = await Promise.allSettled(
        destinationEntries.map(entry => loadDestination(entry, language))
    );

    const destinations: Destination[] = [];

    for (const result of results) {
        if (result.status === 'fulfilled') {
            destinations.push(result.value);
        } else {
            console.warn('Destino não carregado:', result.reason)
        }
    }

    if (destinations.length === 0) {
        throw new Error('Não foi possível carregar nenhum destino.');
    }

    return destinations;
}