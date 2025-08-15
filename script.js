const chaveAPI = 'dc5d47c4e45c43eebbe113113252907';
const campoCidade = document.getElementById('city-input');
const botaoBuscar = document.getElementById('search-btn');
const containerClima = document.getElementById('weather-result');
const avisoErro = document.getElementById('error-message');

async function buscarPrevisao(cidade) {
    avisoErro.classList.add('hidden');
    containerClima.classList.add('hidden');

    const endpoint = `https://api.weatherapi.com/v1/current.json?key=${chaveAPI}&q=${cidade}&lang=pt&aqi=no`;

    try {
        const resposta = await fetch(endpoint);

        if (!resposta.ok) {
            throw new Error('Erro ao obter dados');
        }

        const dados = await resposta.json();
        exibirPrevisao(dados);

    } catch (e) {
        avisoErro.classList.remove('hidden');
        containerClima.classList.add('hidden');
    }
}

function exibirPrevisao(info) {
    const { location, current } = info;

    containerClima.classList.remove('hidden');
    containerClima.innerHTML = `
        <h2 id="city-name">${location.name}, ${location.region} (${location.country})</h2>
        <p id="local-time" class="local-time">Horário local: ${location.localtime}</p>

        <div class="weather-main">
            <img id="weather-icon" src="${current.condition.icon}" alt="Ícone do tempo">
            <p id="temperature">${current.temp_c} °C</p>
        </div>
        <p id="condition">${current.condition.text}</p>

        <div class="weather-details">
            <div class="detail-item">
                <span>Sensação</span>
                <strong id="feels-like">${current.feelslike_c} °C</strong>
            </div>
            <div class="detail-item">
                <span>Umidade</span>
                <strong id="humidity">${current.humidity} %</strong>
            </div>
            <div class="detail-item">
                <span>Vento</span>
                <strong id="wind-speed">${current.wind_kph} km/h</strong>
            </div>
            <div class="detail-item">
                <span>Pressão</span>
                <strong id="pressure">${current.pressure_mb} hPa</strong>
            </div>
            <div class="detail-item">
                <span>Visibilidade</span>
                <strong id="visibility">${current.vis_km} km</strong>
            </div>
            <div class="detail-item">
                <span>Índice UV</span>
                <strong id="uv-index">${current.uv}</strong>
            </div>
        </div>
    `;
}

botaoBuscar.addEventListener('click', () => {
    const nomeCidade = campoCidade.value.trim().toLowerCase();

    if (nomeCidade) {
        buscarPrevisao(nomeCidade);
    }
});
