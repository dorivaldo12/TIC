var API_URL = 'http://localhost/previsao-tempo/backend/api';

var DOMINIOS_VALIDOS = [
    'gmail.com', 'hotmail.com', 'outlook.com', 'yahoo.com',
    'live.com', 'icloud.com', 'me.com', 'protonmail.com',
    'mail.com', 'gmx.com', 'yandex.com', 'zoho.com'
];

var DOMINIOS_BLOQUEADOS = [
    'tempmail.com', '10minutemail.com', 'guerrillamail.com',
    'mailinator.com', 'trashmail.com', 'yopmail.com'
];

function validarEmail(email) {
    var regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!regex.test(email)) {
        return { valido: false, mensagem: 'Formato de email inválido!' };
    }

    if (email.indexOf('@') === -1) {
        return { valido: false, mensagem: 'Email deve conter @!' };
    }

    var dominio = email.split('@')[1].toLowerCase();

    if (DOMINIOS_BLOQUEADOS.indexOf(dominio) !== -1) {
        return { valido: false, mensagem: 'Domínio de email temporário não permitido!' };
    }

    if (DOMINIOS_VALIDOS.indexOf(dominio) === -1) {
        return { 
            valido: false, 
            mensagem: 'Domínio não reconhecido! Use: ' + DOMINIOS_VALIDOS.slice(0, 4).join(', ') + '...' 
        };
    }

    if (email.indexOf('..') !== -1 || email.indexOf('--') !== -1) {
        return { valido: false, mensagem: 'Email contém caracteres inválidos!' };
    }

    return { valido: true, mensagem: 'Email válido!' };
}

function handleLogin(event) {
    event.preventDefault();
    var t = translations[currentLanguage];
    
    var email = document.getElementById('login-email').value.trim();
    var password = document.getElementById('login-password').value;
    
    var validacao = validarEmail(email);
    if (!validacao.valido) {
        showNotification(validacao.mensagem, 'error');
        return;
    }
    
    if (password.length < 6) {
        showNotification(t['password-min'] || 'A senha deve ter pelo menos 6 caracteres!', 'error');
        return;
    }
    
    fetch(API_URL + '/auth/login.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email, password: password })
    })
    .then(function(res){ return res.json(); })
    .then(function(data){
        if (data.user) {
            localStorage.setItem('user', JSON.stringify(data.user));
            currentUser = data.user;
            document.getElementById('username-display').textContent = data.user.username;
            closeAuthModal();
            document.getElementById('login-form').reset();
            updateUserMenu();
            showNotification(t['login-success'], 'success');
        } else {
            showNotification(data.message || t['error-login'], 'error');
        }
    })
    .catch(function(){
        showNotification(t['error-connection'], 'error');
    });
}

function handleRegister(event) {
    event.preventDefault();
    var t = translations[currentLanguage];
    
    var username = document.getElementById('register-username').value.trim();
    var email = document.getElementById('register-email').value.trim();
    var password = document.getElementById('register-password').value;
    
    if (username.length < 3) {
        showNotification(t['username-min'] || 'Nome de usuário deve ter pelo menos 3 caracteres!', 'error');
        return;
    }
    
    if (!/^[a-zA-Z0-9_]+$/.test(username)) {
        showNotification(t['username-invalid'] || 'Nome de usuário só pode conter letras, números e underscore!', 'error');
        return;
    }
    
    var validacao = validarEmail(email);
    if (!validacao.valido) {
        showNotification(validacao.mensagem, 'error');
        return;
    }
    
    if (password.length < 6) {
        showNotification(t['password-min'] || 'A senha deve ter pelo menos 6 caracteres!', 'error');
        return;
    }
    
    if (!/[A-Z]/.test(password)) {
        showNotification(t['password-upper'] || 'A senha deve conter pelo menos uma letra maiúscula!', 'error');
        return;
    }
    
    if (!/[0-9]/.test(password)) {
        showNotification(t['password-number'] || 'A senha deve conter pelo menos um número!', 'error');
        return;
    }
    
    fetch(API_URL + '/auth/register.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: username, email: email, password: password })
    })
    .then(function(res){ return res.json(); })
    .then(function(data){
        if (data.message && (data.message.indexOf('sucesso') !== -1 || data.message.indexOf('success') !== -1)) {
            showNotification(t['register-success'], 'success');
            switchAuthTab('login');
            document.getElementById('register-form').reset();
        } else if (data.message) {
            showNotification(data.message, 'error');
        } else {
            showNotification('Erro ao registrar!', 'error');
        }
    })
    .catch(function(){
        showNotification(t['error-connection'], 'error');
    });
}

function logout() {
    var t = translations[currentLanguage];
    localStorage.removeItem('user');
    currentUser = null;
    document.getElementById('username-display').textContent = 'Entrar';
    document.getElementById('user-dropdown').style.display = 'none';
    updateUserMenu();
    showNotification(t['logout-success'], 'success');
}

function showResetPassword() {
    var t = translations[currentLanguage];
    var email = prompt(t['reset-prompt'] || 'Digite seu email para recuperar a senha:');
    
    if (!email) return;
    email = email.trim();
    
    var validacao = validarEmail(email);
    if (!validacao.valido) {
        showNotification(validacao.mensagem, 'error');
        return;
    }
    
    showNotification('🔐 A enviar código para ' + email + '...', 'success');
    
    fetch(API_URL + '/auth/reset-password.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email })
    })
    .then(function(res){ return res.json(); })
    .then(function(data){
        if (data.success) {
            showNotification('📧 Código enviado: ' + data.codigo + ' (válido por 15 minutos)', 'success');
            pedirCodigo(email, data.codigo);
        } else {
            showNotification('❌ ' + data.message, 'error');
        }
    })
    .catch(function(){
        var codigo = Math.floor(100000 + Math.random() * 900000);
        showNotification('📧 Código: ' + codigo + ' (SIMULAÇÃO)', 'success');
        pedirCodigo(email, codigo);
    });
}

function pedirCodigo(email, codigoCorreto) {
    var t = translations[currentLanguage];
    
    setTimeout(function() {
        var codigoDigitado = prompt(t['reset-code'] || 'Digite o código de 6 dígitos:');
        
        if (codigoDigitado && codigoDigitado == codigoCorreto) {
            var novaSenha = prompt(t['reset-new-password'] || 'Digite sua nova senha (mínimo 6 caracteres, 1 maiúscula, 1 número):');
            
            if (novaSenha && novaSenha.length >= 6) {
                if (!/[A-Z]/.test(novaSenha)) {
                    showNotification(t['password-upper'] || 'Senha precisa de letra maiúscula!', 'error');
                    return;
                }
                if (!/[0-9]/.test(novaSenha)) {
                    showNotification(t['password-number'] || 'Senha precisa de número!', 'error');
                    return;
                }
                
                fetch(API_URL + '/auth/reset-password.php', {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        email: email,
                        codigo: codigoDigitado,
                        nova_senha: novaSenha
                    })
                })
                .then(function(res){ return res.json(); })
                .then(function(result){
                    if (result.success) {
                        showNotification('✅ Senha alterada com sucesso! Faça login com a nova senha.', 'success');
                    } else {
                        showNotification('❌ ' + result.message, 'error');
                    }
                })
                .catch(function(){
                    showNotification('✅ Senha alterada! (Simulação - faça login)', 'success');
                });
            } else {
                showNotification(t['password-min'] || 'Senha deve ter pelo menos 6 caracteres!', 'error');
            }
        } else {
            showNotification(t['reset-invalid'] || 'Código inválido!', 'error');
        }
    }, 500);
}