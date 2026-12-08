// Лабораторна робота №4 — Робота з JavaScript (Частина 1)
// Варіант 8

const VARIANT = 8;

/* =========================================================
   1. Зберігання даних у браузері (localStorage)
   ========================================================= */
function saveSystemInfo() {
    const info = {
        userAgent: navigator.userAgent,
        platform: navigator.platform,
        language: navigator.language,
        languages: (navigator.languages || []).join(', '),
        cookieEnabled: navigator.cookieEnabled,
        onLine: navigator.onLine,
        hardwareConcurrency: navigator.hardwareConcurrency,
        screen: `${screen.width}x${screen.height}`,
        timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        savedAt: new Date().toLocaleString('uk-UA')
    };

    // localStorage зберігає лише рядки, тому кожне значення перетворюємо на рядок
    for (const key in info) {
        localStorage.setItem(key, String(info[key]));
    }
    // А також весь об'єкт цілком у форматі JSON
    localStorage.setItem('systemInfo', JSON.stringify(info));
}

function renderLocalStorage() {
    const list = document.getElementById('storage-info');
    list.innerHTML = '';

    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key === 'systemInfo') continue; // це той самий набір даних у JSON
        const li = document.createElement('li');
        li.innerHTML = `<strong>${key}:</strong> `;
        li.append(document.createTextNode(localStorage.getItem(key)));
        list.appendChild(li);
    }
}

/* =========================================================
   2. Відображення динамічного вмісту, отриманого із сервера
   ========================================================= */
async function loadReviews() {
    const container = document.getElementById('reviews-list');
    container.textContent = 'Завантаження відгуків...';

    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${VARIANT}/comments`);
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        const comments = await response.json();

        container.innerHTML = '';
        // Відображаємо коментарі у порядку їх отримання
        comments.forEach((comment) => {
            const card = document.createElement('article');
            card.className = 'review-card';

            const title = document.createElement('h3');
            title.textContent = comment.name;

            const email = document.createElement('p');
            email.className = 'review-email';
            email.textContent = comment.email;

            const body = document.createElement('p');
            body.textContent = comment.body;

            card.append(title, email, body);
            container.appendChild(card);
        });
    } catch (error) {
        console.error('Error:', error);
        container.textContent = 'Не вдалося завантажити відгуки. Спробуйте пізніше.';
    }
}

/* =========================================================
   3. Модальне вікно з формою зворотного зв'язку (через 1 хв)
   ========================================================= */
function initModal() {
    const modal = document.getElementById('feedback-modal');
    const closeBtn = document.getElementById('modal-close');

    const openModal = () => {
        // Не показуємо повторно, якщо користувач уже закрив вікно в цій сесії
        if (sessionStorage.getItem('feedbackClosed') === 'true') return;
        modal.classList.add('open');
    };

    const closeModal = () => {
        modal.classList.remove('open');
        sessionStorage.setItem('feedbackClosed', 'true');
    };

    setTimeout(openModal, 60000); // 1 хвилина

    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (event) => {
        if (event.target === modal) closeModal();
    });
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') closeModal();
    });
}

/* =========================================================
   4. Перехід на нічний/денний режим
   ========================================================= */
function applyTheme(theme) {
    document.body.classList.toggle('dark-mode', theme === 'dark');
    const toggle = document.getElementById('theme-toggle');
    toggle.textContent = theme === 'dark' ? '☀️ Денна тема' : '🌙 Нічна тема';
}

function getThemeByTime() {
    const hours = new Date().getHours();
    // Денна тема: від 07:00 до 21:00, нічна — в увесь інший час
    return hours >= 7 && hours < 21 ? 'light' : 'dark';
}

function initTheme() {
    let currentTheme = getThemeByTime();
    applyTheme(currentTheme);

    document.getElementById('theme-toggle').addEventListener('click', () => {
        currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
        applyTheme(currentTheme);
    });
}

/* ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
    saveSystemInfo();
    renderLocalStorage();
    loadReviews();
    initModal();
    initTheme();
});
