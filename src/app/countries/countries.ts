import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CountriesService, Country } from '../services/countries.service';

@Component({
  selector: 'app-countries',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './countries.html',
  styleUrls: ['./countries.css']
})
export class CountriesComponent implements OnInit {
  countries: Country[] = [];
  filteredCountries: Country[] = [];
  searchTerm = '';
  isLoading = true;
  error = '';

  constructor(
    private countriesService: CountriesService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadCountries();
  }

  loadCountries() {
    this.isLoading = true;
    this.error = '';
    console.log('Starting to load countries...');
    this.countriesService.getAllCountries().subscribe({
      next: (data) => {
        console.log('Countries loaded:', data.length);
        this.countries = data.sort((a, b) => 
          a.name.common.localeCompare(b.name.common)
        );
        this.filteredCountries = this.countries;
        this.isLoading = false;
      },
      error: (err) => {
        this.error = 'Failed to load countries. Please try again.';
        this.isLoading = false;
        console.error('Error loading countries:', err);
      }
    });
  }

  onSearch() {
    if (this.searchTerm.trim() === '') {
      this.filteredCountries = this.countries;
    } else {
      this.filteredCountries = this.countries.filter(country =>
        country.name.common.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        (country.region && country.region.toLowerCase().includes(this.searchTerm.toLowerCase()))
      );
    }
  }

  goToDetails(name: string) {
    this.router.navigate(['/country', name]);
  }
}