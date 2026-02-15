// Configuração Supabase
const SUPABASE_URL = 'https://axhfizasrliknnczgbid.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF4aGZpemFzcmxpa25uY3pnYmlkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzExMTIyNzAsImV4cCI6MjA4NjY4ODI3MH0.yNuamafR-_huXSsi1U0UDD-LWhV7qmTvpUEvUvIBBuM';
const supabase = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// Chave secreta pro JS (mantida pra compatibilidade local por enquanto)
const SECRET_KEY = 'streak-secreto-2026-key';

// Elementos DOM - Telas
const loginScreen = document.getElementById('login-screen');
const registerScreen = document.getElementById('register-screen');
const dashboard = document.getElementById('dashboard');

// Elementos DOM - Auth Forms
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const showRegisterBtn = document.getElementById('show-register');
const showLoginBtn = document.getElementById('show-login');
const logoutBtn = document.getElementById('logout-btn');
const loginError = document.getElementById('login-error');
const registerError = document.getElementById('register-error');

// Elementos DOM - Dashboard
const userDisplay = document.getElementById('user-display');
const streakDisplay = document.getElementById('streak-display');
const bestStreakDisplay = document.getElementById('best-streak');
const markCleanBtn = document.getElementById('mark-clean-btn');
const markRelapseBtn = document.getElementById('mark-relapse-btn');
const historyGrid = document.getElementById('history-grid');
const journalInput = document.getElementById('journal-input');
const saveJournalBtn = document.getElementById('save-journal-btn');

// --- Lógica de Auth ---

// Verificar sessão atual
async function checkUser() {
    const { data: { session } } = await supabase.auth.getSession();
    updateAuthUI(session);
}

// Ouvir mudanças de auth
supabase.auth.onAuthStateChange((_event, session) => {
    updateAuthUI(session);
});

function updateAuthUI(session) {
    if (session) {
        loginScreen.classList.add('hidden');
        registerScreen.classList.add('hidden');
        dashboard.classList.remove('hidden');
        userDisplay.textContent = session.user.email.split('@')[0];
        loadUserData(); // Carregar dados do usuário
    } else {
        loginScreen.classList.remove('hidden');
        registerScreen.classList.add('hidden');
        dashboard.classList.add('hidden');
    }
}

// Login
loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    loginError.classList.add('hidden');
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const btn = document.getElementById('loginBtn');

    // Loading state
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-circle-notch animate-spin"></i> Entrando...';
    btn.disabled = true;

    const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
    });

    if (error) {
        loginError.textContent = error.message === "Invalid login credentials" ? "Email ou senha incorretos." : error.message;
        loginError.classList.remove('hidden');
        btn.innerHTML = originalText;
        btn.disabled = false;
    }
    // Sucesso é tratado pelo onAuthStateChange
});

// Cadastro
registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    registerError.classList.add('hidden');
    const email = document.getElementById('reg-email').value;
    const password = document.getElementById('reg-password').value;
    const btn = document.getElementById('registerBtn');

    // Loading state
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-circle-notch animate-spin"></i> Criando...';
    btn.disabled = true;

    const { data, error } = await supabase.auth.signUp({
        email,
        password
    });

    if (error) {
        registerError.textContent = error.message;
        registerError.classList.remove('hidden');
        btn.innerHTML = originalText;
        btn.disabled = false;
    } else {
        alert("Conta criada com sucesso! Verifique seu email se necessário.");
        // Se auto-login funcionar, onAuthStateChange assume. Se não, usuário faz login.
        if (!data.session) {
            loginScreen.classList.remove('hidden');
            registerScreen.classList.add('hidden');
            loginError.textContent = "Conta criada! Faça login.";
            loginError.classList.remove('hidden');
            loginError.classList.replace('text-red-400', 'text-green-400');
            loginError.classList.replace('bg-red-900/20', 'bg-green-900/20');
            loginError.classList.replace('border-red-500/30', 'border-green-500/30');
        }
    }
});

// Logout
logoutBtn.addEventListener('click', async () => {
    await supabase.auth.signOut();
});

// Alternar Telas
showRegisterBtn.addEventListener('click', (e) => {
    e.preventDefault();
    loginScreen.classList.add('hidden');
    registerScreen.classList.remove('hidden');
});

showLoginBtn.addEventListener('click', (e) => {
    e.preventDefault();
    registerScreen.classList.add('hidden');
    loginScreen.classList.remove('hidden');
});

