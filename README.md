# 🌍 Country & Weather App

A beautiful Angular application that lets you explore countries around the world and check their capital city weather in real-time.

## ✨ Features

### ✅ Completed
- **Country Explorer**: Browse all countries with their flags, regions, and population
- **Search & Filter**: Filter countries by name or region in real-time
- **Country Details**: View comprehensive country information:
  - Country name (common & official)
  - Capital city
  - Population
  - Currencies
  - Regional information
- **Weather Integration**: Check real-time weather for each country's capital city
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Error Handling**: Graceful error messages for API failures
- **Loading States**: Visual feedback while data is being fetched

## 🛠 Technologies Used

- **Angular 21.2.0** - Modern standalone components & reactive patterns
- **TypeScript 5.9** - Strongly typed JavaScript
- **RxJS 7.8** - For handling asynchronous operations
- **REST APIs**:
  - REST Countries API - Country data
  - OpenWeather API - Weather data
- **CSS3** - Responsive grid layouts and modern styling

## 📁 Project Structure

`
src/
├── app/
│   ├── services/
│   │   ├── countries.service.ts
│   │   └── weather.service.ts
│   ├── countries/
│   ├── country-details/
│   ├── weather/
│   ├── app.ts
│   ├── app.routes.ts
│   └── app.config.ts
`

## 🚀 Getting Started

### Installation

`ash
cd country-weather-app
npm install
npm start
`

Open http://localhost:4200 in your browser.

### Build for Production

`ash
npm run build
`

## 📱 How to Use

1. **Browse Countries**: Home page displays all countries in a grid
2. **Search**: Type to filter by country name or region
3. **View Details**: Click on any country card for detailed information
4. **Check Weather**: See real-time weather for the capital city
5. **Go Back**: Use the back button to return to the main list

## 🎨 Features Implemented

✅ **TASK 1**: Setup & Components - All components created and configured
✅ **TASK 2**: Fetch countries from API - REST Countries API integrated
✅ **TASK 3**: Search & Filter - ngModel with real-time filtering
✅ **TASK 4**: Routing - Routes configured and navigation working
✅ **TASK 5**: Details Page - Display capital, population, currency
✅ **TASK 6**: Weather API - OpenWeatherMap integration with real-time data
✅ **TASK 7**: Error Handling - API errors handled with user messages
✅ **TASK 8**: UI Improvements - Cards, loaders, responsive layout

## 🔧 Technical Highlights

- **Standalone Components**: Modern Angular 21 standalone architecture
- **Services**: Dependency injection for API calls
- **Reactive Forms**: NgModel binding for search input
- **RxJS**: Observable-based data flow with error handling
- **Routing**: Dynamic routing with route parameters
- **Responsive Design**: CSS Grid for adaptive layouts
- **Type Safety**: Full TypeScript interfaces for data types

## 🌐 API Integration

- **Countries API**: https://restcountries.com/v3.1
- **Weather API**: https://api.openweathermap.org/data/2.5/weather

## 📝 Component Overview

- **CountriesComponent**: Lists all countries with search functionality
- **CountryDetailsComponent**: Shows detailed country information
- **WeatherComponent**: Displays real-time weather data

## ✨ Bonus Features

- Global error handling
- Loading spinners during API calls
- Beautiful card-based layouts
- Mobile-responsive design
- Clean, semantic HTML

---

**A complete, working Angular application ready for learning and production use!** 🚀
