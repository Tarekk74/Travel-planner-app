export interface CountryInfo {
  name: string;
  officialName: string;
  countryCode: string;
  capital: string;
  region: string;
  subregion: string;
  population: number;
  area: number;
  language: string;
  currency: string;
  currencySymbol: string;
  flagUrl: string;
  latitude: number;
  longitude: number;
  timezones: string[];
  borderCountries: string[];
}

export interface WeatherInfo {
  cityName: string;
  countryCode: string;
  temperature: number;
  feelsLike: number;
  tempMin: number;
  tempMax: number;
  humidity: number;
  pressure: number;
  weatherMain: string;
  weatherDescription: string;
  weatherIcon: string;
  windSpeed: number;
  windDirection: number;
  sunrise: Date;
  sunset: Date;
  timestamp: Date;
}