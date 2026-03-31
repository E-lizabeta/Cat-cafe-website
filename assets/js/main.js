document.addEventListener('DOMContentLoaded', () => {
  const burger = document.querySelector('[data-burger]');
  const nav = document.querySelector('[data-nav]');

  if (burger && nav) {
    burger.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', String(isOpen));
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealItems.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  const bookingForm = document.getElementById('bookingForm');
  const message = document.getElementById('formMessage');

  if (bookingForm && message) {
    const dateInput = bookingForm.querySelector('input[name="date"]');
    if (dateInput) {
      const today = new Date();
      const min = today.toISOString().split('T')[0];
      dateInput.min = min;
    }

    bookingForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const formData = new FormData(bookingForm);
      const booking = Object.fromEntries(formData.entries());

      if (!booking.name || !booking.phone || !booking.date || !booking.time || !booking.guests) {
        message.textContent = 'Пожалуйста, заполните обязательные поля.';
        message.className = 'form-message';
        return;
      }

      const existing = JSON.parse(localStorage.getItem('murmyauBookings') || '[]');
      existing.push({ ...booking, createdAt: new Date().toISOString() });
      localStorage.setItem('murmyauBookings', JSON.stringify(existing));

      message.textContent = `Спасибо, ${booking.name}! Бронь на ${booking.date} в ${booking.time} для ${booking.guests} гостя(ей) сохранена.`;
      message.className = 'form-message success';
      bookingForm.reset();
    });
  }
});
