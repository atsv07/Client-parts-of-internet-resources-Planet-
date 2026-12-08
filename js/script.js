/* ============================================================
   1. БУРГЕР-МЕНЮ (работает на всех страницах)
   ============================================================ */
function toggleMenu() {
  const nav = document.getElementById('navLinks');
  if (nav) nav.classList.toggle('active');
}

/* ============================================================
   2. КАРУСЕЛЬ (только index.html)
   ============================================================ */
let currentIndex = 0;

function moveSlide(direction) {
  const carousel = document.getElementById('carousel');
  if (!carousel) return; // если карусели нет на странице — выходим

  const slides = carousel.querySelectorAll('.carousel-slide');
  const total = slides.length;

  currentIndex += direction;
  if (currentIndex < 0) currentIndex = total - 1;
  if (currentIndex >= total) currentIndex = 0;

  carousel.style.transform = `translateX(-${currentIndex * 100}%)`;
}

/* ============================================================
   3. ПАУЗА ОРБИТ (только orbits.html)
   ============================================================ */
function toggleOrbits() {
  const system = document.getElementById('solarSystem');
  if (!system) return;
  system.classList.toggle('paused');
}

/* ============================================================
   4. РАСКРЫТИЕ ФАКТОВ (только facts.html)
   ============================================================ */
function toggleFact(card) {
  card.classList.toggle('open');
}

/* ============================================================
   5. ВАЛИДАЦИЯ ФОРМЫ (только contact.html)
   ============================================================ */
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