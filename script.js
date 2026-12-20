const sampleWeather = {
    current: {
        city: "Port Harcourt",
        temperature: 29,
        condition: "sunny",
        humidity: 75,
        windSpeed: 12
    },

    daily: [
        { date: "2026-12-20", temperature: 30, condition: "sunny" },
        { date: "2026-12-21", temperature: 28, condition: "cloudy" },
        { date: "2026-12-22", temperature: 27, condition: "rain" },
        { date: "2026-12-23", temperature: 29, condition: "sunny" },
        { date: "2026-12-24", temperature: 31, condition: "partly cloudy" },
        { date: "2026-12-25", temperature: 28, condition: "rain" },
        { date: "2026-12-26", temperature: 30, condition: "sunny" }
    ]
};

function renderCurrent(data) {
    document.querySelector("#city").textContent = data.city;
    document.querySelector("#temperature").textContent = `${data.temperature}°C`;
    document.querySelector("#condition").textContent = data.condition;
    document.querySelector("#humidity").textContent = `${data.humidity}%`;
    document.querySelector("#windSpeed").textContent = `${data.windSpeed} km/h`;
}

renderCurrent(sampleWeather.current);

function getWeatherEmoji(condition) {
    const emojis = {
        sunny: "☀️",
        cloudy: "☁️",
        rain: "🌧️",
        "partly cloudy": "⛅"
    };

    return emojis[condition.toLowerCase()] || "🌤️";
}

function renderForecast(days) {
    const forecastContainer = document.querySelector("#forecast");

    forecastContainer.innerHTML = days.map(day => `
        <div class="forecast-card">
            <h3>${new Date(day.date).toLocaleDateString('en-IN', { weekday: 'short' })}</h3>
            <p>${getWeatherEmoji(day.condition)}</p>
            <p>${day.temperature}°C</p>
            <p>${day.condition}</p>
        </div>
    `).join("");
}

renderForecast(sampleWeather.daily);