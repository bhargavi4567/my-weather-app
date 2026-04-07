import { Component, Input, OnInit, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WeatherService, WeatherData } from '../services/weather.service';

@Component({
  selector: 'app-weather',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './weather.html',
  styleUrls: ['./weather.css']
})
export class WeatherComponent implements OnInit, OnChanges {
  @Input() city: string = '';
  weather: WeatherData | null = null;
  isLoading = false;
  error = '';

  constructor(private weatherService: WeatherService) {}

  ngOnInit() {
    if (this.city) {
      this.loadWeather();
    }
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['city'] && changes['city'].currentValue) {
      this.loadWeather();
    }
  }

  loadWeather() {
    if (!this.city || this.city === 'N/A') {
      this.weather = null;
      this.error = 'Weather unavailable for this country.';
      this.isLoading = false;
      return;
    }

    this.isLoading = true;
    this.error = '';
    this.weatherService.getWeatherByCity(this.city).subscribe({
      next: (data) => {
        if (data && data.main) {
          this.weather = data;
        } else {
          this.weather = null;
          this.error = 'Weather data not found.';
        }
        this.isLoading = false;
      },
      error: (err) => {
        this.weather = null;
        this.error = 'Failed to load weather data.';
        this.isLoading = false;
        console.error('Error loading weather:', err);
      }
    });
  }

  getWeatherIconUrl(iconCode: string): string {
    return 'https://openweathermap.org/img/wn/' + iconCode + '@2x.png';
  }
}
