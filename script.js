// DOM Elements
const elements = {
    loading: document.getElementById('loading'),
    error: document.getElementById('error'),
    errorMessage: document.getElementById('errorMessage'),
    weatherContent: document.getElementById('weatherContent'),
    searchInput: document.getElementById('searchInput'),
    searchBtn: document.getElementById('searchBtn'),
    retryBtn: document.getElementById('retryBtn'),
    cityName: document.getElementById('cityName'),
    currentCondition: document.getElementById('currentCondition'),
    currentDate: document.getElementById('currentDate'),
    currentTemp: document.getElementById('currentTemp'),
    currentIcon: document.getElementById('currentIcon'),
    feelsLike: document.getElementById('feelsLike'),
    humidity: document.getElementById('humidity'),
    windSpeed: document.getElementById('windSpeed'),
    forecastCards: document.getElementById('forecastCards'),
    weatherSummary: document.getElementById('weatherSummary'),
    whatToWear: document.getElementById('whatToWear'),
    activitySuggestions: document.getElementById('activitySuggestions'),
    lastUpdated: document.getElementById('lastUpdated')
};

// Weather condition to icon mapping
const weatherIcons = {
    'clear': 'fas fa-sun',
    'clouds': 'fas fa-cloud',
    'rain': 'fas fa-cloud-rain',
    'drizzle': 'fas fa-cloud-drizzle',
    'thunderstorm': 'fas fa-bolt',
    'snow': 'fas fa-snowflake',
    'mist': 'fas fa-smog',
    'smoke': 'fas fa-smog',
    'haze': 'fas fa-sun-haze',
    'dust': 'fas fa-wind',
    'fog': 'fas fa-cloud-fog'
};

// Background gradients based on weather condition
const backgrounds = {
    'clear': 'linear-gradient(to bottom right, #4da0ff, #a5b4fc, #38bdf8)',
    'clouds': 'linear-gradient(to bottom right, #6b7280, #4b5563, #374151)',
    'rain': 'linear-gradient(to bottom right, #475569, #334155, #1e293b)',
    'drizzle': 'linear-gradient(to bottom right, #64748b, #475569, #334155)',
    'thunderstorm': 'linear-gradient(to bottom right, #3730a3, #312e81, #1e1b4b)',
    'snow': 'linear-gradient(to bottom right, #a5f3fc, #67e8f9, #22d3ee)',
    'mist': 'linear-gradient(to bottom right, #94a3b8, #64748b, #475569)',
    'smoke': 'linear-gradient(to bottom right, #94a3b8, #64748b, #475569)',
    'haze': 'linear-gradient(to bottom right, #fbbf24, #f59e0b, #d97706)',
    'dust': 'linear-gradient(to bottom right, #fbbf24, #f59e0b, #d97706)',
    'fog': 'linear-gradient(to bottom right, #94a3b8, #64748b, #475569)',
    'default': 'linear-gradient(to bottom right, #1e3a8a, #0f172a)'
};

// Predefined weather data for major cities
const cityWeatherData = {
    'tokyo': {
        condition: 'partly cloudy',
        temperature: 24,
        feelsLike: 25,
        humidity: 65,
        windSpeed: 12,
        forecast: [
            { day: 'Mon', condition: 'clouds', high: 23, low: 18 },
            { day: 'Tue', condition: 'rain', high: 20, low: 16 },
            { day: 'Wed', condition: 'rain', high: 19, low: 15 },
            { day: 'Thu', condition: 'clouds', high: 22, low: 17 },
            { day: 'Fri', condition: 'clear', high: 25, low: 19 }
        ]
    },
    'new york': {
        condition: 'clear',
        temperature: 22,
        feelsLike: 23,
        humidity: 55,
        windSpeed: 10,
        forecast: [
            { day: 'Mon', condition: 'clear', high: 24, low: 17 },
            { day: 'Tue', condition: 'clouds', high: 21, low: 16 },
            { day: 'Wed', condition: 'rain', high: 18, low: 14 },
            { day: 'Thu', condition: 'clouds', high: 20, low: 15 },
            { day: 'Fri', condition: 'clear', high: 23, low: 16 }
        ]
    },
    'london': {
        condition: 'rain',
        temperature: 15,
        feelsLike: 14,
        humidity: 78,
        windSpeed: 16,
        forecast: [
            { day: 'Mon', condition: 'rain', high: 16, low: 11 },
            { day: 'Tue', condition: 'clouds', high: 17, low: 12 },
            { day: 'Wed', condition: 'drizzle', high: 15, low: 10 },
            { day: 'Thu', condition: 'clouds', high: 18, low: 13 },
            { day: 'Fri', condition: 'clear', high: 20, low: 14 }
        ]
    },
    'paris': {
        condition: 'clouds',
        temperature: 20,
        feelsLike: 19,
        humidity: 62,
        windSpeed: 11,
        forecast: [
            { day: 'Mon', condition: 'clouds', high: 21, low: 15 },
            { day: 'Tue', condition: 'clear', high: 23, low: 16 },
            { day: 'Wed', condition: 'clear', high: 25, low: 17 },
            { day: 'Thu', condition: 'clouds', high: 22, low: 16 },
            { day: 'Fri', condition: 'rain', high: 19, low: 14 }
        ]
    },
    'sydney': {
        condition: 'clear',
        temperature: 28,
        feelsLike: 29,
        humidity: 45,
        windSpeed: 8,
        forecast: [
            { day: 'Mon', condition: 'clear', high: 30, low: 22 },
            { day: 'Tue', condition: 'clear', high: 31, low: 23 },
            { day: 'Wed', condition: 'clouds', high: 29, low: 21 },
            { day: 'Thu', condition: 'clouds', high: 27, low: 20 },
            { day: 'Fri', condition: 'rain', high: 25, low: 19 }
        ]
    },
    'dubai': {
        condition: 'clear',
        temperature: 38,
        feelsLike: 40,
        humidity: 25,
        windSpeed: 5,
        forecast: [
            { day: 'Mon', condition: 'clear', high: 39, low: 30 },
            { day: 'Tue', condition: 'clear', high: 40, low: 31 },
            { day: 'Wed', condition: 'clear', high: 41, low: 32 },
            { day: 'Thu', condition: 'clear', high: 39, low: 30 },
            { day: 'Fri', condition: 'clear', high: 38, low: 29 }
        ]
    },
    'moscow': {
        condition: 'snow',
        temperature: -5,
        feelsLike: -8,
        humidity: 85,
        windSpeed: 12,
        forecast: [
            { day: 'Mon', condition: 'snow', high: -4, low: -9 },
            { day: 'Tue', condition: 'clouds', high: -3, low: -8 },
            { day: 'Wed', condition: 'snow', high: -5, low: -10 },
            { day: 'Thu', condition: 'clear', high: -2, low: -7 },
            { day: 'Fri', condition: 'clouds', high: -1, low: -6 }
        ]
    }
};

