async function getWeatherData(location) {
    const apiKey = '24caa25dc7aa406b96063251251208'
    const url = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${location}&aqi=no`;

    try {
        // fetch data (promise object) from the API
        const response = await fetch(url);

        // throw error if response is not right
        if (!response.ok) {
            throw new Error('Weather data not available');
        }

        // parse the response into JSON format
        const data = await response.json();

        // build the weather information onto HTML
        const weatherDiv = document.getElementById('weather');
        weatherDiv.innerHTML = `
            <h2>Weather in ${data.location.name}, ${data.location.region}, ${data.location.country}</h2>
            <p>Temperature: ${data.current.temp_c}°C</p>
            <p>Condition: ${data.current.condition.text}</p>
            <img src="https:${data.current.condition.icon}" alt="${data.current.condition.text}" />
            <p>Humidity: ${data.current.humidity}%</p>
            <p>Wind Speed: ${data.current.wind_kph} kph</p>
        `;

    } catch (error) {
        console.error('Error fetching weather data:', error);
        document.getElementById('weather').innerHTML = `<p style="color:red;">${error.message}</p>`;
    }
}

document.getElementById('weatherForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const location = document.getElementById('location').value.trim();

    if (!location) {
        alert('Please try again');
        return;
    }

    getWeatherData(location);
})