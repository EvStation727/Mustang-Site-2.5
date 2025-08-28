const toggleButton = document.getElementById('toggle-mode');
const body = document.body;

const cards = document.querySelectorAll('.card');
const modals = document.querySelectorAll('.modal');
const closeButtons = document.querySelectorAll('.close-btn');
const backToTopButton = document.getElementById('back-to-top');

// Lógica de alternância de tema
toggleButton.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    
    const icon = toggleButton.querySelector('i');
    if (body.classList.contains('dark-mode')) {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
});

// Lógica do Modal
cards.forEach(card => {
    card.addEventListener('click', () => {
        const modalId = card.dataset.modal;
        const modal = document.getElementById('modal-' + modalId);
        if (modal) {
            modal.style.display = 'block';
        }
    });
});

closeButtons.forEach(button => {
    button.addEventListener('click', () => {
        modals.forEach(modal => {
            modal.style.display = 'none';
        });
    });
});

window.addEventListener('click', (event) => {
    modals.forEach(modal => {
        if (event.target == modal) {
            modal.style.display = 'none';
        }
    });
});

// Lógica do botão "Voltar ao topo"
window.addEventListener('scroll', () => {
    if (window.scrollY > 200) {
        backToTopButton.classList.remove('hidden');
    } else {
        backToTopButton.classList.add('hidden');
    }
});

backToTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Animação de entrada dos cards
document.addEventListener("DOMContentLoaded", () => {
    const galeriaCards = document.querySelectorAll(".galeria-card");
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.2
    });

    galeriaCards.forEach(card => {
        card.classList.add("hidden");
        observer.observe(card);
    });
});


// Lógica do Carrossel
const carousel = document.querySelector('.carousel-slide');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');
let slideIndex = 0;

nextBtn.addEventListener('click', () => {
    slideIndex++;
    if (slideIndex >= carousel.children.length) {
        slideIndex = 0;
    }
    updateCarousel();
});

prevBtn.addEventListener('click', () => {
    slideIndex--;
    if (slideIndex < 0) {
        slideIndex = carousel.children.length - 1;
    }
    updateCarousel();
});

function updateCarousel() {
    const slideWidth = carousel.children[0].clientWidth;
    carousel.style.transform = `translateX(${-slideIndex * slideWidth}px)`;
}