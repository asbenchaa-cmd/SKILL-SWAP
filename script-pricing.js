/* ===== SKILL SWAP - PRICING PAGE SCRIPT ===== */

// ── Billing Toggle ────────────────────────────────────────────
let isYearly = false;

const toggle = document.getElementById('billing-toggle');
const knob = document.getElementById('toggle-knob');
const labelMonthly = document.getElementById('label-monthly');
const labelYearly = document.getElementById('label-yearly');
const prices = document.querySelectorAll('.price-monthly');
const billingLabels = document.querySelectorAll('.billing-label');

toggle?.addEventListener('click', () => {
    isYearly = !isYearly;

    // Move knob
    if (isYearly) {
        knob.style.left = 'calc(100% - 28px)';
        toggle.style.background = 'rgba(107, 216, 203, 0.2)';
        labelMonthly.style.color = 'rgba(218,226,253,0.4)';
        labelYearly.style.color = '#dae2fd';
        billingLabels.forEach(l => l.textContent = 'دج/سنة');
    } else {
        knob.style.left = '4px';
        toggle.style.background = '';
        labelMonthly.style.color = '#dae2fd';
        labelYearly.style.color = 'rgba(218,226,253,0.5)';
        billingLabels.forEach(l => l.textContent = 'دج/شهر');
    }

    // Update prices with animation
    prices.forEach(el => {
        const monthly = parseInt(el.getAttribute('data-monthly'));
        const yearly = parseInt(el.getAttribute('data-yearly'));
        const target = isYearly ? yearly : monthly;

        el.classList.add('price-flash');
        setTimeout(() => {
            if (target === 0) {
                el.textContent = '0';
            } else {
                el.textContent = target.toLocaleString('ar-DZ');
            }
            el.classList.remove('price-flash');
        }, 150);
    });
});

// ── Subscribe ─────────────────────────────────────────────────
function subscribe(plan) {
    const billing = isYearly ? 'سنوي' : 'شهري';
    showToast(`✅ تم اختيار خطة ${plan} - الدفع ${billing}`);
}
window.subscribe = subscribe;

// ── Payment Methods ───────────────────────────────────────────
document.querySelectorAll('.payment-card').forEach(card => {
    card.addEventListener('click', function() {
        const method = this.querySelector('h4').textContent;
        showToast(`💳 اخترت طريقة الدفع: ${method}`);
    });
});

// ── Toast ─────────────────────────────────────────────────────
function showToast(msg = 'تم بنجاح!', duration = 3500) {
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

// ── Mobile Menu ───────────────────────────────────────────────
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const closeMenuBtn = document.getElementById('close-menu');
const mobileBackdrop = document.getElementById('mobile-menu-backdrop');

menuToggle?.addEventListener('click', () => { mobileMenu.classList.remove('hidden'); document.body.style.overflow = 'hidden'; });
function closeMobileMenu() { mobileMenu.classList.add('hidden'); document.body.style.overflow = ''; }
closeMenuBtn?.addEventListener('click', closeMobileMenu);
mobileBackdrop?.addEventListener('click', closeMobileMenu);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMobileMenu(); });
