// js/script.js - Интерактивность для сайта в стиле Windows CMD

// === ГЛОБАЛЬНЫЕ ПЕРЕМЕННЫЕ И КОНСТАНТЫ ===
const CURSOR_BLINK_SPEED = 500; // ms
const TYPEWRITER_SPEED = 50; // ms
const SITE_TITLE = "Алексей Иванов";

// === ОСНОВНЫЕ ФУНКЦИИ ===

/**
 * Инициализация при загрузке страницы
 */
function init() {
    console.log(`🚀 ${SITE_TITLE} - Сайт загружен`);
    
    // Инициализируем все модули
    setupNavigation();
    setupTypewriterEffects();
    setupFormHandling();
    setupGalleryInteractions();
    setupFooterEffects();
    setupKeyboardShortcuts();
    
    // Запускаем анимации
    startCursorAnimations();
    
    // Показываем время загрузки
    logLoadTime();
}

/**
 * Настройка навигации и активных ссылок
 */
function setupNavigation() {
    const navLinks = document.querySelectorAll('.cmd-nav a');
    const currentPage = getCurrentPage();
    
    // Устанавливаем активную ссылку
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage || 
            (currentPage === '' && linkPage === 'index.html')) {
            link.classList.add('active');
        }
        
        // Добавляем эффект наведения
        link.addEventListener('mouseenter', function() {
            if (!this.classList.contains('active')) {
                this.style.transform = 'translateY(-2px)';
                this.style.boxShadow = '0 2px 5px rgba(0,0,0,0.3)';
            }
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = '';
            this.style.boxShadow = '';
        });
        
        // Эффект клика
        link.addEventListener('click', function(e) {
            if (!this.classList.contains('active')) {
                // Добавляем звук клика (опционально)
                playClickSound();
                
                // Анимация перехода
                this.style.transform = 'translateY(0)';
                setTimeout(() => {
                    // Переход произойдет автоматически по ссылке
                }, 100);
            } else {
                e.preventDefault(); // Не переходить, если уже на странице
            }
        });
    });
    
    // Добавляем эффект для хлебных крошек
    const breadcrumbs = document.querySelector('.cmd-breadcrumbs');
    if (breadcrumbs) {
        breadcrumbs.addEventListener('mouseenter', () => {
            breadcrumbs.style.borderColor = '#4A90E2';
        });
        
        breadcrumbs.addEventListener('mouseleave', () => {
            breadcrumbs.style.borderColor = '#555555';
        });
    }
}

/**
 * Эффект печатающегося текста для заголовков
 */
function setupTypewriterEffects() {
    // Можно применить к основным заголовкам
    const mainTitle = document.querySelector('.cmd-h1');
    if (mainTitle && getCurrentPage() === 'index.html') {
        const originalText = mainTitle.textContent;
        mainTitle.textContent = '';
        
        setTimeout(() => {
            typeWriter(mainTitle, originalText, TYPEWRITER_SPEED);
        }, 500);
    }
}

/**
 * Функция печатающегося текста
 */
function typeWriter(element, text, speed = TYPEWRITER_SPEED) {
    let i = 0;
    const typing = setInterval(() => {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
        } else {
            clearInterval(typing);
            // Добавляем мигающий курсор после завершения
            const cursor = document.createElement('span');
            cursor.className = 'cmd-cursor';
            cursor.textContent = '_';
            element.appendChild(cursor);
        }
    }, speed);
}

/**
 * Обработка форм
 */
function setupFormHandling() {
    const contactForm = document.querySelector('.cmd-form');
    if (!contactForm) return;
    
    // Валидация формы
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateForm(this)) {
            // Показываем загрузку
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Отправка...';
            submitBtn.disabled = true;
            
            // Симуляция отправки
            setTimeout(() => {
                showMessage('Сообщение отправлено успешно!', 'success');
                contactForm.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 1500);
        }
    });
    
    // Эффекты для полей ввода
    const inputs = contactForm.querySelectorAll('.cmd-input, .cmd-textarea, .cmd-select');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.style.borderLeft = '3px solid #4A90E2';
            this.parentElement.style.paddingLeft = '15px';
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.style.borderLeft = '';
            this.parentElement.style.paddingLeft = '';
        });
    });
}

