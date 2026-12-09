function toggleMenu() {
  const nav = document.getElementById('navLinks');
  if (nav) nav.classList.toggle('active');
}

let currentIndex = 0;

function moveSlide(direction) {
  const carousel = document.getElementById('carousel');
  if (!carousel) return;

  const slides = carousel.querySelectorAll('.carousel-slide');
  const total = slides.length;

  currentIndex += direction;
  if (currentIndex < 0) currentIndex = total - 1;
  if (currentIndex >= total) currentIndex = 0;

  carousel.style.transform = `translateX(-${currentIndex * 100}%)`;
}

function toggleOrbits() {
  const system = document.getElementById('solarSystem');
  if (!system) return;
  system.classList.toggle('paused');
}

function toggleFact(card) {
  card.classList.toggle('open');
}

document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    const errorEl = document.getElementById('formError');

    if (name.length < 2) {
      errorEl.textContent = 'Введите имя (минимум 2 символа).';
      return;
    }
    if (!email.includes('@') || !email.includes('.')) {
      errorEl.textContent = 'Введите корректный email.';
      return;
    }
    if (message.length < 10) {
      errorEl.textContent = 'Сообщение должно содержать минимум 10 символов.';
      return;
    }

    errorEl.textContent = '';
    alert('Спасибо, ' + name + '! Ваш вопрос отправлен.');
    form.reset();
  });
});