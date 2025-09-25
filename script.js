const apiKey = "24997ef06b3c2046645da10ce704be40"; // Replace with your API key
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherBox = document.querySelector(".weather");
const weatherIcon = document.querySelector(".weather-icon");

async function getWeather(city) {
  try {
    const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
    if (!response.ok) throw new Error("City not found");

    const data = await response.json();

    document.querySelector(".city").innerText = data.name;
    document.querySelector(".temp").innerText = Math.round(data.main.temp) + "°C";
    document.querySelector(".humidity").innerText = data.main.humidity + "%";
    document.querySelector(".wind").innerText = data.wind.speed + " km/h";

    const main = data.weather[0].main;
    let iconUrl = "";

    switch(main) {
      case "Clouds": iconUrl = "https://openweathermap.org/img/wn/03d@2x.png"; break;
      case "Clear": iconUrl = "https://openweathermap.org/img/wn/01d@2x.png"; break;
      case "Rain": iconUrl = "https://openweathermap.org/img/wn/09d@2x.png"; break;
      case "Drizzle": iconUrl = "https://openweathermap.org/img/wn/10d@2x.png"; break;
      case "Mist": iconUrl = "https://openweathermap.org/img/wn/50d@2x.png"; break;
      case "Thunderstorm": iconUrl = "https://openweathermap.org/img/wn/11d@2x.png"; break;
      case "Snow": iconUrl = "https://openweathermap.org/img/wn/13d@2x.png"; break;
      default: iconUrl = "https://openweathermap.org/img/wn/01d@2x.png";
    }

    weatherIcon.src = iconUrl;
    weatherBox.style.display = "block";
  } catch (error) {
    alert("❌ City not found. Please try again.");
    weatherBox.style.display = "none";
  }
}

searchBtn.addEventListener("click", () => {
  const city = searchBox.value.trim();
  if (city) getWeather(city);
});

searchBox.addEventListener("keypress", function (e) {
  if (e.key === "Enter") searchBtn.click();
});  