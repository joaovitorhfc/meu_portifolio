// script.js
// Rolagem suave (smooth scroll) customizada para o menu de navegação.
// Usamos uma animação própria em JS (em vez do "scroll-behavior: smooth" nativo)
// justamente para poder controlar a duração e deixar o efeito mais lento e suave.

document.addEventListener('DOMContentLoaded', function () {
    const links = document.querySelectorAll('.menu-link');

    const DURACAO_SCROLL = 1000; // em milissegundos - aumente para deixar ainda mais lento
    const OFFSET_TOPO = 20; // espaço extra no topo ao chegar na seção

    // Easing suave (acelera no início, desacelera no fim)
    function easeInOutQuad(t) {
        return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
    }

    function scrollSuaveAte(destinoY, duracao) {
        const inicioY = window.pageYOffset;
        const distancia = destinoY - inicioY;
        let inicioTempo = null;

        function passo(timestamp) {
            if (inicioTempo === null) inicioTempo = timestamp;
            const tempoDecorrido = timestamp - inicioTempo;
            const progresso = Math.min(tempoDecorrido / duracao, 1);
            const progressoSuavizado = easeInOutQuad(progresso);

            window.scrollTo(0, inicioY + distancia * progressoSuavizado);

            if (tempoDecorrido < duracao) {
                requestAnimationFrame(passo);
            }
        }

        requestAnimationFrame(passo);
    }

    links.forEach(function (link) {
        link.addEventListener('click', function (evento) {
            const destinoId = this.getAttribute('href');
            const elementoDestino = document.querySelector(destinoId);

            if (elementoDestino) {
                evento.preventDefault();
                const destinoY = elementoDestino.getBoundingClientRect().top + window.pageYOffset - OFFSET_TOPO;
                scrollSuaveAte(destinoY, DURACAO_SCROLL);
            }
        });
    });
});