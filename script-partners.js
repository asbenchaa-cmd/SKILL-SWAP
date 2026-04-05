/* ===== SKILL SWAP - PARTNERS PAGE SCRIPT ===== */

const partners = [
  {
    name: "يوسف", city: "وهران", online: true, rating: "4.9",
    gives: "تطوير واجهات الويب (React)", wants: "التصوير السينمائي",
    tags: ["JavaScript", "Tailwind", "SEO"],
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCYyHXShb8sMWhZ5nllD8SkQ0IRbGAyMxHwMrets2FZPFO6WoXpkcwJEkUxyrMCua0s5gnDW7voe97Qrw2UluFSqaxmXglj8hy1lIhBC3wABRKW0hdMOcrZrqVxTFoW4kiPi0DYNH_3nrfaJWAQgXelFlFgObO9nbXkbwBX1kpjKxZqOgT5yNVuJOwnH7Ctaboh_O9ePVYHyZCOfvQQaljS1MIRuoogYN9Y2-dsz2y0H8yXUK248QfTfFjlCqw5DxyBg517GkhEt_w"
  },
  {
    name: "لينا", city: "الجزائر", online: false, rating: "5.0",
    gives: "تصميم الهوية البصرية (Branding)", wants: "اللغة الألمانية",
    tags: ["Illustrator", "Logo Design"],
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBfwr_VCcS1fLqK1nq12OR79CcoFfGUY5bXIos8IvhejtUBO-RqQCZUVBGWyscfIpnygaNB-8fQLlXJLfQr0qq1mlIRqrfSbP16xCbA_y38EEhuAlrxwDrIFkiM6ncujdiYoKaQrK0IAQ41AZFfxqymPi8f2CKpbmyVmsjaF9w3dMAOytQ7KlyOeDwCXYL5brdNcHyPWTF_92Xphny2orae6gtJp7oLAohEo7dnxIQpac9kAppn4Ty49MEO3pfBaNmYI_fHldqOZJg"
  },
  {
    name: "سامي", city: "قسنطينة", online: true, rating: "4.8",
    gives: "تحليل البيانات (Python)", wants: "صناعة المحتوى الرقمي",
    tags: ["Pandas", "Statistics"],
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAnxH7iDjpgOjM2ZWLI6vFt7yHZpI7-X452IS4TsjEBfd7HCnq7ifb0qzUk40JDr6Cxj7-syfTEzesK2XbWHXUQhvbjIaYcQedPPipE7eBHsSkf3v2NBkGzq1EQrVHKDqjmcnMhiTRkR_Uo5c5oZ5PkNtLlW_9Xp1CHyeqNU33cxxA29kv389asFs9nMaBUGL0SfCZkCmo8l4EtX6Y24JRnXPfAHC4zDDNbG5qxwpyYAPUPRiwCS57oxTni2QyChnmtnSywqbaMAa0"
  },
  {
    name: "فاطمة", city: "عنابة", online: true, rating: "4.7",
    gives: "التسويق عبر البريد الإلكتروني", wants: "أساسيات UI/UX",
    tags: ["Mailchimp", "Copywriting"],
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAp3LULkio3U4ueQjtjTu-Dbd8fuYyciHJxDJKQY2tAnsmHj0VfSKcBgbNWq7uVm8F5zydsUDiKKMLrYr4-_2kWY8QYBlpNlaX4gFf6x5TubPpCVfl-Ri0fr5SrvqVJXsX9ravXpZ9MxA7NNpl-sL8MHgdhrQK2-ReA2cNtGyYu9ApHE3tcNE9JII4pRoq3_aE6beRlQ_rGkLX-J_0d_mIu2uzEqMKb8v0wF-gS0Fx3YKKRvvXhWdo0xzWeltBhiNbIABIISK2W-bM"
  },
  {
    name: "أمين", city: "سطيف", online: false, rating: "4.9",
    gives: "تحرير الفيديو (Premiere Pro)", wants: "إدارة المشاريع الرشيقة",
    tags: ["After Effects", "Color Grading"],
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCS6VdYsffJ2HZiuh26g-0k8qqzU0laNGyPxBjNWIFftDfH_p6CWgfrK-zQnBduQIFha58UpIjN5yIm7FhxgQJHnEuPw6wqcYbQImmPGUTlvyDQNC0Q8zduwaBI8_yUeCkQwojwl7NskR2w42VQYAu5at4QxyBx8ksSoZC2ZLLtZnk-JOl-VHb_VqPe12c3OmqPp-wrg9JPWVzzBnvzokvV12JClMlHK6fzlOvLYGVYElLRcziqv-zm-Zyq-jsW6OkUf6XhWrd0bdk"
  },
  {
    name: "مريم", city: "تلمسان", online: true, rating: "5.0",
    gives: "كتابة المقالات الأدبية", wants: "تصميم المواقع (Webflow)",
    tags: ["Content Writing", "SEO"],
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBOE7Thp9XjKBtGaYo4y6tN9RF4nmKONkmxdP9n6RS_TRsp9ZzmiT7Z_HBqG0Pdm9hb7G6BBHbbPhnN0MGsqr9MA-UouKAbgCJ4rCPZmYMGzy5hw-UmrkinbyORTJHL9XCeN4y0PqSbYB0R8x5QHQmkEOr-63cJwHGzhDE2NB48HYXhsgXycnlrIwTmmFFYi7-ypkUcMo11klQAfWIdzN7ExnWxzs5ScpiGYNKFpf0ghQfaTew4BYTy-3WqfgdGWdbsZNeiupSVFDA"
  },
  {
    name: "كريم", city: "بجاية", online: false, rating: "4.6",
    gives: "إدارة منصات التواصل الاجتماعي", wants: "تحليل البيانات الضخمة",
    tags: ["Instagram", "Facebook Ads"],
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBWhrVKQ6OOtl_aHxwXdx7DeHQvbbWZTScxuY6jptF9HRytK6HHSER1artKOttFt02vuCgM-3yUB7rARcg2i1-MC04yO9vLraTJOkaAQOeAuAvQymCuYobnLHM97victoJ1F7xK71zPgIebEbtROuan5VVsSxyG4QndXOsog01iehk_xn6gKPDdm7mWBSAjCrV9DTefcKfWbcJR4Je5LkD-q_mwGb2JaqALptQ6hz4zoJEQIbNvHce2Byw3b_7uhtkiQN4gmi3Ra3I"
  },
  {
    name: "منير", city: "ورقلة", online: true, rating: "4.9",
    gives: "تحسين محركات البحث (SEO)", wants: "اللغة الإنجليزية للأعمال",
    tags: ["Google Analytics", "Ahrefs"],
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDLl7mjHoi2B5Q2_kA7LcaAJN5LU6WGEND1zqU3kfOAObf6aS25qmXM1jhDo3fZbLRDDFfQJij82rUlJ8y_-q3xlE753yhSliIiG-ESxBnKvv6p1GwotlVN54VPHGs1Kyj_j5cgXPZACHQfMXGEOvZISpaDNmwCyRsfx883XjvrnMI8w0l6C9Zx8wP-FhfReB-IVq7S1bkDK7KbwNRysJuiEmw-BrTPvLppUHVGsIuzCUSF77g2XWFqoVM2fFyv-SKkHAn03XrqA08"
  }
];