/**
 * Валидация формы
 */
function validateForm(form) {
    let isValid = true;
    const requiredFields = form.querySelectorAll('[required]');
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            markInvalid(field);
            isValid = false;
        } else {
            markValid(field);
        }
    });
    
    // Валидация email
    const emailField = form.querySelector('input[type="email"]');
    if (emailField && emailField.value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailField.value)) {
            markInvalid(emailField);
            showMessage('Введите корректный email адрес', 'error');
            isValid = false;
        }
    }
    
    return isValid;
}

/**
 * Взаимодействие с галереей
 */
function setupGalleryInteractions() {
    const galleryImages = document.querySelectorAll('.cmd-figure img');
    
    galleryImages.forEach(img => {
        // Ленивая загрузка
        img.loading = 'lazy';
        
        // Эффект при наведении
        img.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.02)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        img.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
        
        // Клик для увеличения (можно расширить до модального окна)
        img.addEventListener('click', function() {
            const altText = this.getAttribute('alt') || 'Изображение';
            showMessage(`Открыто изображение: ${altText}`, 'info');
            
            // Можно добавить открытие в модальном окне
            // openModalImage(this.src, altText);
        });
    });
    
    // Фильтрация галереи (если нужно)
    const filterButtons = document.querySelectorAll('[data-filter]');
    if (filterButtons.length > 0) {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', function() {
                const filter = this.getAttribute('data-filter');
                filterGallery(filter);
            });
        });
    }
}

/**
 * Эффекты для футера
 */
function setupFooterEffects() {
    const footer = document.querySelector('.cmd-footer');
    if (!footer) return;
    
    // Анимированный текст копирайта с текущим годом
    const copyright = footer.querySelector('p:first-child');
    if (copyright) {
        const year = new Date().getFullYear();
        const currentText = copyright.textContent;
        if (!currentText.includes(year.toString())) {
            copyright.textContent = currentText.replace('2025', year.toString());
        }
    }
    
    // Интерактивные ссылки в футере
    const footerLinks = footer.querySelectorAll('a');
    footerLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.textDecoration = 'underline';
            this.style.color = '#6BACF2';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.textDecoration = '';
            this.style.color = '#4A90E2';
        });
    });
}

/**
 * Горячие клавиши
 */
function setupKeyboardShortcuts() {
    document.addEventListener('keydown', function(e) {
        // Ctrl + 1-5 для навигации
        if (e.ctrlKey && e.key >= '1' && e.key <= '5') {
            const pages = ['index.html', 'about.html', 'hobbies.html', 'gallery.html', 'contacts.html'];
            const pageIndex = parseInt(e.key) - 1;
            
            if (window.location.pathname.includes(pages[pageIndex])) {
                return; // Уже на этой странице
            }
            
            window.location.href = pages[pageIndex];
        }
        
        // Escape для сброса формы
        if (e.key === 'Escape') {
            const form = document.querySelector('.cmd-form');
            if (form && document.activeElement.tagName === 'INPUT') {
                form.reset();
                showMessage('Форма очищена', 'info');
            }
        }
        
        // F5 для обновления с анимацией
        if (e.key === 'F5') {
            e.preventDefault();
            document.body.style.opacity = '0.7';
            document.body.style.transition = 'opacity 0.3s';
            
            setTimeout(() => {
                window.location.reload();
            }, 300);
        }
    });
}

/**
 * Анимации курсоров
 */
function startCursorAnimations() {
    // Мигание курсоров в футере
    const cursors = document.querySelectorAll('.cmd-cursor');
    cursors.forEach(cursor => {
        setInterval(() => {
            cursor.style.visibility = cursor.style.visibility === 'hidden' ? 'visible' : 'hidden';
        }, CURSOR_BLINK_SPEED);
    });
    
    // Курсор для кнопок
    const buttons = document.querySelectorAll('.cmd-button');
    buttons.forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            const cursor = this.querySelector('.cmd-cursor') || document.createElement('span');
            if (!cursor.classList.contains('cmd-cursor')) {
                cursor.className = 'cmd-cursor';
                cursor.textContent = '_';
                this.appendChild(cursor);
            }
        });
    });
}

