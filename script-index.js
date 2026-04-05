/* ===== SKILL SWAP - INDEX PAGE SCRIPT ===== */

// ── Mobile Menu ──────────────────────────────────────────────
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const closeMenu = document.getElementById('close-menu');
const backdrop = document.getElementById('mobile-menu-backdrop');

function openMenu() {
    mobileMenu.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeMenuFn() {
    mobileMenu.classList.add('hidden');
    document.body.style.overflow = '';
}

menuToggle?.addEventListener('click', openMenu);
closeMenu?.addEventListener('click', closeMenuFn);
backdrop?.addEventListener('click', closeMenuFn);

// Close on ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenuFn();
});

// ── Toast Notification ───────────────────────────────────────
function showToast(msg = 'تم بنجاح!', duration = 3000) {
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toast-msg');
    if (!toast) return;
    toastMsg.textContent = msg;
    toast.classList.remove('hidden');
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.classList.add('hidden'), 300);
    }, duration);
}
window.showToast = showToast;

// ── Scroll Reveal (Step Items) ──────────────────────────────
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll('.step-item').forEach(el => observer.observe(el));

// ── Nav Scroll Effect ───────────────────────────────────────
const nav = document.querySelector('nav');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        nav.style.boxShadow = '0 8px 32px rgba(11,19,38,0.8)';
    } else {
        nav.style.boxShadow = '0 8px 32px rgba(11,19,38,0.5)';
    }
});

// ── Counter Animation ───────────────────────────────────────
function animateCounter(el, target, duration = 1500) {
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
        start += step;
        if (start >= target) {
            el.textContent = target.toLocaleString('ar-DZ');
            clearInterval(timer);
        } else {
            el.textContent = Math.floor(start).toLocaleString('ar-DZ');
        }
    }, 16);
}

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counters = entry.target.querySelectorAll('.counter');
            counters.forEach(counter => {
                const target = parseInt(counter.getAttribute('data-target'));
                animateCounter(counter, target);
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.grid.grid-cols-2.md\\:grid-cols-4');
if (statsSection) statsObserver.observe(statsSection);

// ── CTA Button ripple effect ─────────────────────────────────
document.querySelectorAll('button, a.rounded-full').forEach(btn => {
    btn.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        ripple.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(255,255,255,0.2);
            width: 10px; height: 10px;
            left: ${e.clientX - rect.left - 5}px;
            top: ${e.clientY - rect.top - 5}px;
            transform: scale(0);
            animation: ripple 0.4s ease-out forwards;
            pointer-events: none;
        `;
        if (getComputedStyle(this).position === 'static') {
            this.style.position = 'relative';
        }
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        setTimeout(() => ripple.remove(), 400);
    });
});

// Add ripple keyframe
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to { transform: scale(20); opacity: 0; }
    }
`;
document.head.appendChild(style);
