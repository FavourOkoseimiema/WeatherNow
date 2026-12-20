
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

// Temperature unit
let unit = "C";

function toFahrenheit(c) {
    return Math.round((c * 9 / 5) + 32);
}

function convertTemperature(c) {
    return unit === "C" ? `${c}°C` : `${toFahrenheit(c)}°F`;
}

// Weather emoji
function getWeatherEmoji(condition) {
    const emojis = {
        sunny: "☀️",
        cloudy: "☁️",
        rain: "🌧️",
        "partly cloudy": "⛅"
    };

    return emojis[condition.toLowerCase()] || "🌤️";
}

// Render current weather
function renderCurrent(data) {
    document.querySelector("#city").textContent = data.city;
    document.querySelector("#temperature").textContent =
        convertTemperature(data.temperature);
    document.querySelector("#condition").textContent = data.condition;
    document.querySelector("#humidity").textContent = `${data.humidity}%`;
    document.querySelector("#windSpeed").textContent = `${data.windSpeed} km/h`;
    document.querySelector("#weather-icon").textContent =
        getWeatherEmoji(data.condition);
}

// Render forecast
function renderForecast(days) {
    const forecastContainer = document.querySelector("#forecast");

    forecastContainer.innerHTML = days.map(day => `
        <article class="forecast-card">
            <h3 class="forecast-day">
                ${new Date(day.date).toLocaleDateString("en-IN", {
                    weekday: "short",
                    timeZone: "UTC"
                })}
            </h3>

            <span class="forecast-icon">
                ${getWeatherEmoji(day.condition)}
            </span>

            <p class="forecast-temp">
                ${convertTemperature(day.temperature)}
            </p>

            <p>${day.condition}</p>
        </article>
    `).join("");
}

// Initial rendering
renderCurrent(sampleWeather.current);
renderForecast(sampleWeather.daily);

// Celsius / Fahrenheit toggle
document.querySelector("#unitToggle").addEventListener("click", function () {
    unit = unit === "C" ? "F" : "C";

    this.textContent = unit === "C" ? "Switch to °F" : "Switch to °C";

    renderCurrent(sampleWeather.current);
    renderForecast(sampleWeather.daily);
});


// Search form
const searchForm = document.querySelector("#search-form");
const cityInput = document.querySelector("#city-search");
const searchMessage = document.querySelector("#search-message");

searchForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const cityName = cityInput.value.trim();

    if (cityName === "") {
        searchMessage.textContent = "Please enter a city name.";
        return;
    }

    sampleWeather.current.city = cityName;

    renderCurrent(sampleWeather.current);

    searchMessage.textContent = `Showing sample weather for ${cityName}.`;

    cityInput.value = "";
});