/**
 * Вспомогательные функции
 */
function getCurrentPage() {
    const path = window.location.pathname;
    return path.substring(path.lastIndexOf('/') + 1) || 'index.html';
}

function markInvalid(element) {
    element.style.borderColor = '#ff5555';
    element.style.backgroundColor = 'rgba(255, 85, 85, 0.1)';
}

function markValid(element) {
    element.style.borderColor = '#4EC9B0';
    element.style.backgroundColor = 'rgba(78, 201, 176, 0.1)';
}

function showMessage(text, type = 'info') {
    // Создаем элемент сообщения
    const message = document.createElement('div');
    message.className = `cmd-message cmd-message-${type}`;
    message.textContent = text;
    message.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px;
        background: ${type === 'error' ? '#ff5555' : type === 'success' ? '#4EC9B0' : '#4A90E2'};
        color: white;
        border-radius: 3px;
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(message);
    
    // Удаляем через 3 секунды
    setTimeout(() => {
        message.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => message.remove(), 300);
    }, 3000);
}

function playClickSound() {
    // Можно добавить звук клика
    try {
        const audio = new Audio('data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEAQB8AAEAfAAABAAgAZGF0YQ');
        audio.volume = 0.1;
        audio.play();
    } catch (e) {
        // Без звука, если не поддерживается
    }
}

function logLoadTime() {
    if (window.performance) {
        const timing = performance.timing;
        const loadTime = timing.loadEventEnd - timing.navigationStart;
        console.log(`📊 Время загрузки страницы: ${loadTime}ms`);
    }
}

/**
 * Расширенные функции (можно раскомментировать при необходимости)
 */

// function openModalImage(src, alt) {
//     // Создание модального окна для изображения
//     const modal = document.createElement('div');
//     modal.className = 'cmd-modal';
//     modal.innerHTML = `
//         <div class="cmd-modal-content">
//             <span class="cmd-modal-close">&times;</span>
//             <img src="${src}" alt="${alt}">
//             <p>${alt}</p>
//         </div>
//     `;
    
//     document.body.appendChild(modal);
    
//     // Закрытие по клику
//     modal.querySelector('.cmd-modal-close').addEventListener('click', () => {
//         modal.remove();
//     });
    
//     modal.addEventListener('click', (e) => {
//         if (e.target === modal) {
//             modal.remove();
//         }
//     });
// }

// function filterGallery(filter) {
//     const items = document.querySelectorAll('.cmd-figure');
//     items.forEach(item => {
//         if (filter === 'all' || item.dataset.category === filter) {
//             item.style.display = 'block';
//         } else {
//             item.style.display = 'none';
//         }
//     });
// }

// === ЗАПУСК ПРИ ЗАГРУЗКЕ СТРАНИЦЫ ===
document.addEventListener('DOMContentLoaded', init);

// === ОБРАБОТЧИК ОШИБОК ===
window.addEventListener('error', function(e) {
    console.error('❌ Ошибка JavaScript:', e.error);
    showMessage('Произошла ошибка при загрузке скрипта', 'error');
});

// === ОБРАБОТКА ОФФЛАЙН РЕЖИМА ===
window.addEventListener('offline', function() {
    showMessage('Отсутствует интернет-соединение', 'error');
});

window.addEventListener('online', function() {
    showMessage('Соединение восстановлено', 'success');
});

// === ДОБАВЛЯЕМ CSS ДЛЯ АНИМАЦИЙ ===
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    .cmd-modal {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.8);
        z-index: 1001;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    .cmd-modal-content {
        background: var(--bg-dark);
        border: 2px solid var(--border-color);
        padding: 20px;
        max-width: 90%;
        max-height: 90%;
        position: relative;
    }
    
    .cmd-modal-close {
        position: absolute;
        top: 10px;
        right: 15px;
        color: var(--text-primary);
        font-size: 24px;
        cursor: pointer;
    }
    
    .cmd-modal-close:hover {
        color: var(--accent-blue);
    }
    
    .cmd-modal-content img {
        max-width: 100%;
        max-height: 70vh;
    }
`;
document.head.appendChild(style);

console.log(`✅ JavaScript загружен для ${SITE_TITLE}`);