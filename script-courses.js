/* ===== SKILL SWAP - COURSES PAGE SCRIPT ===== */

// ── Course Data ────────────────────────────────────────────────
const courses = [
  {
    id: 1,
    title: "Python للمبتدئين من الصفر إلى الاحتراف",
    category: "برمجة",
    emoji: "🐍",
    gradient: "from-[#2b5876] to-[#4e4376]",
    level: "مبتدئ",
    hours: "45 ساعة",
    students: "1,240 طالب",
    rating: "4.9",
    instructor: "أيمن حداد",
    instructorTitle: "مهندس برمجيات | 8 سنوات خبرة",
    instructorBio: "مهندس برمجيات يعمل حالياً في شركة Sonatrach Digital. درّس أكثر من 1000 طالب في Python وعلوم البيانات. حاصل على شهادة Google Professional Data Engineer.",
    instructorInitial: "أ",
    desc: "تعلم Python من الصفر حتى تبني مشاريع حقيقية في تحليل البيانات والتشغيل الآلي. الكورس مقسّم لمسارين: مسار مجاني للأساسيات ومسار VIP مع متابعة شخصية.",
    curriculum: [
      "أساسيات Python: المتغيرات، الشروط، الحلقات",
      "البرمجة كائنية التوجه (OOP)",
      "العمل مع الملفات وقواعد البيانات",
      "مكتبات NumPy و Pandas للبيانات",
      "مشروع تخرج: تحليل سوق العمل الجزائري"
    ],
    sessions: [
      { type: "حصص جماعية", price: "مجاني", icon: "👥", desc: "دروس مسجلة + مجموعة دعم" },
      { type: "VIP حصة خاصة", price: "1500 دج/ساعة", icon: "⭐", desc: "جلسة 1-1 مع المدرب مباشرة" },
      { type: "Bootcamp مكثف", price: "8000 دج/شهر", icon: "🚀", desc: "3 أشهر تدريب مكثف مع مشروع" }
    ]
  },
  {
    id: 2,
    title: "Figma / UI Design Mastery",
    category: "تصميم",
    emoji: "🎨",
    gradient: "from-[#8e2de2] to-[#4a00e0]",
    level: "متوسط",
    hours: "32 ساعة",
    students: "850 طالب",
    rating: "4.8",
    instructor: "مريم بلقاسم",
    instructorTitle: "مصممة UI/UX | 5 سنوات خبرة",
    instructorBio: "مصممة UI/UX تعمل لحساب عملاء من أوروبا. خبيرة في Figma و Adobe XD. حاصلة على شهادة Google UX Design.",
    instructorInitial: "م",
    desc: "إتقان Figma من الصفر حتى تصميم تطبيقات احترافية. ستتعلم نظريات التصميم، الألوان، التايبوغرافي، وكيفية بناء نظام تصميم متكامل.",
    curriculum: [
      "أساسيات Figma: الأدوات والواجهة",
      "نظريات التصميم والألوان",
      "Components و Auto Layout",
      "Prototyping والتأثيرات التفاعلية",
      "مشروع: تصميم تطبيق Delivery"
    ],
    sessions: [
      { type: "حصص جماعية", price: "مجاني", icon: "👥", desc: "دروس مسجلة + مجموعة دعم" },
      { type: "VIP حصة خاصة", price: "2000 دج/ساعة", icon: "⭐", desc: "جلسة 1-1 مع المصممة مباشرة" },
      { type: "ورشة عمل", price: "5000 دج", icon: "🎯", desc: "يوم كامل تدريب مكثف" }
    ]
  },
  {
    id: 3,
    title: "English for Professionals",
    category: "لغات",
    emoji: "🌍",
    gradient: "from-[#f2994a] to-[#f2c94c]",
    level: "متقدم",
    hours: "28 ساعة",
    students: "2,100 طالب",
    rating: "4.7",
    instructor: "ياسين منصوري",
    instructorTitle: "مدرب لغة إنجليزية | IELTS 8.0",
    instructorBio: "حاصل على IELTS 8.0 وخبرة 6 سنوات في تدريس الإنجليزية للمحترفين. ساعد أكثر من 500 طالب في الحصول على فرص عمل دولية.",
    instructorInitial: "ي",
    desc: "تطوير مهاراتك في اللغة الإنجليزية للبيئة المهنية. التركيز على المحادثة، كتابة الإيميلات، والمقابلات الوظيفية باللغة الإنجليزية.",
    curriculum: [
      "المحادثة المهنية والعروض التقديمية",
      "كتابة الإيميلات والتقارير",
      "تحضير المقابلات الوظيفية",
      "مصطلحات التقنية والأعمال",
      "محاكاة مقابلات وظيفية حقيقية"
    ],
    sessions: [
      { type: "حصص جماعية", price: "مجاني", icon: "👥", desc: "دروس مسجلة + مجموعة دعم" },
      { type: "VIP حصة خاصة", price: "1200 دج/ساعة", icon: "⭐", desc: "جلسة محادثة 1-1 مع المدرب" },
      { type: "برنامج مكثف", price: "6000 دج/شهر", icon: "🚀", desc: "2 جلسات أسبوعياً لمدة شهر" }
    ]
  },
  {
    id: 4,
    title: "Digital Marketing Bootcamp",
    category: "تسويق",
    emoji: "📈",
    gradient: "from-[#00b09b] to-[#96c93d]",
    level: "مبتدئ",
    hours: "40 ساعة",
    students: "950 طالب",
    rating: "4.9",
    instructor: "ليلى عثماني",
    instructorTitle: "مديرة تسويق رقمي | 7 سنوات",
    instructorBio: "مديرة تسويق رقمي لكبرى الشركات الجزائرية. خبيرة في SEO, Social Media, و Google Ads. دربت أكثر من 800 طالب.",
    instructorInitial: "ل",
    desc: "إطلاق مسيرتك في التسويق الرقمي من الصفر. ستتعلم كيف تسوّق عبر الإنترنت وتحصل على عملاء من خلال مختلف القنوات الرقمية.",
    curriculum: [
      "أساسيات التسويق الرقمي",
      "إدارة منصات التواصل الاجتماعي",
      "SEO وتحسين محركات البحث",
      "Google Ads وحملات الإعلانات",
      "مشروع: إطلاق حملة تسويقية حقيقية"
    ],
    sessions: [
      { type: "حصص جماعية", price: "مجاني", icon: "👥", desc: "دروس مسجلة + مجموعة دعم" },
      { type: "Bootcamp", price: "7000 دج/شهر", icon: "🚀", desc: "تدريب مكثف مع مشاريع حقيقية" },
      { type: "استشارة خاصة", price: "2500 دج/جلسة", icon: "⭐", desc: "استشارة مخصصة لمشروعك" }
    ]
  },
  {
    id: 5,
    title: "Excel & Power BI Masterclass",
    category: "أعمال",
    emoji: "📊",
    gradient: "from-[#4b6cb7] to-[#182848]",
    level: "متوسط",
    hours: "25 ساعة",
    students: "540 طالب",
    rating: "4.6",
    instructor: "كمال زيتوني",
    instructorTitle: "محلل بيانات أعمال | 10 سنوات",
    instructorBio: "محلل بيانات أعمال في شركة دولية. خبير في Excel المتقدم وPower BI. ساعد أكثر من 300 محترف في اتخاذ قرارات مبنية على البيانات.",
    instructorInitial: "ك",
    desc: "إتقان Excel المتقدم وPower BI لتحليل البيانات وإنشاء تقارير احترافية تساعد في اتخاذ القرارات.",
    curriculum: [
      "Excel المتقدم: الصيغ والدوال",
      "Pivot Tables والتحليل السريع",
      "Power Query وتحويل البيانات",
      "Power BI: إنشاء لوحات المعلومات",
      "مشروع: تقرير مالي شامل"
    ],
    sessions: [
      { type: "حصص جماعية", price: "مجاني", icon: "👥", desc: "دروس مسجلة + مجموعة دعم" },
      { type: "تدريب للشركات", price: "حسب الاتفاق", icon: "🏢", desc: "تدريب فريق عملك" },
      { type: "جلسة خاصة", price: "2000 دج/ساعة", icon: "⭐", desc: "حل مشكلتك مباشرة" }
    ]
  },
  {
    id: 6,
    title: "AI Introduction & Prompting",
    category: "برمجة",
    emoji: "🤖",
    gradient: "from-[#ff5f6d] to-[#ffc371]",
    level: "مبتدئ",
    hours: "15 ساعة",
    students: "3,400 طالب",
    rating: "5.0",
    instructor: "رضا علوي",
    instructorTitle: "مهندس ذكاء اصطناعي | باحث",
    instructorBio: "مهندس ذكاء اصطناعي وباحث في تطبيقات AI. حاصل على ماستر في Machine Learning من جامعة العلوم والتكنولوجيا.",
    instructorInitial: "ر",
    desc: "مدخل عملي لعالم الذكاء الاصطناعي. تعلم كيف تستخدم ChatGPT، Claude وأدوات AI الأخرى لزيادة إنتاجيتك ومهاراتك.",
    curriculum: [
      "فهم الذكاء الاصطناعي ومبادئه",
      "Prompt Engineering المتقدم",
      "ChatGPT وClaude للعمل اليومي",
      "أدوات AI للتصميم والبرمجة",
      "بناء سير عمل مؤتمت بالكامل"
    ],
    sessions: [
      { type: "حصص جماعية", price: "مجاني", icon: "👥", desc: "دروس مسجلة + مجموعة دعم" },
      { type: "ورشة عملية", price: "3000 دج", icon: "🎯", desc: "يوم كامل تطبيق عملي" },
      { type: "VIP مكثف", price: "10000 دج/شهر", icon: "⭐", desc: "برنامج متخصص مع متابعة" }
    ]
  },
  {
    id: 7,
    title: "Mobile App Design (iOS/Android)",
    category: "تصميم",
    emoji: "📱",
    gradient: "from-[#2193b0] to-[#6dd5ed]",
    level: "متقدم",
    hours: "38 ساعة",
    students: "420 طالب",
    rating: "4.8",
    instructor: "سارة حداد",
    instructorTitle: "مصممة تطبيقات موبايل | 6 سنوات",
    instructorBio: "مصممة تطبيقات متخصصة في iOS وAndroid. عملت مع شركات من السعودية وكندا. خبيرة في Human Interface Guidelines وMaterial Design.",
    instructorInitial: "س",
    desc: "تصميم تطبيقات الهاتف المحمول وفق معايير Apple وGoogle. من النماذج الأولية إلى التسليم النهائي للمطورين.",
    curriculum: [
      "مبادئ HIG وMaterial Design",
      "تصميم Navigation وUser Flows",
      "Prototyping التفاعلي في Figma",
      "تسليم التصاميم للمطورين",
      "مشروع: تطبيق تجارة إلكترونية"
    ],
    sessions: [
      { type: "حصص جماعية", price: "مجاني", icon: "👥", desc: "دروس مسجلة + مجموعة دعم" },
      { type: "جلسة خاصة", price: "2500 دج/ساعة", icon: "⭐", desc: "نقد وتحسين تصاميمك" },
      { type: "مشروع مدفوع", price: "15000 دج", icon: "🚀", desc: "تصميم تطبيقك كاملاً" }
    ]
  },
  {
    id: 8,
    title: "French for Business Communication",
    category: "لغات",
    emoji: "🇫🇷",
    gradient: "from-[#ee0979] to-[#ff6a00]",
    level: "متوسط",
    hours: "22 ساعة",
    students: "880 طالب",
    rating: "4.5",
    instructor: "مراد عباسي",
    instructorTitle: "أستاذ فرنسية مؤهل | DALF C2",
    instructorBio: "أستاذ لغة فرنسية حاصل على DALF C2. خبرة 12 سنة في تعليم الفرنسية للمحترفين والطلاب الجامعيين.",
    instructorInitial: "م",
    desc: "تحسين مستواك في الفرنسية للبيئة المهنية. التركيز على المحادثة التجارية، كتابة الوثائق الرسمية، والتفاوض باللغة الفرنسية.",
    curriculum: [
      "المحادثة المهنية بالفرنسية",
      "كتابة الرسائل والتقارير",
      "مصطلحات المال والأعمال",
      "الاجتماعات والعروض",
      "اختبار نهائي وشهادة"
    ],
    sessions: [
      { type: "حصص جماعية", price: "مجاني", icon: "👥", desc: "دروس مسجلة + مجموعة دعم" },
      { type: "جلسة محادثة", price: "800 دج/ساعة", icon: "💬", desc: "تدرب على المحادثة مع أستاذ" },
      { type: "دورة مكثفة", price: "4000 دج/شهر", icon: "🚀", desc: "إنهاء الدورة في شهر واحد" }
    ]
  },
  {
    id: 9,
    title: "Entrepreneurship in North Africa",
    category: "أعمال",
    emoji: "🚀",
    gradient: "from-[#11998e] to-[#38ef7d]",
    level: "متقدم",
    hours: "18 ساعة",
    students: "1,500 طالب",
    rating: "4.9",
    instructor: "ياسين رابحي",
    instructorTitle: "رائد أعمال | مستشار أعمال",
    instructorBio: "رائد أعمال جزائري أسس 3 شركات ناجحة. مستشار أعمال معتمد. ساعد أكثر من 200 مشروع ناشئ في الجزائر على الانطلاق.",
    instructorInitial: "ي",
    desc: "كيف تطلق مشروعك الخاص في السوق الجزائري والأفريقي. من الفكرة إلى التنفيذ مع فهم القوانين والتمويل المتاح.",
    curriculum: [
      "بناء نموذج العمل التجاري",
      "الإطار القانوني للشركات بالجزائر",
      "مصادر التمويل والاستثمار",
      "التسويق والمبيعات للسوق المحلي",
      "مشروع: خطة عمل كاملة"
    ],
    sessions: [
      { type: "حصص جماعية", price: "مجاني", icon: "👥", desc: "دروس مسجلة + مجموعة دعم" },
      { type: "استشارة مشروع", price: "5000 دج/جلسة", icon: "⭐", desc: "تقييم ومتابعة مشروعك" },
      { type: "برنامج Incubator", price: "20000 دج", icon: "🏆", desc: "3 أشهر حضانة كاملة" }
    ]
  }
];

