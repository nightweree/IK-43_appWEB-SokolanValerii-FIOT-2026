// ЛР №4, Завдання 10: вікно авторизації з перевіркою на валідність введених даних
// Автор: Соколан Валерій, ІК-43

const modal = document.getElementById('login-modal');
const openBtn = document.getElementById('open-login');
const closeBtn = document.getElementById('close-login');
const form = document.getElementById('login-form');
const emailInput = document.getElementById('login-email');
const passwordInput = document.getElementById('login-password');
const message = document.getElementById('login-message');

// Тестовий обліковий запис (у реальному застосунку перевірка виконується на сервері)
const demoUser = { email: 'student@kpi.ua', password: 'Aroma2026' };

const openModal = () => {
  modal.hidden = false;
  emailInput.focus();
};

const closeModal = () => {
  modal.hidden = true;
  form.reset();
  message.textContent = '';
  message.className = 'form-message';
  [emailInput, passwordInput].forEach((input) => {
    input.classList.remove('invalid', 'valid');
    showError(input, '');
  });
};

openBtn.addEventListener('click', openModal);
closeBtn.addEventListener('click', closeModal);
modal.addEventListener('click', (event) => {
  if (event.target === modal) closeModal(); // клік по затемненню
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !modal.hidden) closeModal();
});

function showError(input, text) {
  const error = form.querySelector(`.error[data-for="${input.id}"]`);
  error.textContent = text;
  input.classList.toggle('invalid', Boolean(text));
  input.classList.toggle('valid', !text && input.value !== '');
}

// Правила перевірки
const validateEmail = (value) => {
  if (value.trim() === '') return 'Введіть e-mail';
  const pattern = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
  return pattern.test(value.trim()) ? '' : 'Неправильний формат e-mail (приклад: name@mail.com)';
};

const validatePassword = (value) => {
  if (value === '') return 'Введіть пароль';
  if (value.length < 8) return `Пароль закороткий: ${value.length} з 8 символів`;
  if (!/[A-ZА-ЯІЇЄҐ]/.test(value)) return 'Пароль має містити велику літеру';
  if (!/\d/.test(value)) return 'Пароль має містити цифру';
  return '';
};

// Перевірка під час введення
emailInput.addEventListener('input', () => showError(emailInput, validateEmail(emailInput.value)));
passwordInput.addEventListener('input', () => showError(passwordInput, validatePassword(passwordInput.value)));

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const emailError = validateEmail(emailInput.value);
  const passwordError = validatePassword(passwordInput.value);
  showError(emailInput, emailError);
  showError(passwordInput, passwordError);

  if (emailError || passwordError) {
    message.textContent = 'Виправте помилки у формі';
    message.className = 'form-message fail';
    return;
  }

  const isUser = emailInput.value.trim().toLowerCase() === demoUser.email
    && passwordInput.value === demoUser.password;

  if (isUser) {
    message.textContent = `Вітаємо, ${demoUser.email}! Вхід виконано.`;
    message.className = 'form-message ok';
    openBtn.textContent = 'Кабінет';
    setTimeout(closeModal, 1500);
  } else {
    message.textContent = 'Невірний e-mail або пароль (демо: student@kpi.ua / Aroma2026)';
    message.className = 'form-message fail';
  }
});
