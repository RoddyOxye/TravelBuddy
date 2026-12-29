export type WeatherCondition = 'clear' | 'partlyCloudy' | 'cloudy' | 'fog' | 'rain' | 'snow' | 'storm';

export type Weather = {
    temperature: number;
    condition: WeatherCondition;
};
