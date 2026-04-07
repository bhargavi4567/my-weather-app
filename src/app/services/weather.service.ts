import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, of } from 'rxjs';

export interface WeatherData {
  main: {
    temp: number;
    feels_like: number;
    humidity: number;
  };
  weather: {
    main: string;
    description: string;
    icon: string;
  }[];
  wind: {
    speed: number;
  };
}

@Injectable({
  providedIn: 'root'
})
export class WeatherService {
  private apiKey = 'ca3c90abf68ef94d214d87eb836f1bc2'; // Replace with your OpenWeather API key
  private apiUrl = 'https://api.openweathermap.org/data/2.5/weather';

  constructor(private http: HttpClient) {}

  getWeatherByCity(city: string): Observable<WeatherData> {
    const encodedCity = encodeURIComponent(city);
    const url = `${this.apiUrl}?q=${encodedCity}&units=metric&appid=${this.apiKey}`;
    console.log('Fetching weather from:', url);
    return this.http.get<WeatherData>(url).pipe(
      catchError((error) => {
        console.error(`Error fetching weather for: ${city}`, error);
        console.error('Error status:', error.status);
        console.error('Error message:', error.message);
        console.error('Error URL:', error.url);
        return of({} as WeatherData);
      })
    );
  }
}
