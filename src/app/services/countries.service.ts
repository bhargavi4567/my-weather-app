import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, of } from 'rxjs';

export interface Country {
  name: {
    common: string;
    official: string;
  };
  capital?: string[];
  region: string;
  flags: {
    png: string;
    alt?: string;
  };
  population: number;
  currencies?: { [key: string]: { name: string; symbol: string } };
  cca2?: string;
}

@Injectable({
  providedIn: 'root'
})
export class CountriesService {
  private apiUrl = 'https://restcountries.com/v3.1';

  constructor(private http: HttpClient) {}

  getAllCountries(): Observable<Country[]> {
    console.log('Fetching countries from API...');
    const url = `${this.apiUrl}/all?fields=name,capital,flags,region,population,currencies`;
    return this.http.get<Country[]>(url).pipe(
      catchError((error) => {
        console.error('API Error details:', {
          status: error.status,
          statusText: error.statusText,
          message: error.message,
          url: error.url
        });
        return of([]);
      })
    );
  }

  getCountryByName(name: string): Observable<Country[]> {
    const url = `${this.apiUrl}/name/${name}?fields=name,capital,flags,region,population,currencies`;
    return this.http.get<Country[]>(url).pipe(
      catchError(() => {
        console.error(`Error fetching country: ${name}`);
        return of([]);
      })
    );
  }

  searchCountries(searchTerm: string): Observable<Country[]> {
    const url = `${this.apiUrl}/name/${searchTerm}?fields=name,capital,flags,region,population,currencies`;
    return this.http.get<Country[]>(url).pipe(
      catchError(() => {
        return of([]);
      })
    );
  }
}
