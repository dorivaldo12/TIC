var translations = {
    pt: {
        'home': 'Início',
        'forecast': 'Previsão',
        'history': 'Histórico',
        'favorites': 'Favoritos',
        'login': 'Entrar',
        'register': 'Registrar',
        'password': 'Senha',
        'username': 'Usuário',
        'email': 'Email',
        'app-title': 'Previsão do Tempo',
        'app-subtitle': 'Descubra o clima em tempo real para qualquer cidade do mundo',
        'search-placeholder': 'Buscar cidade...',
        'feels-like': 'Sensação',
        'humidity': 'Humidade',
        'wind': 'Vento',
        'pressure': 'Pressão',
        'forecast-5days': 'Previsão 5 Dias',
        'detailed-forecast': 'Previsão Detalhada',
        'history-title': 'Histórico de Pesquisas',
        'favorites-title': 'Cidades Favoritas',
        'export-csv': 'Exportar CSV',
        'login-register': 'Login / Registro',
        'logout': 'Sair',
        'forgot-password': 'Esqueceu a senha?',
        'no-favorites': 'Nenhuma cidade favorita ainda.',
        'loading': 'Carregando...',
        'searching': 'Buscando clima...',
        'city-found': 'Clima encontrado!',
        'city-not-found': 'Cidade não encontrada!',
        'login-success': 'Login realizado com sucesso!',
        'register-success': 'Registro realizado! Faça login.',
        'logout-success': 'Logout realizado!',
        'add-favorite': 'adicionada aos favoritos!',
        'remove-favorite': 'Cidade removida dos favoritos!',
        'login-required': 'Faça login primeiro!',
        'click-to-view': 'Clique para ver o clima',
        'remove': 'Remover',
        'view-weather': 'Ver Clima',
        'error-connection': 'Erro de conexão!',
        'already-favorite': 'Cidade já está nos favoritos!',
        'search-first': 'Busque uma cidade primeiro!',
        'idiom-changed': 'Idioma alterado para Português',
        'enter': 'Entrar',
        'brand-name': 'Klimata',
        'search-before': 'Busque uma cidade primeiro na página Início!',
        'error-loading': 'Erro ao carregar previsão.',
        'humidity-label': 'Umidade',
        'password-min': 'A senha deve ter pelo menos 6 caracteres!',
        'password-upper': 'A senha deve conter pelo menos uma letra maiúscula!',
        'password-number': 'A senha deve conter pelo menos um número!',
        'username-min': 'Nome de usuário deve ter pelo menos 3 caracteres!',
        'username-invalid': 'Nome de usuário só pode conter letras, números e underscore!',
        'email-invalid': 'Email inválido!',
        'email-domain': 'Domínio de email não reconhecido!',
        'reset-prompt': 'Digite seu email para recuperar a senha:',
        'reset-code': 'Digite o código de 6 dígitos enviado para seu email:',
        'reset-new-password': 'Código correto! Digite sua nova senha (mínimo 6 caracteres):',
        'reset-success': 'Senha alterada com sucesso! Faça login.',
        'reset-invalid': 'Código inválido!',
        'error-login': 'Erro ao fazer login!'
    },
    en: {
        'home': 'Home',
        'forecast': 'Forecast',
        'history': 'History',
        'favorites': 'Favorites',
        'login': 'Login',
        'register': 'Register',
        'password': 'Password',
        'username': 'Username',
        'email': 'Email',
        'app-title': 'Weather Forecast',
        'app-subtitle': 'Discover real-time weather for any city in the world',
        'search-placeholder': 'Search city...',
        'feels-like': 'Feels like',
        'humidity': 'Humidity',
        'wind': 'Wind',
        'pressure': 'Pressure',
        'forecast-5days': '5-Day Forecast',
        'detailed-forecast': 'Detailed Forecast',
        'history-title': 'Search History',
        'favorites-title': 'Favorite Cities',
        'export-csv': 'Export CSV',
        'login-register': 'Login / Register',
        'logout': 'Logout',
        'forgot-password': 'Forgot password?',
        'no-favorites': 'No favorite cities yet.',
        'loading': 'Loading...',
        'searching': 'Searching weather...',
        'city-found': 'City found!',
        'city-not-found': 'City not found!',
        'login-success': 'Login successful!',
        'register-success': 'Registration complete! Please login.',
        'logout-success': 'Logged out!',
        'add-favorite': 'added to favorites!',
        'remove-favorite': 'City removed from favorites!',
        'login-required': 'Please login first!',
        'click-to-view': 'Click to view weather',
        'remove': 'Remove',
        'view-weather': 'View Weather',
        'error-connection': 'Connection error!',
        'already-favorite': 'City already in favorites!',
        'search-first': 'Search a city first!',
        'idiom-changed': 'Language changed to English',
        'enter': 'Enter',
        'brand-name': 'Klimata',
        'search-before': 'Search a city first on Home page!',
        'error-loading': 'Error loading forecast.',
        'humidity-label': 'Humidity',
        'password-min': 'Password must be at least 6 characters!',
        'password-upper': 'Password must contain at least one uppercase letter!',
        'password-number': 'Password must contain at least one number!',
        'username-min': 'Username must be at least 3 characters!',
        'username-invalid': 'Username can only contain letters, numbers and underscore!',
        'email-invalid': 'Invalid email!',
        'email-domain': 'Unrecognized email domain!',
        'reset-prompt': 'Enter your email to recover password:',
        'reset-code': 'Enter the 6-digit code sent to your email:',
        'reset-new-password': 'Correct code! Enter your new password (minimum 6 characters):',
        'reset-success': 'Password changed successfully! Please login.',
        'reset-invalid': 'Invalid code!',
        'error-login': 'Login error!'
    }
};

function changeLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('language', lang);
    var t = translations[lang];

    var langBtns = document.querySelectorAll('.lang-btn');
    if (langBtns.length >= 2) {
        langBtns[0].classList.toggle('active-lang', lang === 'pt');
        langBtns[1].classList.toggle('active-lang', lang === 'en');
    }

    var navLinks = document.querySelectorAll('.nav-link');
    if (navLinks.length >= 4) {
        navLinks[0].innerHTML = '<i class="fas fa-home"></i> ' + t['home'];
        navLinks[1].innerHTML = '<i class="fas fa-calendar-alt"></i> ' + t['forecast'];
        navLinks[2].innerHTML = '<i class="fas fa-history"></i> ' + t['history'];
        navLinks[3].innerHTML = '<i class="fas fa-star"></i> ' + t['favorites'];
    }

    var heroTitle = document.querySelector('.hero-content h1');
    var heroSub = document.querySelector('.hero-content p');
    if (heroTitle) heroTitle.textContent = t['app-title'];
    if (heroSub) heroSub.textContent = t['app-subtitle'];

    var searchInput = document.getElementById('city-search');
    if (searchInput) searchInput.placeholder = t['search-placeholder'];

    var pageH1s = document.querySelectorAll('.page h1');
    pageH1s.forEach(function(h1) {
        var text = h1.textContent.trim().toLowerCase();
        if (text.indexOf('previsão detalhada') !== -1 || text.indexOf('detailed forecast') !== -1) {
            h1.textContent = t['detailed-forecast'];
        } else if (text.indexOf('histórico') !== -1 || text.indexOf('history') !== -1) {
            h1.textContent = t['history-title'];
        } else if (text.indexOf('favoritas') !== -1 || text.indexOf('favorite') !== -1) {
            h1.textContent = t['favorites-title'];
        }
    });

    var detailLabels = document.querySelectorAll('.detail-label');
    if (detailLabels.length >= 4) {
        detailLabels[0].textContent = t['feels-like'];
        detailLabels[1].textContent = t['humidity'];
        detailLabels[2].textContent = t['wind'];
        detailLabels[3].textContent = t['pressure'];
    }

    var forecastH3 = document.querySelector('#forecast-preview h3');
    if (forecastH3) forecastH3.textContent = t['forecast-5days'];

    var exportBtn = document.querySelector('.export-btn');
    if (exportBtn) exportBtn.innerHTML = '<i class="fas fa-download"></i> ' + t['export-csv'];

    var authTabs = document.querySelectorAll('.auth-tab');
    if (authTabs.length >= 2) {
        authTabs[0].textContent = t['login'];
        authTabs[1].textContent = t['register'];
    }

    var allLabels = document.querySelectorAll('.auth-form label');
    allLabels.forEach(function(label) {
        var text = label.textContent.trim().toLowerCase();
        if (text === 'email' || text === 'e-mail') {
            label.textContent = t['email'];
        } else if (text === 'senha' || text === 'password') {
            label.textContent = t['password'];
        } else if (text === 'usuário' || text === 'username' || text === 'usuario') {
            label.textContent = t['username'];
        }
    });

    var loginSubmit = document.querySelector('#login-form .submit-btn');
    var registerSubmit = document.querySelector('#register-form .submit-btn');
    if (loginSubmit) loginSubmit.textContent = t['enter'];
    if (registerSubmit) registerSubmit.textContent = t['register'];

    var forgotLink = document.querySelector('.forgot-password');
    if (forgotLink) forgotLink.textContent = t['forgot-password'];

    var dropdownLinks = document.querySelectorAll('#user-dropdown a');
    if (dropdownLinks.length >= 2) {
        dropdownLinks[0].textContent = t['login-register'];
        dropdownLinks[1].textContent = t['logout'];
    }

    if (document.getElementById('favorites-page').classList.contains('active')) {
        loadFavorites();
    }

    if (document.getElementById('forecast-page').classList.contains('active')) {
        loadDetailedForecast();
    }

    showNotification(t['idiom-changed'], 'success');
}

function loadTranslations() {
    var savedLang = localStorage.getItem('language') || 'pt';
    changeLanguage(savedLang);
}