let selectedSession = 0;
let currentCourse = null;

// ── Render Courses ─────────────────────────────────────────────
function renderCourses(filter = 'all', searchQ = '') {
  const grid = document.getElementById('courses-grid');
  grid.innerHTML = '';
  const filtered = courses.filter(c => {
    const matchCat = filter === 'all' || c.category === filter;
    const matchSearch = c.title.toLowerCase().includes(searchQ.toLowerCase()) ||
                        c.instructor.includes(searchQ) ||
                        c.category.includes(searchQ);
    return matchCat && matchSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="col-span-3 text-center py-16 text-on-surface-variant text-lg">لم يتم العثور على دورات مطابقة 😕</div>`;
    return;
  }

  filtered.forEach((course, i) => {
    const card = document.createElement('div');
    card.className = 'glass-panel course-card rounded-xl overflow-hidden border border-outline-variant/10 group flex flex-col fade-in';
    card.style.animationDelay = `${i * 0.07}s`;
    card.setAttribute('data-category', course.category);
    card.setAttribute('data-id', course.id);
    card.innerHTML = `
      <div class="h-48 relative overflow-hidden bg-gradient-to-br ${course.gradient} flex items-center justify-center">
        <span class="text-6xl card-emoji">${course.emoji}</span>
        <div class="absolute top-4 right-4 bg-surface-container-lowest/80 backdrop-blur-md px-3 py-1 rounded-lg text-xs font-bold text-primary">${course.level}</div>
      </div>
      <div class="p-6 flex-1 flex flex-col">
        <h3 class="text-xl font-bold font-headline mb-4">${course.title}</h3>
        <div class="flex items-center gap-4 text-on-surface-variant text-sm mb-6">
          <div class="flex items-center gap-1"><span class="material-symbols-outlined text-sm">schedule</span> ${course.hours}</div>
          <div class="flex items-center gap-1"><span class="material-symbols-outlined text-sm">group</span> ${course.students}</div>
        </div>
        <div class="flex items-center justify-between mt-auto">
          <div class="flex items-center gap-2">
            <div class="w-8 h-8 rounded-full maghreb-glow flex items-center justify-center text-xs font-bold text-on-primary">${course.instructorInitial}</div>
            <span class="text-sm font-semibold">${course.instructor}</span>
          </div>
          <div class="flex items-center text-secondary">
            <span class="material-symbols-outlined text-sm" style="font-variation-settings:'FILL' 1;">star</span>
            <span class="text-sm font-bold mr-1">${course.rating}</span>
          </div>
        </div>
      </div>
    `;
    card.addEventListener('click', () => openModal(course));
    grid.appendChild(card);
  });
}

// ── Filter Logic ────────────────────────────────────────────────
let activeFilter = 'all';
let searchQuery = '';

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    activeFilter = this.getAttribute('data-filter');
    renderCourses(activeFilter, searchQuery);
  });
});

document.getElementById('search-input')?.addEventListener('input', function() {
  searchQuery = this.value;
  renderCourses(activeFilter, searchQuery);
});

// ── Modal Logic ──────────────────────────────────────────────────
function openModal(course) {
  currentCourse = course;
  selectedSession = 0;

  // Header
  const header = document.getElementById('modal-header');
  header.className = `h-48 relative flex items-center justify-center rounded-t-3xl overflow-hidden bg-gradient-to-br ${course.gradient}`;
  document.getElementById('modal-emoji').textContent = course.emoji;

  // Info
  document.getElementById('modal-title').textContent = course.title;
  document.getElementById('modal-category').textContent = course.category;
  document.getElementById('modal-hours').textContent = course.hours;
  document.getElementById('modal-students').textContent = course.students;
  document.getElementById('modal-rating').textContent = course.rating + ' / 5';
  document.getElementById('modal-level').textContent = course.level;
  document.getElementById('modal-desc').textContent = course.desc;
  document.getElementById('modal-instructor').textContent = course.instructor;
  document.getElementById('modal-instructor-title').textContent = course.instructorTitle;
  document.getElementById('modal-instructor-bio').textContent = course.instructorBio;
  document.getElementById('modal-instructor-avatar').textContent = course.instructorInitial;

  // Curriculum
  const curr = document.getElementById('modal-curriculum');
  curr.innerHTML = course.curriculum.map(item => `
    <div class="curriculum-item">
      <span class="text-sm text-on-surface">${item}</span>
      <span class="material-symbols-outlined text-primary text-base" style="font-variation-settings:'FILL' 1;">check_circle</span>
    </div>
  `).join('');

  // Sessions
  const sessionsEl = document.getElementById('modal-sessions');
  sessionsEl.innerHTML = course.sessions.map((s, i) => `
    <div class="session-card ${i === 0 ? 'selected' : ''}" onclick="selectSession(${i}, this)">
      <div class="text-2xl mb-2">${s.icon}</div>
      <div class="font-bold text-sm font-headline mb-1 text-on-surface">${s.type}</div>
      <div class="text-primary font-black text-sm mb-1">${s.price}</div>
      <div class="text-xs text-on-surface-variant">${s.desc}</div>
    </div>
  `).join('');

  // Show modal
  const modal = document.getElementById('course-modal');
  modal.classList.remove('hidden');
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function selectSession(idx, el) {
  selectedSession = idx;
  document.querySelectorAll('.session-card').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
}

function closeModal() {
  const modal = document.getElementById('course-modal');
  modal.classList.remove('open');
  modal.classList.add('hidden');
  document.body.style.overflow = '';
}

function enrollCourse() {
  if (!currentCourse) return;
  const session = currentCourse.sessions[selectedSession];
  closeModal();
  showToast(`✅ تم التسجيل في "${currentCourse.title}" - ${session.type}`);
}
window.enrollCourse = enrollCourse;
window.closeModal = closeModal;
window.selectSession = selectSession;

// Close modal on backdrop click
document.getElementById('modal-backdrop')?.addEventListener('click', closeModal);

// Close on ESC
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

// ── Toast ──────────────────────────────────────────────────────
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

// ── Mobile Menu ────────────────────────────────────────────────
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const closeMenuBtn = document.getElementById('close-menu');
const mobileBackdrop = document.getElementById('mobile-menu-backdrop');

menuToggle?.addEventListener('click', () => {
  mobileMenu.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
});

function closeMobileMenu() {
  mobileMenu.classList.add('hidden');
  document.body.style.overflow = '';
}
closeMenuBtn?.addEventListener('click', closeMobileMenu);
mobileBackdrop?.addEventListener('click', closeMobileMenu);

// ── Load More (simulate) ──────────────────────────────────────
document.getElementById('load-more')?.addEventListener('click', function() {
  this.textContent = '✅ لا توجد دورات إضافية حالياً';
  this.disabled = true;
  this.classList.add('opacity-50');
});

// ── Init ──────────────────────────────────────────────────────
renderCourses();
