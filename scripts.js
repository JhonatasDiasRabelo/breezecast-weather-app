document.querySelector('#search').addEventListener('submit', async(event) => {
    event.preventDefault();

    const cityName = document.querySelector('#city-name').value.trim();

    if (!cityName) {
        document.querySelector('#weather').classList.remove('show');
        return showAlert("Você precisa digitar uma cidade");
    }

    const apiKey = '849c59fb9e3dc3297520b03bb061e759';
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(cityName)}&appid=${apiKey}&units=metric&lang=pt_br`;

    try {
        const results = await fetch(apiUrl);
        const json = await results.json();

        if (json.cod == 200) {
            showInfo({
                city: json.name,
                country: json.sys.country,
                temp: json.main.temp,
                tempMx: json.main.temp_max,
                tempMn: json.main.temp_min,
                description: json.weather[0].description,
                tempIcon: json.weather[0].icon,
                windSpeed: json.wind.speed,
                umidity: json.main.humidity,
            });
        } else {
            document.querySelector('#weather').classList.remove('show');
            showAlert(`
                Não foi possível localizar...
                <img src="img/erro.svg" alt="Cidade não encontrada"/>
            `);
        }
    } catch (error) {
        document.querySelector('#weather').classList.remove('show');
        showAlert(`
            Erro ao buscar dados...
            <img src="img/erro.svg" alt="Erro na requisição"/>
        `);
    }
});

function showInfo(json) {
    showAlert('');

    document.querySelector("#weather").classList.add('show');

    document.querySelector("#title").innerHTML = `${json.city}, ${json.country}`;

    document.querySelector("#temp-value").innerHTML = `${json.temp.toFixed(1).toString().replace('.', ',')} <sup>°</sup>`;

    document.querySelector("#temp-description").innerHTML = `${json.description}`;

    const tempImg = document.querySelector("#temp-img");
    tempImg.setAttribute('src', `https://openweathermap.org/img/wn/${json.tempIcon}@2x.png`);
    tempImg.setAttribute('alt', json.description);

    document.querySelector("#temp-max").innerHTML = `${json.tempMx.toFixed(1).toString().replace('.', ',')} <sup>°</sup>`;
    document.querySelector("#temp-min").innerHTML = `${json.tempMn.toFixed(1).toString().replace('.', ',')} <sup>°</sup>`;

    document.querySelector("#umidity").innerHTML = `${json.umidity}%`;
    document.querySelector("#wind").innerHTML = `${json.windSpeed.toFixed(1)}Km/h`;
}

function showAlert(msg) {
    document.querySelector('#alert').innerHTML = msg;
}