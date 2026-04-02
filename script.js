// Динамическая смена темы
const themeToggleBtn = document.getElementById('themeToggleBtn');
let isDarkTheme = false;

function applyTheme(theme) {
    if (theme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        themeToggleBtn.textContent = 'Светлая тема';
        isDarkTheme = true;
    } else {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
        themeToggleBtn.textContent = 'Тёмная тема';
        isDarkTheme = false;
    }
}

// Проверка сохранённой темы
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    applyTheme('dark');
} else {
    applyTheme('light');
}

themeToggleBtn.addEventListener('click', () => {
    if (isDarkTheme) {
        applyTheme('light');
    } else {
        applyTheme('dark');
    }
});

// Приветствие в зависимости от времени суток
const greetingSpan = document.getElementById('greetingText');
const hour = new Date().getHours();
let greeting = '';
if (hour >= 5 && hour < 12) greeting = 'Доброе утро, я';
else if (hour >= 12 && hour < 18) greeting = 'Добрый день, я';
else if (hour >= 18 && hour < 23) greeting = 'Добрый вечер, я';
else greeting = 'Доброй ночи, я';
greetingSpan.textContent = greeting;

// Мобильное меню
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Закрытие меню при клике на ссылку
document.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Данные для навыков
const skillsData = [
    { name: 'HTML5/CSS3', level: 'Средний' },
    { name: 'JavaScript (ES6+)', level: 'Базовый' },
    { name: 'React / Next.js', level: 'Никакой' },
    { name: 'TypeScript', level: 'Никакой' },
    { name: 'Tailwind CSS', level: 'Никакой' },
    { name: 'Git / GitHub', level: 'Продвинутый' },
    { name: 'Figma', level: 'Средний' },
    { name: 'Python', level: 'Продвинутый' },
    { name: 'C#', level: 'Базовый' },
    { name: 'SQL', level: 'Средний' }
];

// Рендер навыков
const skillsGrid = document.getElementById('skillsGrid');
function renderSkills() {
    skillsGrid.innerHTML = skillsData.map(skill => `
        <div class="skill-card">
            <span class="skill-name">${skill.name}</span>
            <span class="skill-level">${skill.level}</span>
        </div>
    `).join('');
}
renderSkills();

// Данные для проектов
const projectsData = [
    {
        title: 'In the future',
        description: 'In the future',
        tech: ['In the future']
    }
];

// Рендер проектов
const projectsGrid = document.getElementById('projectsGrid');
function renderProjects() {
    projectsGrid.innerHTML = projectsData.map(project => `
        <div class="project-card">
            <h3 class="project-title">${project.title}</h3>
            <p class="project-desc">${project.description}</p>
            <div class="project-tech">
                ${project.tech.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
            </div>
        </div>
    `).join('');
}
renderProjects();

// === Форма обратной связи (JavaScript функционал) ===
const feedbackForm = document.getElementById('feedbackForm');
const formStatus = document.getElementById('formStatus');

feedbackForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    
    // Валидация
    if (!name || !email || !message) {
        formStatus.textContent = '❌ Пожалуйста, заполните все поля.';
        formStatus.style.color = '#ef4444';
        return;
    }
    
    if (!email.includes('@') || !email.includes('.')) {
        formStatus.textContent = '❌ Введите корректный email.';
        formStatus.style.color = '#ef4444';
        return;
    }
    
    // Имитация отправки данных (задержка + успех)
    formStatus.textContent = '📤 Отправка...';
    formStatus.style.color = 'var(--text-secondary)';
    
    // Симуляция асинхронного запроса к серверу
    setTimeout(() => {
        // Здесь можно было бы отправить fetch на бэкенд, но для демо имитируем успех
        formStatus.textContent = '✅ Сообщение успешно отправлено! Я свяжусь с вами в ближайшее время.';
        formStatus.style.color = '#10b981';
        feedbackForm.reset();
        
        // Очистка статуса через 5 секунд
        setTimeout(() => {
            formStatus.textContent = '';
        }, 5000);
    }, 1000);
});

// Добавляем анимацию появления при скролле (простой эффект для улучшения UX)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -20px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.timeline__item, .skill-card, .project-card, .about-grid').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
});

// Небольшая задержка для начальных элементов, чтобы они появились
setTimeout(() => {
    document.querySelectorAll('.timeline__item, .skill-card, .project-card, .about-grid').forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight) {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }
    });
}, 100);