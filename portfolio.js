// import 'bootstrap/dist/js/bootstrap.bundle.min.js';

document.addEventListener('DOMContentLoaded', () => {
    // Modal
    const modal = document.getElementById('modal_contato');
    const btnAbrir = document.getElementById('btn_contato');
    const btnFechar = document.getElementById('fechar_modal');

    if (modal && btnAbrir) {
        btnAbrir.addEventListener('click', () => modal.showModal());
    }

    if (modal && btnFechar) {
        btnFechar.addEventListener('click', () => modal.close());
    }

    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.close();
            }
        });
    }

    // Modo claro / escuro
    const temaBtn = document.getElementById('trilho');
    const iconeTrilho = document.getElementById('icone-trilho');
    const body = document.body;

    function aplicarTema(isLight) {
        body.classList.toggle('light-mode', isLight);
        body.classList.toggle('dark-mode', !isLight);
        document.documentElement.setAttribute('data-bs-theme', isLight ? 'light' : 'dark');
        localStorage.setItem('tema', isLight ? 'light' : 'dark');

        if (iconeTrilho) {
            iconeTrilho.className = isLight ? 'bi bi-sun-fill' : 'bi bi-moon-stars-fill';
        }
    }

    const temaSalvo = localStorage.getItem('tema');
    aplicarTema(temaSalvo === 'light');

    if (temaBtn) {
        temaBtn.addEventListener('click', () => {
            const vaiParaClaro = !body.classList.contains('light-mode');
            aplicarTema(vaiParaClaro);
        });

        temaBtn.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const vaiParaClaro = !body.classList.contains('light-mode');
                aplicarTema(vaiParaClaro);
            }
        });
    }

    // Animação gradual de Scroll + cascata nos cards de Skills
    const elementos = document.querySelectorAll('.revelar');
    const skillCols = document.querySelectorAll('#hab_container .col');

    skillCols.forEach((col, index) => {
        col.style.setProperty('--delay', `${index * 60}ms`);
    });

    if (elementos.length) {
        const observador = new IntersectionObserver((entradas) => {
            entradas.forEach((entrada) => {
                if (!entrada.isIntersecting) return;

                entrada.target.classList.add('ativo');

                if (entrada.target.id === 'skills') {
                    skillCols.forEach((col) => col.classList.add('ativo'));
                }

                observador.unobserve(entrada.target);
            });
        }, {
            threshold: 0.12,
            rootMargin: '0px 0px -40px 0px'
        });

        elementos.forEach((elemento) => observador.observe(elemento));
    }
});
