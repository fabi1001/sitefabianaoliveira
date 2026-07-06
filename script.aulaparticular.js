// ============================
// ANIMAÇÃO AO ROLAR
// ============================

const elementos = document.querySelectorAll(
    '.card, .materia, .plano, form'
);

const observador = new IntersectionObserver((entradas) => {

    entradas.forEach((entrada) => {

        if (entrada.isIntersecting) {

            entrada.target.classList.add('mostrar');

        }

    });

}, {
    threshold: 0.2
});

elementos.forEach((elemento) => {

    observador.observe(elemento);

});


// ============================
// BOTÃO VOLTAR AO TOPO
// ============================

const botaoTopo = document.createElement('button');

botaoTopo.innerHTML = '↑';
botaoTopo.id = 'topo';

document.body.appendChild(botaoTopo);

window.addEventListener('scroll', () => {

    if (window.scrollY > 400) {

        botaoTopo.classList.add('ativo');

    } else {

        botaoTopo.classList.remove('ativo');

    }

});

botaoTopo.addEventListener('click', () => {

    window.scrollTo({

        top: 0,
        behavior: 'smooth'

    });

});


// ============================
// EFEITO NOS CARDS
// ============================

const cards = document.querySelectorAll(
    '.card, .materia, .plano'
);

cards.forEach((card) => {

    card.addEventListener('mouseenter', () => {

        card.style.transform = 'translateY(-10px)';

    });

    card.addEventListener('mouseleave', () => {

        card.style.transform = 'translateY(0px)';

    });

});


// ============================
// ACCORDION
// ============================

const accordions = document.querySelectorAll('.accordion');

accordions.forEach((accordion) => {

    const btn = accordion.querySelector('.accordion-btn');

    if (btn) {

        btn.addEventListener('click', () => {

            accordions.forEach((item) => {

                if (item !== accordion) {

                    item.classList.remove('active');

                }

            });

            accordion.classList.toggle('active');

        });

    }

});


// ============================
// PLANOS (ABRIR / FECHAR)
// ============================

const botoes = document.querySelectorAll(".toggle-btn");

botoes.forEach((botao) => {

    botao.addEventListener("click", () => {

        const plano = botao.closest(".plano");

        if (!plano) return;

        document.querySelectorAll(".plano").forEach((item) => {

            if (item !== plano) {

                item.classList.remove("active");

            }

        });

        plano.classList.toggle("active");

    });

});