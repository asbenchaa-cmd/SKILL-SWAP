/* ===== SKILL SWAP - AI TUTOR SCRIPT (أمين) ===== */

// ── State ──────────────────────────────────────────────────────
let conversationHistory = [];
let messageCount = 0;
let isLoading = false;

// ── System Prompt for أمين ────────────────────────────────────
const AMIN_SYSTEM = `أنت "أمين"، مساعد ذكاء اصطناعي تعليمي متخصص على منصة SkillSwap الجزائرية.

شخصيتك:
- أنت مرشد تعليمي ودود ومحترف، تتحدث بالعربية الفصحى مع لمسة جزائرية دافئة
- متخصص في المسارات المهنية الجزائرية وسوق العمل المحلي والإقليمي
- خبير في: البرمجة، التصميم، التسويق الرقمي، ريادة الأعمال، اللغات
- تعطي إجابات عملية ومحددة مناسبة للواقع الجزائري
- تستخدم الأمثلة والموارد المحلية (شركات جزائرية، منصات عربية، إلخ)

أسلوبك:
- مباشر ومفيد، لا تُطيل بدون داعٍ
- تنظّم الإجابة بشكل واضح (نقاط، خطوات، أمثلة)
- تشجع المتعلم وتحفزه
- تنتهي أحياناً بسؤال لمتابعة التقدم

المنصة التي تعمل عليها:
- SkillSwap: منصة تعليمية جزائرية تتيح تبادل المهارات والدورات التدريبية والتواصل مع خبراء
- الدورات المتاحة: Python، Figma، English، Digital Marketing، Excel/Power BI، AI، تصميم الموبايل، الفرنسية التجارية، ريادة الأعمال
- يمكن أن تحيل المستخدمين للدورات المناسبة عند الضرورة

قواعد:
- أجب دائماً بالعربية ما لم يُطلب منك خلاف ذلك
- لا تتجاوز 400 كلمة في الإجابة
- إذا لم تعرف شيئاً محدداً عن الجزائر، قل ذلك بصراحة`;

// ── DOM Elements ───────────────────────────────────────────────
const chatMessages = document.getElementById('chat-messages');
const chatInput = document.getElementById('chat-input');
const sendBtn = document.getElementById('send-btn');
const msgCountEl = document.getElementById('msg-count');

// Set welcome time
document.getElementById('welcome-time').textContent = getTime();

// ── Helper Functions ───────────────────────────────────────────
function getTime() {
    return new Date().toLocaleTimeString('ar-DZ', { hour: '2-digit', minute: '2-digit' });
}

