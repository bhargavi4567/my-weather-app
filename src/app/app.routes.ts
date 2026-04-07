import { Routes } from '@angular/router';
import { CountriesComponent } from './countries/countries';
import { CountryDetailsComponent } from './country-details/country-details';

export const routes: Routes = [
  { path: '', component: CountriesComponent },
  { path: 'country/:name', component: CountryDetailsComponent }
];