// ── Render Partners ─────────────────────────────────────────────
function renderPartners(cityFilter = 'all') {
  const grid = document.getElementById('partners-grid');
  grid.innerHTML = '';

  const filtered = cityFilter === 'all' ? partners : partners.filter(p => p.city === cityFilter);

  filtered.forEach((p, i) => {
    const card = document.createElement('div');
    card.className = 'partner-card group relative bg-surface-container-low rounded-[2rem] p-6 border border-outline-variant/10 hover:bg-surface-container-high';
    card.style.animationDelay = `${i * 0.08}s`;
    card.setAttribute('data-city', p.city);
    card.innerHTML = `
      <div class="relative mb-6">
        <div class="w-24 h-24 mx-auto rounded-2xl overflow-hidden ring-4 ring-primary/20 group-hover:ring-primary/40 transition-all ring-photo">
          <img class="w-full h-full object-cover" src="${p.img}" alt="${p.name}"/>
        </div>
        <div class="absolute bottom-1 right-1/2 translate-x-1/2 translate-y-1/2 ${p.online ? 'bg-green-500' : 'bg-gray-500'} w-4 h-4 rounded-full border-2 border-surface-container-low" title="${p.online ? 'متصل' : 'غير متصل'}"></div>
      </div>
      <div class="text-center mb-6">
        <h3 class="text-xl font-bold font-headline mb-1">${p.name}</h3>
        <div class="flex items-center justify-center gap-1 text-sm text-on-surface-variant">
          <span class="material-symbols-outlined text-[16px]">location_on</span>
          <span>${p.city}</span>
        </div>
      </div>
      <div class="space-y-4 mb-6">
        <div class="p-3 rounded-xl bg-surface-container-lowest/50">
          <p class="text-[10px] uppercase tracking-wider text-primary font-bold mb-1">يقدم مهارة:</p>
          <p class="text-sm font-semibold">${p.gives}</p>
        </div>
        <div class="p-3 rounded-xl bg-secondary/5">
          <p class="text-[10px] uppercase tracking-wider text-secondary font-bold mb-1">يريد تعلم:</p>
          <p class="text-sm font-semibold">${p.wants}</p>
        </div>
      </div>
      ${p.tags.length ? `<div class="flex flex-wrap gap-2 mb-6 justify-center">
        ${p.tags.map(t => `<span class="px-2 py-1 bg-surface-variant/40 rounded-lg text-[10px] font-bold text-on-surface-variant">${t}</span>`).join('')}
      </div>` : ''}
      <div class="flex items-center justify-between mt-auto">
        <div class="flex items-center gap-1">
          <span class="material-symbols-outlined text-secondary text-[18px]" style="font-variation-settings:'FILL' 1;">star</span>
          <span class="font-bold text-sm">${p.rating}</span>
        </div>
        <button class="contact-btn maghreb-glow text-on-primary-container px-4 py-2 rounded-xl text-sm font-bold active:scale-95 transition-transform" onclick="contactPartner('${p.name}')">تواصل للتبادل</button>
      </div>
    `;
    grid.appendChild(card);
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="col-span-4 text-center py-16 text-on-surface-variant text-lg">لا يوجد شركاء في هذه الولاية حالياً 😕</div>`;
  }
}

function contactPartner(name) {
  showToast(`✅ تم إرسال طلب التبادل إلى ${name}! سيتواصل معك قريباً.`);
}
window.contactPartner = contactPartner;

// ── City Filter ─────────────────────────────────────────────────
document.getElementById('city-filter')?.addEventListener('change', function() {
  renderPartners(this.value);
});

// ── AI Smart Matching ──────────────────────────────────────────
document.getElementById('ai-match-btn')?.addEventListener('click', () => {
  showToast('🤖 الذكاء الاصطناعي يبحث عن أفضل شريك لك... انتظر قليلاً!');
  setTimeout(() => {
    showToast('🎯 وجدنا لك 3 شركاء مثاليين في وهران وسطيف!');
  }, 2500);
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

// ── Init ──────────────────────────────────────────────────────
renderPartners();
