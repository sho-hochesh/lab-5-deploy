// 1. Збереження та відображення системної інформації з localStorage
function handleSystemInfo() {
    const systemData = {    // const — значення не перепризначається, let — для змінних у блоці (var застарілий)
        userAgent: navigator.userAgent,
        platform: navigator.platform,
        language: navigator.language,
        cookiesEnabled: navigator.cookieEnabled,
        screen: `${window.screen.width}x${window.screen.height}`
    };

    localStorage.setItem('systemInfo', JSON.stringify(systemData));

    const footer = document.getElementById('system-footer');
    let content = '<strong>Дані з localStorage:</strong><ul>';

    for (let i = 0; i < localStorage.length; i++) {   // Цикл for із лічильником (є ще while, do...while, for...of, for...in)
        const key = localStorage.key(i);
        const value = localStorage.getItem(key);
        content += `<li><code>${key}</code>: ${value}</li>`;
    }

    content += '</ul>';
    footer.innerHTML = content;
}

// 2. Завантаження коментарів (Варіант 17)
async function loadComments() {
    const container = document.getElementById('comments-container');
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts/17/comments');
        const comments = await response.json();

        container.innerHTML = '';
        comments.forEach(comment => {
            const card = document.createElement('div');
            card.className = 'comment-card';
            card.innerHTML = `
                <h4>${comment.name}</h4>
                <small>${comment.email}</small>
                <p>${comment.body}</p>
            `;
            container.appendChild(card);
        });
    } catch (error) {
        container.innerHTML = '<p>Не вдалося завантажити коментарі.</p>';
        console.error(error);
    }
}

// 3. Модальне вікно через 1 хвилину (60000 мс)
function initFeedbackModal() {
    const modal = document.getElementById('feedback-modal');
    const closeBtn = document.getElementById('close-modal');

    setTimeout(() => {
        modal.classList.remove('hidden');
    }, 60000);

    closeBtn.addEventListener('click', () => {
        modal.classList.add('hidden');
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) {    // === порівнює і значення, і тип (на відміну від ==, яке змінює типи)
            modal.classList.add('hidden');
        }
    });
}

// 4. Автоматична та ручна зміна теми (07:00 - 21:00 денна)
function initThemeSwitcher() {
    const toggleBtn = document.getElementById('theme-toggle');
    const hour = new Date().getHours();
    const isDay = hour >= 7 && hour < 21;

    if (!isDay) {   // Умовне виконання через if/else 
        document.body.classList.add('dark-theme');
        toggleBtn.textContent = '☀️ Денний режим';
    } else {
        toggleBtn.textContent = '🌙 Нічний режим';
    }

    toggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
        const darkActive = document.body.classList.contains('dark-theme');
        toggleBtn.textContent = darkActive ? '☀️ Денний режим' : '🌙 Нічний режим';  // Тернарний оператор: умова ? якщо_так : якщо_ні
    });
}

document.addEventListener('DOMContentLoaded', () => {
    handleSystemInfo();
    loadComments();
    initFeedbackModal();
    initThemeSwitcher();
});