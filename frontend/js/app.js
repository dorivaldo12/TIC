var currentUser = null;
var currentLanguage = 'pt';
var isDarkMode = false;

document.addEventListener('DOMContentLoaded', function() {
    checkLoginStatus();
    
    var savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        isDarkMode = true;
        document.body.setAttribute('data-theme', 'dark');
        var icon = document.querySelector('.theme-toggle i');
        if (icon) icon.className = 'fas fa-sun';
    }
    
    loadTranslations();
    
    window.onclick = function(event) {
        var modal = document.getElementById('auth-modal');
        if (event.target == modal) {
            closeAuthModal();
        }
    };
});

function toggleTheme() {
    isDarkMode = !isDarkMode;
    var theme = isDarkMode ? 'dark' : 'light';
    document.body.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    var icon = document.querySelector('.theme-toggle i');
    if (icon) icon.className = isDarkMode ? 'fas fa-sun' : 'fas fa-moon';
}

function navigateTo(page) {
    document.querySelectorAll('.page').forEach(function(p) {
        p.classList.remove('active');
    });
    
    var pageElement = document.getElementById(page + '-page');
    if (pageElement) {
        pageElement.classList.add('active');
    }
    
    document.querySelectorAll('.nav-link').forEach(function(link) {
        link.classList.remove('active');
    });
    
    var links = document.querySelectorAll('.nav-link');
    links.forEach(function(link) {
        var onclick = link.getAttribute('onclick');
        if (onclick && onclick.indexOf("'" + page + "'") !== -1) {
            link.classList.add('active');
        }
    });
    
    if (page === 'favorites') {
        loadFavorites();
    } else if (page === 'forecast') {
        loadDetailedForecast();
    }
}

function toggleMobileMenu() {
    var menu = document.getElementById('nav-menu');
    if (menu) menu.classList.toggle('active');
}

function toggleUserMenu(event) {
    event.stopPropagation();
    var dropdown = document.getElementById('user-dropdown');
    if (dropdown) {
        dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block';
    }
    // Atualizar menu sempre que abrir
    updateUserMenu();
}

function showAuthModal() {
    var modal = document.getElementById('auth-modal');
    if (modal) modal.classList.add('show');
    var dropdown = document.getElementById('user-dropdown');
    if (dropdown) dropdown.style.display = 'none';
}

function closeAuthModal() {
    var modal = document.getElementById('auth-modal');
    if (modal) modal.classList.remove('show');
}

function switchAuthTab(tab) {
    var loginForm = document.getElementById('login-form');
    var registerForm = document.getElementById('register-form');
    var tabs = document.querySelectorAll('.auth-tab');
    
    if (tab === 'login') {
        loginForm.style.display = 'block';
        registerForm.style.display = 'none';
        if (tabs[0]) tabs[0].classList.add('active');
        if (tabs[1]) tabs[1].classList.remove('active');
    } else {
        loginForm.style.display = 'none';
        registerForm.style.display = 'block';
        if (tabs[1]) tabs[1].classList.add('active');
        if (tabs[0]) tabs[0].classList.remove('active');
    }
}

function checkLoginStatus() {
    var userData = localStorage.getItem('user');
    if (userData) {
        currentUser = JSON.parse(userData);
        var display = document.getElementById('username-display');
        if (display) display.textContent = currentUser.username;
    }
    updateUserMenu();
}

function updateUserMenu() {
    var dropdown = document.getElementById('user-dropdown');
    if (!dropdown) return;
    
    var t = translations[currentLanguage];
    
    if (currentUser) {
        // Usuário logado: mostrar Login/Registro e Sair
        dropdown.innerHTML = '';
        
        var link1 = document.createElement('a');
        link1.href = 'javascript:void(0)';
        link1.onclick = function() { showAuthModal(); };
        link1.textContent = t['login-register'];
        dropdown.appendChild(link1);
        
        var link2 = document.createElement('a');
        link2.href = 'javascript:void(0)';
        link2.onclick = function() { logout(); };
        link2.textContent = t['logout'];
        dropdown.appendChild(link2);
    } else {
        // Usuário NÃO logado: mostrar só Login/Registro
        dropdown.innerHTML = '';
        
        var link1 = document.createElement('a');
        link1.href = 'javascript:void(0)';
        link1.onclick = function() { showAuthModal(); };
        link1.textContent = t['login-register'];
        dropdown.appendChild(link1);
    }
}

