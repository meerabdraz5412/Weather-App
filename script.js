const apiKey = "b9ecfe2522a47fd7cec19de0a62911a4";
let chart;

function getWeather() {
    const city = document.getElementById("cityInput").value;
    const country = document.getElementById("countryInput").value;

    if (!city || !country) {
        alert("Please enter city and country code");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city},${country}&appid=${apiKey}&units=metric`;

    fetch(url)
        .then(res => res.json())
        .then(data => {

            if (data.cod !== 200) {
                document.getElementById("weatherResult").innerHTML =
                    "❌ Error: " + data.message;
                return;
            }

            document.getElementById("weatherResult").innerHTML = `
                <h3>${data.name}, ${data.sys.country}</h3>
                <p>🌡 Temp: ${data.main.temp} °C</p>
                <p>☁ Weather: ${data.weather[0].description}</p>
                <p>💧 Humidity: ${data.main.humidity}%</p>
                <p>💨 Wind: ${data.wind.speed} m/s</p>
            `;

            showGraph(data);
        });
}

function showGraph(data) {
    const ctx = document.getElementById("weatherChart");

    const temps = [
        data.main.temp_min,
        data.main.temp,
        data.main.temp_max
    ];

    if (chart) chart.destroy();

    chart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Min Temp', 'Current Temp', 'Max Temp'],
            datasets: [{
                label: 'Temperature (°C)',
                data: temps,
                borderWidth: 2
            }]
        }
    });
}


