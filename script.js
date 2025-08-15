// Weather Dashboard JavaScript
class WeatherDashboard {
    constructor() {
        this.apiKey = 'YOUR_API_KEY'; // Replace with your OpenWeatherMap API key
        this.baseUrl = 'https://api.openweathermap.org/data/2.5/weather';
        this.init();
    }

    init() {
        this.bindEvents();
        this.loadLastCity();
    }

    bindEvents() {
        const searchBtn = document.getElementById('search-btn');
        const cityInput = document.getElementById('city-input');

        searchBtn.addEventListener('click', () => this.searchWeather());
        cityInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.searchWeather();
            }
        });
    }

    async searchWeather() {
        const cityInput = document.getElementById('city-input');
        const city = cityInput.value.trim();

        if (!city) {
            this.showError('Please enter a city name');
            return;
        }

        this.showLoading();
        
        try {
            const weatherData = await this.fetchWeatherData(city);
            this.displayWeather(weatherData);
            this.saveLastCity(city);
        } catch (error) {
            this.showError('City not found. Please try again.');
            console.error('Weather fetch error:', error);
        }
    }

    async fetchWeatherData(city) {
        const url = `${this.baseUrl}?q=${encodeURIComponent(city)}&appid=${this.apiKey}&units=metric`;
        
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error('City not found');
        }
        
        return await response.json();
    }

    displayWeather(data) {
        const {
            name,
            main: { temp, humidity },
            weather: [{ main: weatherMain, description }],
            wind: { speed },
            visibility
        } = data;

        // Update DOM elements
        document.getElementById('city-name').textContent = name;
        document.getElementById('temperature').textContent = `${Math.round(temp)}°C`;
        document.getElementById('weather-description').textContent = description;
        document.getElementById('humidity').textContent = `${humidity}%`;
        document.getElementById('wind-speed').textContent = `${Math.round(speed * 3.6)} km/h`; // Convert m/s to km/h
        document.getElementById('visibility').textContent = `${(visibility / 1000).toFixed(1)} km`;

        // Update weather icon and background
        this.updateWeatherIcon(weatherMain, temp);
        this.updateBackground(weatherMain, temp);
    }

    updateWeatherIcon(weatherMain, temperature) {
        const iconElement = document.getElementById('weather-icon');
        const icon = iconElement.querySelector('i');
        
        // Remove existing classes
        iconElement.className = 'weather-icon';
        
        // Set icon based on weather condition and time
        const hour = new Date().getHours();
        const isNight = hour < 6 || hour > 18;
        
        let iconClass = 'fas ';
        
        switch (weatherMain.toLowerCase()) {
            case 'clear':
                iconClass += isNight ? 'fa-moon' : 'fa-sun';
                iconElement.classList.add(isNight ? 'night' : 'sunny');
                break;
            case 'clouds':
                iconClass += 'fa-cloud';
                iconElement.classList.add('cloudy');
                break;
            case 'rain':
            case 'drizzle':
                iconClass += 'fa-cloud-rain';
                iconElement.classList.add('rainy');
                break;
            case 'snow':
                iconClass += 'fa-snowflake';
                iconElement.classList.add('snowy');
                break;
            case 'thunderstorm':
                iconClass += 'fa-bolt';
                iconElement.classList.add('stormy');
                break;
            case 'mist':
            case 'fog':
            case 'haze':
                iconClass += 'fa-smog';
                iconElement.classList.add('cloudy');
                break;
            default:
                iconClass += 'fa-cloud-sun';
                iconElement.classList.add('cloudy');
        }
        
        icon.className = iconClass;
    }

    updateBackground(weatherMain, temperature) {
        const body = document.body;
        
        // Remove existing weather classes
        body.className = '';
        
        const hour = new Date().getHours();
        const isNight = hour < 6 || hour > 18;
        
        // Set background based on weather condition and time
        switch (weatherMain.toLowerCase()) {
            case 'clear':
                body.classList.add(isNight ? 'night' : 'sunny');
                break;
            case 'clouds':
                body.classList.add('cloudy');
                break;
            case 'rain':
            case 'drizzle':
                body.classList.add('rainy');
                break;
            case 'snow':
                body.classList.add('snowy');
                break;
            case 'thunderstorm':
                body.classList.add('stormy');
                break;
            case 'mist':
            case 'fog':
            case 'haze':
                body.classList.add('cloudy');
                break;
            default:
                body.classList.add('cloudy');
        }
    }

    showLoading() {
        const searchBtn = document.getElementById('search-btn');
        const icon = searchBtn.querySelector('i');
        
        icon.className = 'loading';
        searchBtn.disabled = true;
        
        // Clear any existing error
        this.clearError();
    }

    hideLoading() {
        const searchBtn = document.getElementById('search-btn');
        const icon = searchBtn.querySelector('i');
        
        icon.className = 'fas fa-search';
        searchBtn.disabled = false;
    }

    showError(message) {
        this.hideLoading();
        
        // Remove existing error
        this.clearError();
        
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error';
        errorDiv.textContent = message;
        
        const weatherInfo = document.getElementById('weather-info');
        weatherInfo.appendChild(errorDiv);
    }

    clearError() {
        const existingError = document.querySelector('.error');
        if (existingError) {
            existingError.remove();
        }
    }

    saveLastCity(city) {
        localStorage.setItem('lastCity', city);
    }

    loadLastCity() {
        const lastCity = localStorage.getItem('lastCity');
        if (lastCity) {
            document.getElementById('city-input').value = lastCity;
            this.searchWeather();
        }
    }
}