// --- Lógica do App Tracker (Local Storage por enquanto) ---

function getData(key) {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : null;
}

function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

let streakData = { currentStreak: 0, bestStreak: 0, lastDate: null, history: [] };

function loadUserData() {
    // Tenta carregar do LS. Futuramente, carregar do Supabase DB.
    const saved = getData('streakData');
    if (saved) streakData = saved;
    if (!streakData.bestStreak) streakData.bestStreak = streakData.currentStreak;
    updateDashboardUI();
}

function updateDashboardUI() {
    streakDisplay.textContent = streakData.currentStreak;
    bestStreakDisplay.textContent = streakData.bestStreak || streakData.currentStreak;

    // Grid histórico
    historyGrid.innerHTML = '';
    const today = new Date();

    for (let i = 29; i >= 0; i--) {
        const d = new Date();
        d.setDate(today.getDate() - i);
        const dateStr = d.toISOString().split('T')[0];

        const entry = streakData.history.find(h => h.date === dateStr);

        const div = document.createElement('div');
        div.className = 'aspect-square rounded-lg flex items-center justify-center text-xs font-bold transition hover:scale-105 cursor-default';

        if (entry) {
            if (entry.clean) {
                div.classList.add('bg-green-500/20', 'text-green-400', 'border', 'border-green-500/30');
                div.innerHTML = '<i class="fas fa-check"></i>';
            } else {
                div.classList.add('bg-red-500/20', 'text-red-400', 'border', 'border-red-500/30');
                div.innerHTML = '<i class="fas fa-times"></i>';
            }
        } else {
            div.classList.add('bg-white/5', 'text-gray-600');
            div.textContent = d.getDate();
        }

        // Highlight Today
        if (i === 0) div.classList.add('ring-2', 'ring-purple-500');

        historyGrid.appendChild(div);
    }
}

function markDay(clean) {
    const today = new Date().toISOString().split('T')[0];

    // Evitar duplicidade simples
    if (streakData.lastDate === today) {
        if (!confirm("Você já marcou hoje. Deseja sobrescrever?")) return;
        // Remove entrada de hoje se existir para sobrescrever
        streakData.history = streakData.history.filter(h => h.date !== today);
    }

    streakData.history.push({ date: today, clean });

    if (clean) {
        if (streakData.lastDate && (new Date(today) - new Date(streakData.lastDate)) / 86400000 <= 1.5 && streakData.history.find(h => h.date === streakData.lastDate)?.clean) {
            // Lógica simplificada: se ontem foi limpo, +1. Se não, 1.
            // Ajuste fino: verificar se o ultimo registro foi ontem E foi limpo.
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            const yesterdayStr = yesterday.toISOString().split('T')[0];

            if (streakData.lastDate === yesterdayStr) {
                streakData.currentStreak++;
            } else {
                streakData.currentStreak = 1;
            }
        } else {
            // Se não tinha lastDate ou foi há muito tempo
            streakData.currentStreak = streakData.currentStreak > 0 && streakData.lastDate === today ? streakData.currentStreak : 1;
            // Correção bug visual: se marcar duas vezes hoje, não incrementa.
            if (streakData.lastDate === today) streakData.currentStreak = streakData.currentStreak;
        }

        if (streakData.currentStreak > streakData.bestStreak) {
            streakData.bestStreak = streakData.currentStreak;
        }

    } else {
        streakData.currentStreak = 0;
    }

    streakData.lastDate = today;
    saveData('streakData', streakData);
    updateDashboardUI();
}

// Eventos Dashboard
markCleanBtn.addEventListener('click', () => markDay(true));
markRelapseBtn.addEventListener('click', () => {
    if (confirm("Confirmar recaída? Isso vai zerar sua sequência atual.")) markDay(false);
});

// Journal Seg
function encryptJournal(text) {
    return CryptoJS.AES.encrypt(text, SECRET_KEY).toString();
}

saveJournalBtn.addEventListener('click', () => {
    const text = journalInput.value.trim();
    if (!text) return;

    const encrypted = encryptJournal(text);
    const journals = getData('journals') || [];
    journals.push({ date: new Date().toISOString(), entry: encrypted });
    saveData('journals', journals);

    journalInput.value = '';
    alert("Entrada salva e criptografada com sucesso!");
});

// Service Worker (mantido)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js')
            .then(reg => console.log('SW registrado'))
            .catch(err => console.log('SW erro', err));
    });
}

// Init
checkUser();
