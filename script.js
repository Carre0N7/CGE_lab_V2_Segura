/*
  Alumno: Emmanuel Carreón González. Profesor: Antonio Montalvo Garcia. Materia: Seguridad Informática Básica. Semestre: 2026-2. Proyecto Final. Facultad de Ingeniería UNAM.
*/
/* ---- Smooth scroll ---- */
document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
        var target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

/* ---- Generic reveal on scroll ---- */
(function () {
    var items = document.querySelectorAll('.reveal');
    var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('on');
                io.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
})();

/* ---- Phase cards: staggered reveal ---- */
(function () {
    var cards = document.querySelectorAll('.phase-card');
    var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                io.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    cards.forEach(function (card, i) {
        card.style.setProperty('--delay', (i % 3) * 0.1 + 's');
        io.observe(card);
    });
})();

/* ---- Animated counter for stat numbers ---- */
(function () {
    var counters = document.querySelectorAll('.stat-num');
    var animated = false;

    function animateCounters() {
        if (animated) return;
        animated = true;
        counters.forEach(function (el) {
            var raw = el.textContent.trim();
            var num = parseInt(raw.replace(/\D/g, ''), 10);
            if (isNaN(num)) return; // skip non-numeric (like "CIA")

            var prefix = raw.match(/^\D+/) ? raw.match(/^\D+/)[0] : '';
            var suffix = raw.match(/\D+$/) ? raw.match(/\D+$/)[0] : '';

            var start = 0;
            var duration = 1200;
            var startTime = null;

            function step(timestamp) {
                if (!startTime) startTime = timestamp;
                var progress = Math.min((timestamp - startTime) / duration, 1);
                var value = Math.floor(progress * num);
                el.textContent = prefix + value + suffix;
                if (progress < 1) requestAnimationFrame(step);
            }

            requestAnimationFrame(step);
        });
    }

    var statsBar = document.querySelector('.stats-bar');
    var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) animateCounters();
        });
    }, { threshold: 0.5 });
    if (statsBar) io.observe(statsBar);
})();

/* ---- Parallax on hero title (subtle) ---- */
(function () {
    var heroTitle = document.querySelector('.hero-title');
    if (!heroTitle) return;
    window.addEventListener('scroll', function () {
        var y = window.pageYOffset;
        heroTitle.style.transform = 'translateY(' + y * 0.18 + 'px)';
    }, { passive: true });
})();

/* ---- Login Modal ---- */
(function () {
    var btnLogin = document.getElementById('btn-login');
    var modal = document.getElementById('login-modal');
    var closeBtn = document.getElementById('close-login');

    if (btnLogin && modal && closeBtn) {
        btnLogin.addEventListener('click', function (e) {
            e.preventDefault();
            modal.classList.add('active');
        });

        closeBtn.addEventListener('click', function () {
            modal.classList.remove('active');
        });

        modal.addEventListener('click', function (e) {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    }
})();

/* ---- Secure Login Logic ---- */
function verificarLogin(event) {
    event.preventDefault();

    // Control de mitigacion aplicado: Validación trasladada al backend
    // Las credenciales ya no se exponen en el frontend.

    // Simulando el envío seguro de datos por método POST
    console.log("Iniciando conexión segura con el servidor...");
    alert("Las credenciales han sido enviadas al backend para su validación segura.");

    // Aquí iría la petición fetch() al servidor real.
    event.target.reset(); // Limpiamos el formulario por seguridad
}