// Demo mode for when no API key is provided
class DemoWeatherDashboard extends WeatherDashboard {
    constructor() {
        super();
        this.demoData = {
            'london': {
                name: 'London',
                main: { temp: 18, humidity: 65 },
                weather: [{ main: 'Clouds', description: 'scattered clouds' }],
                wind: { speed: 4.5 },
                visibility: 10000
            },
            'tokyo': {
                name: 'Tokyo',
                main: { temp: 25, humidity: 70 },
                weather: [{ main: 'Clear', description: 'clear sky' }],
                wind: { speed: 3.2 },
                visibility: 10000
            },
            'new york': {
                name: 'New York',
                main: { temp: 22, humidity: 55 },
                weather: [{ main: 'Rain', description: 'light rain' }],
                wind: { speed: 6.8 },
                visibility: 8000
            },
            'paris': {
                name: 'Paris',
                main: { temp: 20, humidity: 60 },
                weather: [{ main: 'Clear', description: 'clear sky' }],
                wind: { speed: 2.1 },
                visibility: 10000
            },
            'sydney': {
                name: 'Sydney',
                main: { temp: 28, humidity: 45 },
                weather: [{ main: 'Clear', description: 'clear sky' }],
                wind: { speed: 5.5 },
                visibility: 10000
            }
        };
    }

    async fetchWeatherData(city) {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const cityKey = city.toLowerCase();
        const demoData = this.demoData[cityKey];
        
        if (!demoData) {
            throw new Error('City not found');
        }
        
        return demoData;
    }
}

// Initialize the dashboard
document.addEventListener('DOMContentLoaded', () => {
    // Check if API key is set (you can replace 'YOUR_API_KEY' with an actual key)
    const apiKey = 'YOUR_API_KEY';
    
    if (apiKey && apiKey !== 'YOUR_API_KEY') {
        new WeatherDashboard();
    } else {
        // Use demo mode
        new DemoWeatherDashboard();
        
        // Add demo notice
        const notice = document.createElement('div');
        notice.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: rgba(255, 255, 255, 0.9);
            padding: 12px 16px;
            border-radius: 8px;
            font-size: 14px;
            color: #4a5568;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
            z-index: 1000;
        `;
        notice.textContent = 'Demo Mode - Try: London, Tokyo, New York, Paris, Sydney';
        document.body.appendChild(notice);
        
        // Remove notice after 5 seconds
        setTimeout(() => {
            notice.style.opacity = '0';
            notice.style.transition = 'opacity 0.5s ease';
            setTimeout(() => notice.remove(), 500);
        }, 5000);
    }
});
