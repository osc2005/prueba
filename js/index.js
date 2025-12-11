document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const body = document.body;
    
    if (menuToggle && navLinks) {
        const menuOverlay = document.createElement('div');
        menuOverlay.className = 'menu-overlay';
        document.body.appendChild(menuOverlay);
        
        function toggleMenu() {
            menuToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
            menuOverlay.classList.toggle('active');
            body.classList.toggle('menu-open');
        }
        
        menuToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            toggleMenu();
        });
        
        menuOverlay.addEventListener('click', function() {
            if (navLinks.classList.contains('active')) {
                toggleMenu();
            }
        });
        
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', function() {
                if (navLinks.classList.contains('active')) {
                    toggleMenu();
                }
            });
        });
        
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && navLinks.classList.contains('active')) {
                toggleMenu();
            }
        });
    }
    
    const navbar = document.getElementById('mainNavbar');
    
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }
    
    const backToTopBtn = document.querySelector('.back-to-top');
    
    if (backToTopBtn) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 300) {
                backToTopBtn.classList.add('active');
            } else {
                backToTopBtn.classList.remove('active');
            }
        });
        
        backToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    const animatedElements = document.querySelectorAll('.service, .trainer-card, .comment-card, .reveal-animation');
    
    function checkScroll() {
        animatedElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.classList.add('active');
            }
        });
    }
    
    checkScroll();
    window.addEventListener('scroll', checkScroll);
    
    const currentYearElements = document.querySelectorAll('.current-year');
    if (currentYearElements.length > 0) {
        const currentYear = new Date().getFullYear();
        currentYearElements.forEach(element => {
            element.textContent = currentYear;
        });
    }
    
    const stars = document.querySelectorAll('.stars i');
    const ratingValue = document.getElementById('ratingValue');
    
    if (stars && stars.length > 0) {
        if (stars[0]) {
            stars[0].classList.remove('far');
            stars[0].classList.add('fas', 'active');
        }
        
        stars.forEach(star => {
            star.addEventListener('click', function() {
                const rating = this.getAttribute('data-rating');
                if (ratingValue) ratingValue.value = rating;
                
                stars.forEach(s => {
                    if (s.getAttribute('data-rating') <= rating) {
                        s.classList.remove('far');
                        s.classList.add('fas', 'active');
                    } else {
                        s.classList.remove('fas', 'active');
                        s.classList.add('far');
                    }
                });
            });
            
            star.addEventListener('mouseover', function() {
                const rating = this.getAttribute('data-rating');
                stars.forEach(s => {
                    if (s.getAttribute('data-rating') <= rating) {
                        s.classList.add('hover');
                    }
                });
            });
            
            star.addEventListener('mouseout', function() {
                stars.forEach(s => {
                    s.classList.remove('hover');
                });
            });
        });
    }
    
    const commentForm = document.getElementById('commentForm');
    if (commentForm) {
        commentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = this.querySelector('input[type="text"]').value;
            const email = this.querySelector('input[type="email"]').value;
            const rating = ratingValue ? ratingValue.value : '5';
            const comment = this.querySelector('textarea').value;
            
            if (!name || !email || !comment) {
                alert('Por favor, completa todos los campos requeridos.');
                return;
            }
            
            alert(`¡Gracias por tu comentario, ${name}! Tu calificación de ${rating} estrellas ha sido registrada.`);
            
            this.reset();
            
            if (stars) {
                stars.forEach(star => {
                    star.classList.remove('fas', 'active');
                    star.classList.add('far');
                });
                
                if (stars[0]) {
                    stars[0].classList.remove('far');
                    stars[0].classList.add('fas', 'active');
                }
            }
            
            if (ratingValue) {
                ratingValue.value = '5';
            }
        });
    }
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href !== '#' && href.startsWith('#')) {
                e.preventDefault();
                
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    if (navLinks && navLinks.classList.contains('active')) {
                        menuToggle.click();
                    }
                    
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    document.querySelectorAll('form').forEach(form => {
        form.addEventListener('submit', function(e) {
            if (this.id !== 'commentForm') {
                e.preventDefault();
            }
        });
    });
    
    if ('ontouchstart' in window) {

        document.body.classList.add('touch-device');
        
        // Mejorar la respuesta táctil en botones
        document.querySelectorAll('button, .hero-btn, .about-btn, .history-btn, .submit-btn').forEach(button => {
            button.addEventListener('touchstart', function() {
                this.classList.add('touch-active');
            });
            
            button.addEventListener('touchend', function() {
                this.classList.remove('touch-active');
            });
        });
    }
});

window.addEventListener('load', function() {
    setTimeout(function() {
        document.querySelectorAll('.hero-content h3').forEach(el => {
            el.style.opacity = '1';
        });
    }, 400);
    
    setTimeout(function() {
        document.querySelectorAll('.hero-content h1').forEach(el => {
            el.style.opacity = '1';
        });
    }, 700);
    
    setTimeout(function() {
        document.querySelectorAll('.hero-btn').forEach(el => {
            el.style.opacity = '1';
        });
    }, 1200);
});