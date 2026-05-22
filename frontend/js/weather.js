function searchWeather() {
    var city = document.getElementById('city-search').value.trim();
    var userData = localStorage.getItem('user');
    var userId = userData ? JSON.parse(userData).id : null;
    var t = translations[currentLanguage];
    
    if (!city) {
        showNotification(t['city-not-found'], 'error');
        return;
    }
    
    localStorage.setItem('lastCity', city);
    showNotification(t['searching'], 'success');
    
    var langParam = currentLanguage === 'en' ? '&lang=en' : '&lang=pt';
    
    fetch('http://localhost/previsao-tempo/backend/api/weather/get_weather.php?city=' + encodeURIComponent(city) + langParam + '&user_id=' + userId)
    .then(function(res){ return res.json(); })
    .then(function(data){
        if (data.cod == 200) {
            document.getElementById('current-weather').style.display = 'block';
            
            // FORÇAR o nome que o usuário digitou
            document.getElementById('city-name').textContent = city + ', ' + data.sys.country;
            
            var locale = currentLanguage === 'en' ? 'en-US' : 'pt-BR';
            document.getElementById('date-time').textContent = new Date().toLocaleString(locale);
            document.getElementById('weather-icon').src = 'https://openweathermap.org/img/wn/' + data.weather[0].icon + '@2x.png';
            document.getElementById('weather-description').textContent = data.weather[0].description;
            document.getElementById('temperature').textContent = Math.round(data.main.temp);
            document.getElementById('feels-like').textContent = Math.round(data.main.feels_like) + '°C';
            document.getElementById('humidity').textContent = data.main.humidity + '%';
            document.getElementById('wind-speed').textContent = data.wind.speed + ' km/h';
            document.getElementById('pressure').textContent = data.main.pressure + ' hPa';
            
            // Atualizar labels
            updateWeatherLabels();
            
            // Atualizar título previsão
            var forecastH3 = document.querySelector('#forecast-preview h3');
            if (forecastH3) forecastH3.textContent = t['forecast-5days'];
            
            searchForecast(city);
            showNotification(t['city-found'], 'success');
        } else {
            showNotification(t['city-not-found'], 'error');
        }
    })
    .catch(function(){
        showNotification(t['error-connection'], 'error');
    });
}

function updateWeatherLabels() {
    var t = translations[currentLanguage];
    var detailLabels = document.querySelectorAll('.detail-label');
    if (detailLabels.length >= 4) {
        detailLabels[0].textContent = t['feels-like'];
        detailLabels[1].textContent = t['humidity'];
        detailLabels[2].textContent = t['wind'];
        detailLabels[3].textContent = t['pressure'];
    }
}

function searchForecast(city) {
    var t = translations[currentLanguage];
    var langParam = currentLanguage === 'en' ? '&lang=en' : '&lang=pt';
    var locale = currentLanguage === 'en' ? 'en-US' : 'pt-BR';
    
    fetch('http://localhost/previsao-tempo/backend/api/weather/get_forecast.php?city=' + encodeURIComponent(city) + langParam)
    .then(function(res){ return res.json(); })
    .then(function(data){
        if (data.list) {
            document.getElementById('forecast-preview').style.display = 'block';
            var container = document.getElementById('forecast-cards');
            container.innerHTML = '';
            
            var forecasts = data.list.filter(function(item, index){ return index % 8 === 0; }).slice(0, 5);
            
            forecasts.forEach(function(f){
                var date = new Date(f.dt * 1000);
                var card = document.createElement('div');
                card.className = 'forecast-card';
                card.innerHTML = '<h4 style="color:#2c3e50;">' + date.toLocaleDateString(locale, { weekday: 'short', day: 'numeric' }) + '</h4>' +
                    '<img src="https://openweathermap.org/img/wn/' + f.weather[0].icon + '@2x.png" alt="Weather">' +
                    '<h3 style="color:#2c3e50;">' + Math.round(f.main.temp) + '°C</h3>' +
                    '<p style="color:#2c3e50;">' + f.weather[0].description + '</p>' +
                    '<small style="color:#6c757d;">' + t['humidity-label'] + ': ' + f.main.humidity + '%</small>';
                container.appendChild(card);
            });
        }
    });
}

function addToFavorites() {
    var t = translations[currentLanguage];
    
    if (!currentUser) {
        showNotification(t['login-required'], 'error');
        return;
    }
    
    var cityName = document.getElementById('city-search').value.trim() || localStorage.getItem('lastCity');
    
    if (!cityName || cityName === '--') {
        showNotification(t['search-first'], 'error');
        return;
    }
    
    var favs = JSON.parse(localStorage.getItem('favorites') || '[]');
    
    if (favs.indexOf(cityName) !== -1) {
        showNotification(t['already-favorite'], 'error');
        return;
    }
    
    favs.push(cityName);
    localStorage.setItem('favorites', JSON.stringify(favs));
    showNotification(cityName + ' ' + t['add-favorite'], 'success');
}