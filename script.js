document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const nav = document.querySelector('.nav');

    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', () => {
            nav.classList.toggle('active');
            const icon = mobileMenuToggle.querySelector('i');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
        });
    }

    // Close mobile menu when a link is clicked
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
            const icon = mobileMenuToggle.querySelector('i');
            icon.classList.add('fa-bars');
            icon.classList.remove('fa-times');
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.header-content')) {
            nav.classList.remove('active');
            const icon = mobileMenuToggle.querySelector('i');
            icon.classList.add('fa-bars');
            icon.classList.remove('fa-times');
        }
    });

    // Portfolio Data
    const projects = {
        '1': {
            title: 'Жилой дом 113 м²',
            type: 'Жилой дом',
            area: '113 м²',
            description: 'Компактный и функциональный жилой дом для небольшой семьи. Проект выполнен в Revit с учетом всех современных требований к энергоэффективности и комфорту. Оптимальное использование пространства, просторная гостиная и две спальни.',
            image: 'images/project1.jpg'
        },
        '2': {
            title: 'Жилой дом 156 м²',
            type: 'Жилой дом',
            area: '156 м²',
            description: 'Современный загородный дом с террасой. Продуманная планировка включает мастер-спальню, детские комнаты и большую кухню-столовую. Конструктив адаптирован под сейсмические условия Крыма.',
            image: 'images/project2.jpg'
        },
        '3': {
            title: 'Жилой дом 210 м²',
            type: 'Жилой дом',
            area: '210 м²',
            description: 'Двухэтажный особняк в классическом стиле. Проект включает в себя гараж на два автомобиля, кабинет и просторную зону отдыха. Полная BIM-модель позволила точно рассчитать объемы материалов и избежать ошибок при строительстве.',
            image: 'images/project3.jpg'
        },
        '4': {
            title: 'Жилой дом 322 м²',
            type: 'Жилой дом',
            area: '322 м²',
            description: 'Представительский загородный дом для большой семьи. Сложная архитектура фасадов, панорамное остекление и высокие потолки. Проект прошел все необходимые согласования и регистрацию.',
            image: 'images/project4.jpg'
        },
        '5': {
            title: 'Инвестиционный дом (тип А)',
            type: 'Инвестиционный проект',
            area: '180 м²',
            description: 'Проект дома, специально разработанный для сдачи в аренду. Максимальная ликвидность, износостойкие материалы и планировка, ориентированная на комфорт отдыхающих. Высокая окупаемость за счет грамотных проектных решений.',
            image: 'images/project5.jpg'
        },
        '6': {
            title: 'Инвестиционный дом (тип Б)',
            type: 'Инвестиционный проект',
            area: '240 м²',
            description: 'Вариант инвестиционного дома с разделением на несколько автономных блоков. Идеальное решение для гостиничного бизнеса на Юге России. Учтены все нормы пожарной безопасности и требования к коммерческим объектам.',
            image: 'images/project6.jpg'
        },
        '7': {
            title: 'Физкультурно-оздоровительный комплекс',
            type: 'Коммерческая недвижимость',
            area: '953 м²',
            description: 'Крупный общественный объект. Проектирование велось с соблюдением строгих норм РФ для спортивных сооружений. Включает в себя залы для тренировок, раздевалки, административные помещения и зоны ожидания.',
            image: 'images/project7.jpg'
        },
        '8': {
            title: 'Торговое здание (Магазин)',
            type: 'Коммерческая недвижимость',
            area: '400 м²',
            description: 'Современное здание магазина с открытой планировкой. Конструкция позволяет легко адаптировать пространство под нужды различных арендаторов. Проект выполнен в Revit, что упростило координацию инженерных сетей.',
            image: 'images/project8.jpg'
        },
        '9': {
            title: 'Жилой дом 185 м²',
            type: 'Жилой дом',
            area: '185 м²',
            description: 'Уютный семейный дом с акцентом на экологичность и связь с природой. Большие окна, натуральные материалы в отделке фасадов. Проект адаптирован под сложный рельеф участка.',
            image: 'images/project9.jpg'
        }
    };

    // Modal Functionality
    const modal = document.getElementById('portfolio-modal');
    const modalImg = document.getElementById('modal-img');
    const modalTitle = document.getElementById('modal-title');
    const modalType = document.getElementById('modal-type');
    const modalArea = document.getElementById('modal-area');
    const modalDesc = document.getElementById('modal-desc');
    const closeBtn = document.querySelector('.close-modal');
    const closeBtnAlt = document.querySelector('.close-modal-btn');

    document.querySelectorAll('.portfolio-card').forEach(card => {
        card.addEventListener('click', () => {
            const projectId = card.getAttribute('data-project');
            const data = projects[projectId];

            if (data) {
                modalImg.src = data.image;
                modalImg.alt = data.title;
                modalTitle.textContent = data.title;
                modalType.textContent = data.type;
                modalArea.textContent = data.area;
                modalDesc.textContent = data.description;
                
                modal.style.display = 'block';
                document.body.style.overflow = 'hidden'; // Prevent scrolling
            }
        });
    });

    const closeModal = () => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    };

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (closeBtnAlt) closeBtnAlt.addEventListener('click', closeModal);

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Form Handling (Visual Feedback)
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            // We let the form submit to FormSubmit.co
            // But we can show a "Sending..." state
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            
            submitBtn.disabled = true;
            submitBtn.textContent = 'Отправка...';
            
            // Note: Since it's a standard form submit, the page will redirect.
            // If the user wants AJAX, we would use fetch() here.
        });
    }

    // Header scroll effect
    window.addEventListener('scroll', () => {
        const header = document.querySelector('.header');
        if (window.scrollY > 50) {
            header.style.padding = '10px 0';
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.15)';
        } else {
            header.style.padding = '15px 0';
            header.style.backgroundColor = '#ffffff';
            header.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
        }
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && document.querySelector(href)) {
                e.preventDefault();
                const target = document.querySelector(href);
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});