function showNotification(message, type) {
    type = type || 'success';
    var old = document.querySelector('.notification');
    if (old) old.remove();
    
    var n = document.createElement('div');
    n.className = 'notification';
    n.textContent = message;
    n.style.background = type === 'success' ? '#27ae60' : '#e74c3c';
    document.body.appendChild(n);
    
    setTimeout(function() {
        n.remove();
    }, 4000);
}

function loadFavorites() {
    var list = document.getElementById('favorites-list');
    if (!list) return;
    var t = translations[currentLanguage];
    
    if (!currentUser) {
        list.innerHTML = '<p style="text-align:center;margin-top:2rem;color:white;">' + t['login-required'] + '</p>';
        return;
    }
    
    var favs = JSON.parse(localStorage.getItem('favorites') || '[]');
    
    if (favs.length === 0) {
        list.innerHTML = '<p style="text-align:center;margin-top:2rem;color:white;">' + t['no-favorites'] + '</p>';
        return;
    }
    
    var html = '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:1rem;margin-top:2rem;">';
    favs.forEach(function(city) {
        html += '<div class="forecast-card" style="padding:1.5rem;">' +
            '<h3 style="color:#2c3e50;">⭐ ' + city + '</h3>' +
            '<p style="color:#6c757d;">' + t['click-to-view'] + '</p>' +
            '<button onclick="document.getElementById(\'city-search\').value=\'' + city + '\';navigateTo(\'home\');searchWeather();" style="background:#3498db;color:white;border:none;padding:0.5rem 1rem;border-radius:5px;cursor:pointer;margin-right:0.5rem;">' + t['view-weather'] + '</button>' +
            '<button onclick="removeFavorite(\'' + city + '\')" style="background:#e74c3c;color:white;border:none;padding:0.5rem 1rem;border-radius:5px;cursor:pointer;">' + t['remove'] + '</button>' +
            '</div>';
    });
    html += '</div>';
    list.innerHTML = html;
}

function removeFavorite(city) {
    var favs = JSON.parse(localStorage.getItem('favorites') || '[]');
    favs = favs.filter(function(f) { return f !== city; });
    localStorage.setItem('favorites', JSON.stringify(favs));
    loadFavorites();
    var t = translations[currentLanguage];
    showNotification(city + ' ' + t['remove-favorite'], 'success');
}

function loadDetailedForecast() {
    var container = document.getElementById('detailed-forecast');
    if (!container) return;
    var t = translations[currentLanguage];
    
    var lastCity = localStorage.getItem('lastCity');
    
    if (!lastCity) {
        container.innerHTML = '<p style="text-align:center;margin-top:2rem;color:white;">' + t['search-before'] + '</p>';
        return;
    }
    
    container.innerHTML = '<p style="text-align:center;color:white;">' + t['loading'] + '</p>';
    
    var langParam = currentLanguage === 'en' ? '&lang=en' : '&lang=pt';
    var locale = currentLanguage === 'en' ? 'en-US' : 'pt-BR';
    
    fetch('http://localhost/previsao-tempo/backend/api/weather/get_forecast.php?city=' + encodeURIComponent(lastCity) + langParam)
        .then(function(res) { return res.json(); })
        .then(function(data) {
            if (data.list) {
                var html = '<h3 style="color:white;margin-bottom:1rem;">' + t['forecast-5days'] + ' - ' + lastCity + '</h3>';
                html += '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:1rem;margin-top:1rem;">';
                
                data.list.filter(function(item, index) { return index % 8 === 0; }).forEach(function(forecast) {
                    var date = new Date(forecast.dt * 1000);
                    html += '<div class="forecast-card">' +
                        '<h4 style="color:#2c3e50;">' + date.toLocaleDateString(locale, { weekday: 'long', day: 'numeric', month: 'short' }) + '</h4>' +
                        '<img src="https://openweathermap.org/img/wn/' + forecast.weather[0].icon + '@2x.png" alt="Weather">' +
                        '<h3 style="color:#2c3e50;">' + Math.round(forecast.main.temp) + '°C</h3>' +
                        '<p style="color:#2c3e50;">' + forecast.weather[0].description + '</p>' +
                        '<small style="color:#6c757d;">💧 ' + forecast.main.humidity + '% | 💨 ' + forecast.wind.speed + ' km/h</small>' +
                        '</div>';
                });
                
                html += '</div>';
                container.innerHTML = html;
            } else {
                container.innerHTML = '<p style="text-align:center;color:white;">' + t['error-loading'] + '</p>';
            }
        })
        .catch(function() {
            container.innerHTML = '<p style="text-align:center;color:white;">' + t['error-connection'] + '</p>';
        });
}