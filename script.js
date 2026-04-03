async function getWeather() {
  let city = document.getElementById("cityInput").value;

  let response = await fetch(
  `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=5ce88b17fb054b1a68782a2abc384793&units=metric`
);

  let data = await response.json();

  console.log(data); // helps debugging

  if (data.cod !== 200) {
    document.getElementById("weatherResult").innerHTML = "City not found!";
    return;
  }

  document.getElementById("weatherResult").innerHTML =
    `<h2>${data.name}</h2>
     <p>Temperature: ${data.main.temp}°C</p>
     <p>Weather: ${data.weather[0].description}</p>`;
}