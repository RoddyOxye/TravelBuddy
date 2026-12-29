import type { Weather, WeatherCondition } from '../types/weather';

// Só os campos da resposta do Open-Meteo que a app usa
type OpenMeteoResponse = {
    current?: { temperature_2m: number; weather_code: number };
};

// Converte o código WMO do Open-Meteo numa das condições
function toCondition(code: number): WeatherCondition {
    if (code === 0) return 'clear';
    if (code <= 2) return 'partlyCloudy';
    if (code === 3) return 'cloudy';
    if (code <= 48) return 'fog';
    if (code <= 67 || (code >= 80 && code <= 82)) return 'rain';
    if (code <= 77 || code === 85 || code === 86) return 'snow';
    return 'storm';
}

export async function getWeather(latitude: number, longitude: number): Promise<Weather> {
    const url =
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}` +
        `&longitude=${longitude}&current=temperature_2m,weather_code`;

    const response = await fetch(url);

    if (!response.ok){
        throw new Error(`Erro ${response.status} ao carregar o tempo`);
    }

    const data = (await response.json()) as OpenMeteoResponse;

    if (!data.current || typeof data.current.temperature_2m !== 'number') {
        throw new Error('Resposta incompleta do tempo');
    }

    return {
        temperature: Math.round(data.current.temperature_2m),
        condition: toCondition(data.current.weather_code),
    };
}