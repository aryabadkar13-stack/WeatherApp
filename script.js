const apiKey = "32a79404376f2de7fdc1764ed2057728";

function getWeather() {
  const city = document.getElementById("cityInput").value;

  if (city === "") {
    alert("Please enter city or country name!");
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then(response => response.json())
    .then(data => {
      document.getElementById("cityName").innerText = data.name;
      document.getElementById("temp").innerText = `🌡️ Temp: ${data.main.temp}°C`;
      document.getElementById("condition").innerText = `☁️ Weather: ${data.weather[0].description}`;
      document.getElementById("humidity").innerText = `💧 Humidity: ${data.main.humidity}%`;
      document.getElementById("wind").innerText = `🌬️ Wind: ${data.wind.speed} km/h`;
    })
    .catch(error => {
      alert("City not found!");
    });
}