// Initialize the app
function init() {
    // Set current date
    setCurrentDate();
    
    // Set up event listeners
    elements.searchBtn.addEventListener('click', handleSearch);
    elements.searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSearch();
    });
    elements.retryBtn.addEventListener('click', () => fetchWeather('Tokyo'));
    
    // Load initial weather data
    fetchWeather('Tokyo');
}

// Handle city search
function handleSearch() {
    const city = elements.searchInput.value.trim();
    if (city) {
        fetchWeather(city);
    }
}

// Set current date
function setCurrentDate() {
    const now = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    elements.currentDate.textContent = now.toLocaleDateString('en-US', options);
}

// Fetch weather data - using predefined data
async function fetchWeather(city) {
    showLoading();
    hideError();
    hideWeatherContent();

    try {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Get predefined data or generate realistic data
        const cityKey = city.toLowerCase();
        let weatherData;
        
        if (cityWeatherData[cityKey]) {
            weatherData = cityWeatherData[cityKey];
            weatherData.city = city;
        } else {
            // Generate realistic data for unknown cities
            weatherData = generateRealisticWeatherData(city);
        }
        
        updateUI(weatherData);
        elements.lastUpdated.textContent = new Date().toLocaleTimeString();
        
    } catch (error) {
        showError('Failed to fetch weather data. Please check the city name and try again.');
        console.error('Error fetching weather:', error);
    }
}

// Generate realistic weather data for unknown cities
function generateRealisticWeatherData(city) {
    // Get a condition based on the city name (for consistent results)
    const conditionSeed = city.toLowerCase().charCodeAt(0) % 5;
    const conditions = ['clear', 'clouds', 'rain', 'thunderstorm', 'snow'];
    const condition = conditions[conditionSeed];
    
    // Generate realistic temperatures based on condition and season
    const month = new Date().getMonth();
    const isWinter = month >= 11 || month <= 2;
    const isSummer = month >= 5 && month <= 8;
    
    let baseTemp;
    if (isWinter) baseTemp = condition === 'snow' ? -5 : 5;
    else if (isSummer) baseTemp = condition === 'clear' ? 30 : 25;
    else baseTemp = condition === 'clear' ? 20 : 15;
    
    const tempVariation = Math.random() * 10 - 5; // -5 to +5 variation
    const temperature = Math.round(baseTemp + tempVariation);
    
    // Generate forecast data
    const forecast = [];
    for (let i = 1; i <= 5; i++) {
        const date = new Date();
        date.setDate(date.getDate() + i);
        
        const forecastConditionSeed = (conditionSeed + i) % 5;
        const forecastCondition = conditions[forecastConditionSeed];
        
        const forecastTempVariation = Math.random() * 8 - 4;
        const forecastTemp = Math.round(baseTemp + forecastTempVariation);
        
        forecast.push({
            day: date.toLocaleDateString('en-US', { weekday: 'short' }),
            condition: forecastCondition,
            high: forecastTemp + 3,
            low: forecastTemp - 3
        });
    }
    
    return {
        city: city,
        condition: condition,
        temperature: temperature,
        feelsLike: temperature + (condition === 'rain' ? -2 : condition === 'clear' ? 2 : 0),
        humidity: condition === 'rain' ? 80 : condition === 'clear' ? 40 : 60,
        windSpeed: Math.round(5 + Math.random() * 20),
        forecast: forecast
    };
}

