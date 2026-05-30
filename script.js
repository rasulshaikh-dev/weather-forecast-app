
const API_KEY = "91e56bfbe407acd7597d179ec4b29a79"; //API KEY 

const input = document.getElementById("cityInput");
const btn = document.getElementById("searchBtn");

const error = document.getElementById("error");
const loading = document.getElementById("loading");
const box = document.getElementById("weatherBox");

btn.onclick = search;
input.addEventListener("keypress", e => e.key === "Enter" && search());

function search() {
  const city = input.value.trim();

  if (!city) {
    showError("Please enter a city");
    return;
  }

  fetchWeather(city);
}

async function fetchWeather(city) {
  setLoading(true);

  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    );

    if (!res.ok) throw new Error("City not found");

    const data = await res.json();
    showWeather(data);

  } catch (err) {
    showError(err.message);
  }

  setLoading(false);
}

function showWeather(data) {
  error.classList.add("hidden");
  box.classList.remove("hidden");

  document.getElementById("city").innerText = data.name;
  document.getElementById("temp").innerText = Math.round(data.main.temp) + "°C";
  document.getElementById("desc").innerText = data.weather[0].description;
  document.getElementById("humidity").innerText = data.main.humidity + "%";
  document.getElementById("wind").innerText = data.wind.speed + " m/s";

  const type = data.weather[0].main.toLowerCase();

  const icons = {
    clear: "☀️",
    clouds: "☁️",
    rain: "🌧️",
    snow: "❄️"
  };

  document.getElementById("icon").innerText = icons[type] || "🌤️";

  input.blur();
}

function showError(msg) {
  error.innerText = msg;
  error.classList.remove("hidden");
  box.classList.add("hidden");

  input.classList.add("shake");
  setTimeout(() => input.classList.remove("shake"), 300);
}

function setLoading(state) {
  loading.classList.toggle("hidden", !state);
  btn.innerText = state ? "Loading..." : "Search";
  btn.disabled = state;
}