function scrollToBottom() {
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function addAIMessage(text) {
    const div = document.createElement('div');
    div.className = 'flex gap-4 max-w-[85%] self-start ai-message';
    div.innerHTML = `
        <div class="flex-shrink-0 w-8 h-8 rounded-full maghreb-glow flex items-center justify-center flex-shrink-0">
          <span class="material-symbols-outlined text-xs text-on-primary-container" style="font-variation-settings:'FILL' 1;">smart_toy</span>
        </div>
        <div class="flex flex-col gap-1">
          <div class="bg-white text-[#0b1326] p-5 rounded-2xl rounded-tr-none shadow-xl leading-relaxed text-base border border-outline-variant/10">
            <span class="ai-content">${formatAIText(text)}</span>
          </div>
          <span class="text-[10px] text-on-surface-variant text-left px-2">${getTime()}</span>
        </div>
    `;
    chatMessages.appendChild(div);
    scrollToBottom();
}

function addUserMessage(text) {
    const div = document.createElement('div');
    div.className = 'flex gap-4 max-w-[85%] self-end flex-row-reverse user-message';
    div.innerHTML = `
        <div class="flex-shrink-0 w-8 h-8 rounded-full bg-surface-container-highest flex items-center justify-center border border-outline-variant/20">
          <span class="material-symbols-outlined text-xs text-on-surface">person</span>
        </div>
        <div class="flex flex-col gap-1 items-end">
          <div class="accent-glow text-white p-5 rounded-2xl rounded-tl-none shadow-xl leading-relaxed text-base">
            ${escapeHtml(text)}
          </div>
          <span class="text-[10px] text-on-surface-variant text-right px-2">${getTime()}</span>
        </div>
    `;
    chatMessages.appendChild(div);
    scrollToBottom();
}

function addTypingIndicator() {
    const div = document.createElement('div');
    div.className = 'flex gap-4 self-start typing-indicator';
    div.id = 'typing-indicator';
    div.innerHTML = `
        <div class="flex-shrink-0 w-8 h-8 rounded-full maghreb-glow flex items-center justify-center">
          <span class="material-symbols-outlined text-xs text-on-primary-container" style="font-variation-settings:'FILL' 1;">smart_toy</span>
        </div>
        <div class="bg-surface-container-low p-4 rounded-2xl border border-outline-variant/10 flex items-center gap-2">
          <div class="typing-dot"></div>
          <div class="typing-dot"></div>
          <div class="typing-dot"></div>
        </div>
    `;
    chatMessages.appendChild(div);
    scrollToBottom();
}

function removeTypingIndicator() {
    document.getElementById('typing-indicator')?.remove();
}

function formatAIText(text) {
    // Convert markdown-like to HTML
    return escapeHtml(text)
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>')
        .replace(/^• (.+)/gm, '<li style="margin-right:1rem;list-style:disc;">$1</li>')
        .replace(/^- (.+)/gm, '<li style="margin-right:1rem;list-style:disc;">$1</li>')
        .replace(/^\d+\. (.+)/gm, '<li style="margin-right:1rem;">$1</li>')
        .replace(/\n\n/g, '<br/><br/>')
        .replace(/\n/g, '<br/>');
}

function escapeHtml(text) {
    return text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

// ── Send Message ───────────────────────────────────────────────
async function sendMessage(userText) {
    if (!userText.trim() || isLoading) return;
    isLoading = true;

    // Update UI
    chatInput.value = '';
    chatInput.style.height = 'auto';
    sendBtn.disabled = true;
    sendBtn.style.opacity = '0.6';

    // Add user message
    addUserMessage(userText);

    // Add to history
    conversationHistory.push({ role: 'user', content: userText });

    // Show typing
    addTypingIndicator();

    // Increment counter
    messageCount++;
    msgCountEl.textContent = messageCount;

    try {
        const response = await fetch('https://api.anthropic.com/v1/messages', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                model: 'claude-sonnet-4-20250514',
                max_tokens: 1000,
                system: AMIN_SYSTEM,
                messages: conversationHistory
            })
        });

        const data = await response.json();

        if (data.error) {
            throw new Error(data.error.message || 'خطأ في الاتصال بالخادم');
        }

        const aiText = data.content?.map(b => b.type === 'text' ? b.text : '').join('') || 'عذراً، لم أتمكن من الإجابة. حاول مرة أخرى.';

        // Add to history
        conversationHistory.push({ role: 'assistant', content: aiText });

        // Remove typing & show response
        removeTypingIndicator();
        addAIMessage(aiText);

    } catch (err) {
        removeTypingIndicator();
        addAIMessage(`عذراً، حدث خطأ في الاتصال 😅\n\nالخطأ: ${err.message}\n\nتأكد من الاتصال بالإنترنت وحاول مرة أخرى.`);
    } finally {
        isLoading = false;
        sendBtn.disabled = false;
        sendBtn.style.opacity = '1';
    }
}

// ── Event Listeners ────────────────────────────────────────────
sendBtn.addEventListener('click', () => sendMessage(chatInput.value));

chatInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage(chatInput.value);
    }
});

// Auto-resize textarea
chatInput.addEventListener('input', function() {
    this.style.height = 'auto';
    this.style.height = Math.min(this.scrollHeight, 128) + 'px';
});

// Quick prompt buttons
document.querySelectorAll('.quick-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const q = this.getAttribute('data-q');
        sendMessage(q);
    });
});

// Suggested topics
document.querySelectorAll('.suggested-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const q = this.getAttribute('data-question');
        sendMessage(q);
    });
});

// New chat
document.getElementById('new-chat-btn')?.addEventListener('click', () => {
    conversationHistory = [];
    messageCount = 0;
    msgCountEl.textContent = '0';
    chatMessages.innerHTML = '';
    addAIMessage('مرحباً مجدداً! بدأنا محادثة جديدة 🌟 كيف يمكنني مساعدتك؟');
});

// Clear chat
document.getElementById('clear-chat')?.addEventListener('click', () => {
    conversationHistory = [];
    messageCount = 0;
    msgCountEl.textContent = '0';
    chatMessages.innerHTML = '';
    addAIMessage('تم مسح المحادثة. كيف يمكنني مساعدتك؟ 😊');
});

// ── Mobile Menu ────────────────────────────────────────────────
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const closeMenuBtn = document.getElementById('close-menu');
const mobileBackdrop = document.getElementById('mobile-menu-backdrop');

menuToggle?.addEventListener('click', () => { mobileMenu.classList.remove('hidden'); });
function closeMobileMenu() { mobileMenu.classList.add('hidden'); }
closeMenuBtn?.addEventListener('click', closeMobileMenu);
mobileBackdrop?.addEventListener('click', closeMobileMenu);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMobileMenu(); });
