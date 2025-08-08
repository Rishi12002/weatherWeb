async function getWeatherByCity() {
  const city = document.getElementById("city-input").value.trim();
  if (!city) return alert("Please enter a city name.");
  const url = `/weather?city=${encodeURIComponent(city)}`;
  fetchWeather(url);
}

function getWeatherByLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(position => {
      const { latitude, longitude } = position.coords;
      const url = `/weather?lat=${latitude}&lon=${longitude}`;
      fetchWeather(url);
    }, () => {
      alert("Location access denied.");
    });
  } else {
    alert("Geolocation not supported.");
  }
}

async function fetchWeather(url) {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error("Weather not found.");
    const data = await res.json();
    updateWeatherCard(data);
  } catch (error) {
    alert("Error fetching weather data.");
    console.error(error);
  }
}

function updateWeatherCard(data) {
  document.getElementById("weather-card").classList.remove("hidden");
  document.getElementById("city-name").textContent = data.name;
  document.getElementById("date-time").textContent = new Date().toLocaleString();
  document.getElementById("weather-icon").src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
  const desc = data.weather[0].description;
  document.getElementById("weather-description").textContent = desc.charAt(0).toUpperCase() + desc.slice(1);
  document.getElementById("temperature").textContent = `Temperature: ${data.main.temp}°C`;
  document.getElementById("humidity").textContent = `Humidity: ${data.main.humidity}%`;
}
