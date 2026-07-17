document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const usuario = document.getElementById('usuario').value;
    const senha = document.getElementById('senha').value;
    const erro = document.getElementById('erro');

    if (usuario === 'arthur' && senha === '0901') {
        localStorage.setItem('logado', 'true');
        window.location.href = 'index.html';
    } else {
        erro.textContent = 'Usuário ou senha incorretos!';
    }
});

// Se já estiver logado, redireciona para index
if (localStorage.getItem('logado') === 'true') {
    window.location.href = 'index.html';
}
