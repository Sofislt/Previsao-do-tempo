const cityInput = document.getElementById('city-input');
const searchButton = document.getElementById('search-btn');
const searchCardContainer = document.getElementById('search-container');
const apiKey = '5f9afbefb1a7499d85d103940251208';
const weatherCard = document.getElementById('weather-card');
const errorCard = document.getElementById('error-message');

async function fetchCity(cityName) {
    try {
        const city = cityName.toLowerCase().trim();
        const response = await fetch(`https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=no&lang=pt`);

        if (!response.ok) { 
            throw new Error(`Cidade '${cityName}' não encontrada!`);
        }

        const data = await response.json();
        renderWeatherCard(data);

    }
    catch(error) {
        errorCard.classList.remove('hidden');
    }
}

function renderWeatherCard(cityData) {
    const resultadoTempo = `
        <h2 id="city-name">${cityData.location.name}, ${cityData.location.country}</h2>
        <p id="local-time" class="local-time">Horário Local: ${cityData.location.localtime}</p>

        <div class="weather-main">
            <img id="weather-icon" src="${cityData.current.condition.icon}" alt="Ícone do tempo">
            <p id="temperature">${cityData.current.temp_c}°C</p>
        </div>
        <p id="condition">${cityData.current.condition.text}</p>

        <div class="weather-details">
            <div class="detail-item">
                <span>Sensação</span>
                <strong id="feels-like">${cityData.current.feelslike_c}°</strong>
            </div>
            <div class="detail-item">
                <span>Umidade</span>
                <strong id="humidity">${cityData.current.humidity}%</strong>
            </div>
            <div class="detail-item">
                <span>Vento</span>
                <strong id="wind-speed">${cityData.current.wind_kph} km/h</strong>
            </div>
            <div class="detail-item">
                <span>Pressão</span>
                <strong id="pressure">'${cityData.current.pressure_mb} mb</strong>
            </div>
            <div class="detail-item">
                <span>Visibilidade</span>
                <strong id="visibility">${cityData.current.vis_km} km'</strong>
            </div>
            <div class="detail-item">
                <span>Índice UV</span>
                <strong id="uv-index">${cityData.current.uv}</strong>
            </div>
        </div>
    `;
    weatherCard.innerHTML = resultadoTempo;
    weatherCard.classList.remove('hidden');
}

searchButton.addEventListener('click', function(){
    const city = cityInput.value.trim();

    if(city){
        fetchCity(city);
    }
})