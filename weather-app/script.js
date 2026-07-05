const API_KEY = "23dbb7b8aeaa47198128b2cb89998d88";

async function getWeather(){

    const city =
        document.getElementById("city").value;

    const weatherDiv =
        document.getElementById("weatherData");

    try{

        const response =
            await fetch(
                `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
            );

        const data =
            await response.json();

        weatherDiv.innerHTML =

        `
        <div class="weather-card">

            <div class="left">

                <h2>
                    ${data.name},
                    ${data.sys.country}
                </h2>

                <div class="temp">
                    ${Math.round(data.main.temp)}°C
                </div>

                <div class="desc">
                    ${data.weather[0].description}
                </div>

            </div>

            <div class="right">

                <p>
                    Date:
                    ${new Date().toLocaleDateString()}
                </p>

                <p>
                    Time:
                    ${new Date().toLocaleTimeString()}
                </p>

                <p>
                    Feels Like:
                    ${Math.round(data.main.feels_like)}°C
                </p>

            </div>

        </div>

        <div class="details">

            <div class="box">
                <h3>Humidity</h3>
                <p>${data.main.humidity}%</p>
            </div>

            <div class="box">
                <h3>Wind</h3>
                <p>
                    ${(data.wind.speed*3.6).toFixed(1)}
                    km/h
                </p>
            </div>

            <div class="box">
                <h3>Pressure</h3>
                <p>
                    ${data.main.pressure}
                </p>
            </div>

            <div class="box">
                <h3>Visibility</h3>
                <p>
                    ${(data.visibility/1000)}
                    km
                </p>
            </div>

        </div>
        `;
    }

    catch(error){
        weatherDiv.innerHTML =
            "City not found";
    }
}