// Update UI with weather data
function updateUI(data) {
    // Update current weather
    elements.cityName.textContent = data.city;
    elements.currentCondition.textContent = data.condition.charAt(0).toUpperCase() + data.condition.slice(1);
    elements.currentTemp.textContent = `${data.temperature}°C`;
    elements.feelsLike.textContent = `${data.feelsLike}°C`;
    elements.humidity.textContent = `${data.humidity}%`;
    elements.windSpeed.textContent = `${data.windSpeed} km/h`;
    
    // Update weather icon
    const iconClass = weatherIcons[data.condition] || weatherIcons['clouds'];
    elements.currentIcon.innerHTML = `<i class="${iconClass}"></i>`;
    
    // Update background based on condition
    document.body.style.background = backgrounds[data.condition] || backgrounds['default'];
    
    // Update forecast
    updateForecast(data.forecast);
    
    // Update insights based on weather
    updateInsights(data);
    
    // Show weather content
    hideLoading();
    showWeatherContent();
}

// Update forecast section
function updateForecast(forecast) {
    elements.forecastCards.innerHTML = '';
    
    forecast.forEach(day => {
        const iconClass = weatherIcons[day.condition] || weatherIcons['clouds'];
        
        const forecastCard = document.createElement('div');
        forecastCard.className = 'forecast-card';
        forecastCard.innerHTML = `
            <div class="forecast-day">${day.day}</div>
            <div class="forecast-icon"><i class="${iconClass}"></i></div>
            <div class="forecast-temp">
                <span class="forecast-high">${day.high}°</span>
                <span class="forecast-low">${day.low}°</span>
            </div>
        `;
        
        elements.forecastCards.appendChild(forecastCard);
    });
}

// Update insights based on weather data
function updateInsights(data) {
    // Weather summary
    let summary = `Expect ${data.condition} conditions in ${data.city} with temperatures around ${data.temperature}°C. `;
    if (data.condition === 'clear') {
        summary += "Perfect weather for outdoor activities with plenty of sunshine.";
    } else if (data.condition === 'rain' || data.condition === 'drizzle') {
        summary += "Don't forget your umbrella as there's a chance of precipitation throughout the day.";
    } else if (data.condition === 'clouds') {
        summary += "Partly cloudy skies with intermittent sunshine expected.";
    } else if (data.condition === 'thunderstorm') {
        summary += "Stay indoors if possible as thunderstorms are expected with potential for heavy rain.";
    } else if (data.condition === 'snow') {
        summary += "Cold conditions with snowfall expected. Dress warmly and be cautious on roads.";
    }
    
    elements.weatherSummary.textContent = summary;
    
    // What to wear
    let wearAdvice = "";
    if (data.temperature > 25) {
        wearAdvice = "Light clothing is recommended. Consider a hat and sunglasses for sun protection.";
    } else if (data.temperature > 15) {
        wearAdvice = "A light jacket or sweater would be comfortable. Dress in layers for changing conditions.";
    } else if (data.temperature > 5) {
        wearAdvice = "Wear a warm jacket. Consider a scarf and gloves for the cooler temperatures.";
    } else {
        wearAdvice = "Dress in warm layers with a heavy coat. Don't forget a hat, scarf, and gloves.";
    }
    
    if (data.condition === 'rain' || data.condition === 'drizzle') {
        wearAdvice += " Waterproof jacket and shoes are recommended.";
    }
    
    elements.whatToWear.textContent = wearAdvice;
    
    // Activity suggestions
    let activities = "";
    if (data.condition === 'clear') {
        activities = "Perfect day for outdoor activities like hiking, cycling, or a picnic in the park.";
    } else if (data.condition === 'clouds') {
        activities = "Good conditions for outdoor activities. Consider a walk in nature or visiting outdoor markets.";
    } else if (data.condition === 'rain' || data.condition === 'drizzle') {
        activities = "Indoor activities are recommended today. Consider visiting museums, cafes, or indoor sports facilities.";
    } else if (data.condition === 'thunderstorm') {
        activities = "Stay indoors today. Perfect time for reading, watching movies, or indoor hobbies.";
    } else if (data.condition === 'snow') {
        activities = "Great for winter sports if available. Otherwise, indoor activities are recommended.";
    }
    
    if (data.temperature > 20) {
        activities += " Evening outdoor dining would be pleasant.";
    } else if (data.temperature < 10) {
        activities += " Warm indoor venues like cafes or restaurants would be comfortable.";
    }
    
    elements.activitySuggestions.textContent = activities;
}

// UI state management functions
function showLoading() {
    elements.loading.style.display = 'flex';
}

function hideLoading() {
    elements.loading.style.display = 'none';
}

function showError(message) {
    elements.errorMessage.textContent = message;
    elements.error.style.display = 'block';
    hideLoading();
}

function hideError() {
    elements.error.style.display = 'none';
}

function showWeatherContent() {
    elements.weatherContent.style.display = 'block';
}

function hideWeatherContent() {
    elements.weatherContent.style.display = 'none';
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', init);