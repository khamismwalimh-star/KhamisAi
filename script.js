/* ============================================
   KHAMIS AI – script.js
   Particles, Chatbot, Animations, Theme Toggle
   ============================================ */

// ─────────────────────────────────────────────
// LOADER
// ─────────────────────────────────────────────
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('loader').classList.add('hidden');
    }, 1800);
});

// ─────────────────────────────────────────────
// PARTICLE BACKGROUND
// ─────────────────────────────────────────────
(function initParticles() {
    const canvas = document.getElementById('particles-canvas');
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animId;

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    class Particle {
        constructor() { this.reset(); }
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 0.5;
            this.speedX = (Math.random() - 0.5) * 0.4;
            this.speedY = (Math.random() - 0.5) * 0.4;
            this.opacity = Math.random() * 0.5 + 0.15;
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
                this.reset();
            }
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(100, 160, 255, ${this.opacity})`;
            ctx.fill();
        }
    }

    function createParticles() {
        const count = Math.min(Math.floor((canvas.width * canvas.height) / 12000), 120);
        particles = [];
        for (let i = 0; i < count; i++) particles.push(new Particle());
    }
    createParticles();

    function connectParticles() {
        for (let a = 0; a < particles.length; a++) {
            for (let b = a + 1; b < particles.length; b++) {
                const dx = particles[a].x - particles[b].x;
                const dy = particles[a].y - particles[b].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 140) {
                    ctx.strokeStyle = `rgba(100, 160, 255, ${0.08 * (1 - dist / 140)})`;
                    ctx.lineWidth = 0.6;
                    ctx.beginPath();
                    ctx.moveTo(particles[a].x, particles[a].y);
                    ctx.lineTo(particles[b].x, particles[b].y);
                    ctx.stroke();
                }
            }
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => { p.update(); p.draw(); });
        connectParticles();
        animId = requestAnimationFrame(animate);
    }
    animate();
})();

// ─────────────────────────────────────────────
// STICKY NAVBAR
// ─────────────────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ─────────────────────────────────────────────
// ACTIVE NAV LINK ON SCROLL
// ─────────────────────────────────────────────
const sections = document.querySelectorAll('.section');
const navLinks = document.querySelectorAll('.nav-link');

function setActiveLink() {
    let current = '';
    sections.forEach(sec => {
        const top = sec.offsetTop - 120;
        if (window.scrollY >= top) current = sec.getAttribute('id');
    });
    navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
}
window.addEventListener('scroll', setActiveLink);

// ─────────────────────────────────────────────
// HAMBURGER MENU
// ─────────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinksContainer = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinksContainer.classList.toggle('open');
});

// Close menu on link click
navLinksContainer.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinksContainer.classList.remove('open');
    });
});

// ─────────────────────────────────────────────
// DARK / LIGHT MODE TOGGLE
// ─────────────────────────────────────────────
const themeToggle = document.getElementById('themeToggle');

// Restore saved theme
if (localStorage.getItem('khamis-theme') === 'light') {
    document.body.classList.add('light-mode');
}

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    const mode = document.body.classList.contains('light-mode') ? 'light' : 'dark';
    localStorage.setItem('khamis-theme', mode);
});

// ─────────────────────────────────────────────
// FADE-IN ON SCROLL (Intersection Observer)
// ─────────────────────────────────────────────
const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            fadeObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

document.querySelectorAll('.fade-in').forEach(el => fadeObserver.observe(el));

// ─────────────────────────────────────────────
// ABOUT CARD — ANIMATED BAR FILLS
// ─────────────────────────────────────────────
const barObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const bar = entry.target;
            bar.style.width = bar.getAttribute('data-width') + '%';
            barObserver.unobserve(bar);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.bar-fill').forEach(b => barObserver.observe(b));

// ─────────────────────────────────────────────
// HERO STAT COUNTER ANIMATION
// ─────────────────────────────────────────────
const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseFloat(el.getAttribute('data-target'));
            const isDecimal = target % 1 !== 0;
            const duration = 2000;
            const start = performance.now();

            function step(now) {
                const progress = Math.min((now - start) / duration, 1);
                const ease = 1 - Math.pow(1 - progress, 3); // easeOutCubic
                const current = ease * target;
                el.textContent = isDecimal ? current.toFixed(1) : Math.floor(current);
                if (progress < 1) requestAnimationFrame(step);
            }
            requestAnimationFrame(step);
            statObserver.unobserve(el);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-number').forEach(s => statObserver.observe(s));

// ─────────────────────────────────────────────
// CHATBOT
// ─────────────────────────────────────────────
const chatMessages = document.getElementById('chatMessages');
const chatForm     = document.getElementById('chatForm');
const chatInput    = document.getElementById('chatInput');
const clearChat    = document.getElementById('clearChat');

// Predefined AI responses
const aiResponses = {
    'hello':           'Hello! 👋 Welcome to Khamis AI. How can I assist you today?',
    'hi':              'Hi there! 👋 I\'m your Khamis AI assistant. What would you like to know?',
    'hey':             'Hey! Great to see you here. Ask me anything about AI or our platform!',
    'what is khamis ai': 'Khamis AI is a next-generation artificial intelligence platform that provides smart chat assistance, data analysis, predictive modeling, and automation tools — all designed to help businesses and individuals harness the power of AI. 🚀',
    'what can you do':  'I can help you with:\n• 💬 Smart conversational AI\n• 📊 Data analysis & insights\n• 🔮 Predictive modeling\n• ⚙️ Workflow automation\nFeel free to ask for details on any of these!',
    'tell me about machine learning': 'Machine Learning (ML) is a branch of AI where algorithms learn patterns from data to make decisions without being explicitly programmed. It powers recommendations, fraud detection, language translation, and much more. 🧠',
    'how does ai work': 'AI works by processing large amounts of data through algorithms that recognize patterns, learn from experience, and make predictions. It combines techniques from mathematics, computer science, and statistics to simulate intelligent behavior. 🤖',
    'tell me about deep learning': 'Deep Learning is a subset of Machine Learning that uses multi-layered neural networks to process data. It excels at tasks like image recognition, natural language understanding, and speech synthesis. Think of it as AI\'s most powerful brain! 🧬',
    'what is automation': 'Automation uses AI to handle repetitive tasks — from scheduling emails to managing entire supply chains. It saves time, reduces error, and allows teams to focus on creativity and strategy. ⚡',
    'thank you':       'You\'re welcome! 😊 If you have more questions, I\'m here anytime.',
    'thanks':          'Happy to help! Feel free to ask anything else. 😊',
    'bye':             'Goodbye! 👋 It was great chatting with you. Come back anytime!',
    'who created you': 'I was created by the talented team at Khamis AI — a company dedicated to building intelligent, human-centered AI solutions. 🌟',
    'what is ai':      'Artificial Intelligence (AI) is the simulation of human intelligence by machines. It enables computers to learn, reason, perceive, and even make decisions, transforming industries from healthcare to finance. 🌐',
};

// Fallback responses for unrecognized input
const fallbacks = [
    'That\'s a great question! While I\'m still learning, our team at Khamis AI would be happy to help. Feel free to reach out via the contact form below! 📩',
    'Interesting! I don\'t have a specific answer for that yet, but I\'m constantly improving. Try asking about our features, AI concepts, or what Khamis AI can do! 💡',
    'I appreciate your curiosity! For detailed inquiries, our experts are just a message away on the contact form. Meanwhile, try asking me about machine learning or automation! 🤖',
    'Great topic! I may not have all the answers right now, but I\'m learning every day. You can ask me about AI, our features, or how to get started! 🚀',
];

// Utility: find best matching response
function getResponse(input) {
    const lower = input.toLowerCase().trim();

    // Exact / includes match
    for (const [key, val] of Object.entries(aiResponses)) {
        if (lower === key || lower.includes(key)) return val;
    }

    // Keyword match
    if (/features|capabilities|tools/i.test(lower))         return aiResponses['what can you do'];
    if (/machine\s*learning|ml/i.test(lower))               return aiResponses['tell me about machine learning'];
    if (/deep\s*learning|neural/i.test(lower))              return aiResponses['tell me about deep learning'];
    if (/automat/i.test(lower))                              return aiResponses['what is automation'];
    if (/khamis/i.test(lower))                               return aiResponses['what is khamis ai'];
    if (/who\s*(made|built|created|developed)/i.test(lower)) return aiResponses['who created you'];
    if (/what\s*is\s*ai|artificial\s*intelligence/i.test(lower)) return aiResponses['what is ai'];
    if (/\b(hello|hi|hey|greetings)\b/i.test(lower))        return aiResponses['hello'];
    if (/\b(bye|goodbye|see\s*you)\b/i.test(lower))         return aiResponses['bye'];
    if (/\b(thanks|thank\s*you)\b/i.test(lower))            return aiResponses['thank you'];

    // Fallback
    return fallbacks[Math.floor(Math.random() * fallbacks.length)];
}

// Add message to chat
function addMessage(text, sender) {
    const div = document.createElement('div');
    div.classList.add('message', sender);

    if (sender === 'bot') {
        // Typing animation: reveal character by character
        chatMessages.appendChild(div);
        let i = 0;
        const speed = 18;
        function typeChar() {
            if (i < text.length) {
                div.textContent += text[i];
                i++;
                chatMessages.scrollTop = chatMessages.scrollHeight;
                setTimeout(typeChar, speed);
            }
        }
        typeChar();
    } else {
        div.textContent = text;
        chatMessages.appendChild(div);
    }
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Show typing indicator, then respond
function botReply(text) {
    const typing = document.createElement('div');
    typing.classList.add('typing-indicator');
    typing.innerHTML = '<span></span><span></span><span></span>';
    chatMessages.appendChild(typing);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    setTimeout(() => {
        typing.remove();
        addMessage(text, 'bot');
    }, 1200);
}

// Initial welcome message
addMessage('Hello! 👋 I\'m the Khamis AI assistant. Ask me anything about artificial intelligence or our platform!', 'bot');

// Form submit
chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const msg = chatInput.value.trim();
    if (!msg) return;
    addMessage(msg, 'user');
    chatInput.value = '';
    botReply(getResponse(msg));
});

// Suggestion chips
document.querySelectorAll('.suggestion-chip').forEach(chip => {
    chip.addEventListener('click', () => {
        const msg = chip.getAttribute('data-msg');
        addMessage(msg, 'user');
        botReply(getResponse(msg));
    });
});

// Clear chat
clearChat.addEventListener('click', () => {
    chatMessages.innerHTML = '';
    addMessage('Chat cleared! 🔄 Feel free to start a new conversation.', 'bot');
});

// ─────────────────────────────────────────────
// CONTACT FORM (demo)
// ─────────────────────────────────────────────
document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contactName').value.trim();

    // Simple success feedback
    const btn = e.target.querySelector('button[type="submit"]');
    const originalHTML = btn.innerHTML;
    btn.innerHTML = '<i class="fa-solid fa-check"></i> Message Sent!';
    btn.style.pointerEvents = 'none';
    btn.style.opacity = '0.8';

    setTimeout(() => {
        btn.innerHTML = originalHTML;
        btn.style.pointerEvents = '';
        btn.style.opacity = '';
        e.target.reset();
    }, 3000);
});

// ─────────────────────────────────────────────
// SMOOTH SCROLL FOR ANCHOR LINKS
// ─────────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
