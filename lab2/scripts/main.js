document.addEventListener('DOMContentLoaded', () => {
  const burger = document.querySelector('.burger');
  const navList = document.querySelector('.nav__list');

  function closeMenu() {
    if (!burger || !navList) return;
    navList.classList.remove('nav__list_open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Открыть меню');
  }

  if (burger && navList) {
    burger.addEventListener('click', () => {
      const isOpen = navList.classList.contains('nav__list_open');
      if (isOpen) {
        closeMenu();
      } else {
        navList.classList.add('nav__list_open');
        burger.setAttribute('aria-expanded', 'true');
        burger.setAttribute('aria-label', 'Закрыть меню');
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navList.classList.contains('nav__list_open')) {
        closeMenu();
        burger.focus();
      }
    });

    document.addEventListener('click', (event) => {
      const target = event.target;
      if (
        navList.classList.contains('nav__list_open') &&
        target instanceof Node &&
        !navList.contains(target) &&
        !burger.contains(target)
      ) {
        closeMenu();
      }
    });
  }

  const tourButtons = document.querySelectorAll('[data-tour]');
  tourButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const tour = button.getAttribute('data-tour') || '';
      try {
        sessionStorage.setItem('selectedTour', tour);
      } catch (e) {}
      window.location.href = 'contacts.html#feedback-form';
    });
  });

  const fbMessage = document.getElementById('fb-message');
  const fbSubject = document.getElementById('fb-subject');
  try {
    const selectedTour = sessionStorage.getItem('selectedTour');
    if (selectedTour && fbMessage && !fbMessage.value) {
      if (fbSubject && !fbSubject.value) {
        fbSubject.value = 'booking';
      }
      fbMessage.value = `Выбран тур: ${selectedTour}`;
      sessionStorage.removeItem('selectedTour');
    }
  } catch (e) {}

  const regForm = document.getElementById('register-form');
  const regPassword = document.getElementById('reg-password');
  const regConfirm = document.getElementById('reg-password-confirm');
  const regStatus = document.getElementById('reg-status');

  if (regPassword && regConfirm) {
    const validatePasswordMatch = () => {
      if (regConfirm.value && regPassword.value !== regConfirm.value) {
        regConfirm.setCustomValidity('Пароли не совпадают');
      } else {
        regConfirm.setCustomValidity('');
      }
    };
    regPassword.addEventListener('input', validatePasswordMatch);
    regConfirm.addEventListener('input', validatePasswordMatch);
  }

  if (regForm) {
    regForm.addEventListener('submit', (event) => {
      if (regPassword && regConfirm && regPassword.value !== regConfirm.value) {
        regConfirm.setCustomValidity('Пароли не совпадают');
      }
      if (!regForm.checkValidity()) return;
      event.preventDefault();
      if (regStatus) {
        regStatus.textContent = 'Регистрация выполнена.';
      }
    });
  }

  const loginForm = document.getElementById('login-form');
  const loginStatus = document.getElementById('login-status');
  if (loginForm) {
    loginForm.addEventListener('submit', (event) => {
      if (!loginForm.checkValidity()) return;
      event.preventDefault();
      if (loginStatus) {
        loginStatus.textContent = 'Вход выполнен.';
      }
    });
  }

  const fbForm = document.getElementById('feedback-form');
  const fbStatus = document.getElementById('fb-status');
  if (fbForm) {
    fbForm.addEventListener('submit', (event) => {
      if (!fbForm.checkValidity()) return;
      event.preventDefault();
      if (fbStatus) {
        fbStatus.textContent = 'Сообщение отправлено.';
      }
    });
  }

  const subForm = document.getElementById('footer-subscribe-form');
  const subStatus = document.getElementById('footer-subscribe-status');
  if (subForm) {
    subForm.addEventListener('submit', (event) => {
      if (!subForm.checkValidity()) return;
      event.preventDefault();
      if (subStatus) {
        subStatus.textContent = 'Подписка оформлена.';
      }
    });
  }
});
