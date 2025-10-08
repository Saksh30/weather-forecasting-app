const apiKey = "YOUR_API_KEY"; // Replace with your OpenWeatherMap API key

// List of cities to choose from
const cities = ["pune", "loni", "nashik", "Delhi", "goa", "kokan"];

// Create city buttons dynamically
const container = document.querySelector(".container");

const buttonContainer = document.createElement("div");
buttonContainer.style.display = "flex";
buttonContainer.style.justifyContent = "center";
buttonContainer.style.gap = "10px";
buttonContainer.style.flexWrap = "wrap";
buttonContainer.style.marginBottom = "20px";

cities.forEach(city => {
  const btn = document.createElement("button");
  btn.textContent = city;
  btn.style.padding = "8px 15px";
  btn.style.borderRadius = "6px";
  btn.style.border = "none";
  btn.style.cursor = "pointer";
  btn.style.background = "linear-gradient(to right, #ff416c, #ff4b2b)";
  btn.style.color = "white";
  btn.style.fontWeight = "600";
  btn.addEventListener("click", () => getWeather(city));
  btn.addEventListener("mouseenter", () => btn.style.opacity = "0.8");
  btn.addEventListener("mouseleave", () => btn.style.opacity = "1");
  buttonContainer.appendChild(btn);
});

container.insertBefore(buttonContainer, container.querySelector(".search-box"));

// Format unix time + timezone offset to local time string
function formatTime(unixUTC, timezoneOffset) {
  const localTime = new Date((unixUTC + timezoneOffset) * 1000);
  return localTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

async function getWeather(city) {
  const weatherResult = document.getElementById("weatherResult");
  weatherResult.innerHTML = "Loading...";
  weatherResult.classList.remove("hidden");

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("City not found");

    const data = await response.json();
    const icon = data.weather[0].icon;
    const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;

    const currentTime = formatTime(data.dt, data.timezone);

    const weatherHTML = `
      <h2>${data.name}, ${data.sys.country}</h2>
      <p class="time">🕒 Local Time: ${currentTime}</p>
      <img src="${iconUrl}" alt="${data.weather[0].description}" />
      <p><strong>${data.weather[0].main}</strong> - ${data.weather[0].description}</p>
      <p>🌡️ Temperature: ${data.main.temp} °C</p>
      <p>💧 Humidity: ${data.main.humidity}%</p>
      <p>💨 Wind Speed: ${data.wind.speed} m/s</p>
    `;
    weatherResult.innerHTML = weatherHTML;
  } catch (error) {
    weatherResult.innerHTML = `<p style="color: #ffdddd; font-weight: bold;">${error.message}</p>`;
  }
}
