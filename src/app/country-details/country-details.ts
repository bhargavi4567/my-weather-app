import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Country, CountriesService } from '../services/countries.service';
import { WeatherComponent } from '../weather/weather';

@Component({
  selector: 'app-country-details',
  standalone: true,
  imports: [CommonModule, WeatherComponent],
  templateUrl: './country-details.html',
  styleUrls: ['./country-details.css']
})
export class CountryDetailsComponent implements OnInit {
  country: Country | null = null;
  countryName = '';
  capital = '';
  isLoading = true;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private countriesService: CountriesService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.countryName = this.route.snapshot.params['name'] || '';
    console.log('CountryDetailsComponent loaded. Country name from route:', this.countryName);
    this.loadCountryDetails();
  }

  loadCountryDetails() {
    console.log('loadCountryDetails called with countryName:', this.countryName);
    if (!this.countryName) {
      this.error = 'Country name not found';
      this.isLoading = false;
      console.error('No country name in route params');
      return;
    }

    this.isLoading = true;
    this.error = '';
    console.log('Making API call for country:', this.countryName);
    this.countriesService.getCountryByName(this.countryName).subscribe({
      next: (data) => {
        console.log('API response received:', data);
        if (data && data.length > 0) {
          this.country = data[0];
          this.capital = this.getCapital();
          console.log('Country loaded:', this.country.name.common);
          console.log('Capital set to:', this.capital);
        } else {
          this.error = 'Country not found';
        }
        console.log('Setting isLoading to false');
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        this.error = 'Failed to load country details. Please try again.';
        this.isLoading = false;
        this.cdr.markForCheck();
        console.error('Error:', err);
      }
    });
  }

  goBack() {
    this.router.navigate(['/']);
  }

  getCapital(): string {
    if (this.country?.capital && this.country.capital.length > 0) {
      return this.country.capital[0];
    }
    return 'N/A';
  }

  getCurrencies(): string {
    if (!this.country?.currencies) return 'N/A';
    try {
      return Object.values(this.country.currencies)
        .map((curr: any) => {
          if (curr && curr.name && curr.symbol) {
            return `${curr.name} (${curr.symbol})`;
          }
          return 'Unknown';
        })
        .join(', ');
    } catch (e) {
      console.error('Error formatting currencies:', e);
      return 'N/A';
    }
  }
}