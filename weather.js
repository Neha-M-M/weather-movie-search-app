const WEATHER_API_KEY = "97ed5d079e4534ced156b16b2a4750d3";

const searchWeatherBtn = document.getElementById("searchWeather");
const cityInput = document.getElementById("cityInput");
const weatherResult = document.getElementById("weatherResult");

const fetchWeather = async (city) => {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${WEATHER_API_KEY}&units=metric`;

  try {
    weatherResult.innerHTML = "<p>Loading...</p>";

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("City not found!");
    }

    const data = await response.json();

    const {
      name,
      main: { temp, humidity },
      weather
    } = data;

    weatherResult.innerHTML = `
      <div class="weather-card">
        <h2>${name}</h2>
        <p>🌡 Temperature: ${temp}°C</p>
        <p>💧 Humidity: ${humidity}%</p>
        <p>☁ Condition: ${weather[0].description}</p>
      </div>
    `;
  } catch (error) {
    weatherResult.innerHTML = `<p class="error">${error.message}</p>`;
  }
};

searchWeatherBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();

  if (city) {
    fetchWeather(city);
  }
});

cityInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    searchWeatherBtn.click();
  }
});