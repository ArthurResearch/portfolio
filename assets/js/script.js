const html = document.documentElement;
const btn = document.getElementById('btnTema');

function atualizarBotao(tema) {
    if (tema === 'dark') {
        btn.innerHTML = '<i class="bi bi-sun-fill"></i>';
        btn.setAttribute('aria-label', 'Ativar modo claro');
    } else {
        btn.innerHTML = '<i class="bi bi-moon-stars-fill"></i>';
        btn.setAttribute('aria-label', 'Ativar modo escuro');
    }
}

const temaSalvo = localStorage.getItem('tema');
const prefereEscuro = window.matchMedia('(prefers-color-scheme: dark)').matches;
const temaInicial = temaSalvo || (prefereEscuro ? 'dark' : 'light');

html.setAttribute('data-bs-theme', temaInicial);
atualizarBotao(temaInicial);

btn.addEventListener('click', () => {
    const atual = html.getAttribute('data-bs-theme');
    const proximo = atual === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-bs-theme', proximo);
    localStorage.setItem('tema', proximo);
    atualizarBotao(proximo);
});
