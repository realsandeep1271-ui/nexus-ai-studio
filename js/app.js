/* ==========================================================================
   NEXUS AI - FRONTEND CONTROLLER (CONNECTED TO EXPRESS & REAL AI APIs)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  const API_BASE = window.location.origin;

  // Global App State
  const state = {
    token: localStorage.getItem('nexus_jwt_token') || null,
    user: null,
    currentTab: 'dashboard',
    selectedStyle: 'cyberpunk',
    selectedRatio: '1:1',
    selectedLang: 'react'
  };

  /* ==========================================================================
     1. AUTHENTICATION CONTROLLER & USER SESSION
     ========================================================================== */
  const authModal = document.getElementById('auth-modal');
  const closeAuthBtn = document.getElementById('close-auth-modal');
  const headerLoginBtn = document.getElementById('header-login-btn');
  const authActionBtn = document.getElementById('auth-action-btn');
  const loginFormView = document.getElementById('login-form-view');
  const registerFormView = document.getElementById('register-form-view');
  const switchToRegister = document.getElementById('switch-to-register');
  const switchToLogin = document.getElementById('switch-to-login');

  function openAuthModal(mode = 'login') {
    if (!authModal) return;
    if (mode === 'login') {
      loginFormView.classList.remove('hidden');
      registerFormView.classList.add('hidden');
    } else {
      loginFormView.classList.add('hidden');
      registerFormView.classList.remove('hidden');
    }
    authModal.classList.add('active');
  }

  function closeAuthModal() {
    if (authModal) authModal.classList.remove('active');
  }

  if (headerLoginBtn) headerLoginBtn.addEventListener('click', () => openAuthModal('login'));
  if (closeAuthBtn) closeAuthBtn.addEventListener('click', closeAuthModal);
  if (switchToRegister) switchToRegister.addEventListener('click', (e) => { e.preventDefault(); openAuthModal('register'); });
  if (switchToLogin) switchToLogin.addEventListener('click', (e) => { e.preventDefault(); openAuthModal('login'); });

  // Handle Login Form Submit
  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.getElementById('login-email').value;
      const password = document.getElementById('login-password').value;

      try {
        const res = await fetch(`${API_BASE}/api/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password })
        });
        const data = await res.json();

        if (data.success) {
          state.token = data.token;
          localStorage.setItem('nexus_jwt_token', data.token);
          updateUserUI(data.user);
          closeAuthModal();
          showToast(`Welcome back, ${data.user.name}!`, 'emerald', 'fa-right-to-bracket');
          fetchUserHistory();
        } else {
          showToast(data.error || 'Login failed', 'warning', 'fa-triangle-exclamation');
        }
      } catch (err) {
        showToast('Cannot connect to Express backend server.', 'warning', 'fa-server');
      }
    });
  }

  // Handle Register Form Submit
  const registerForm = document.getElementById('register-form');
  if (registerForm) {
    registerForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('reg-name').value;
      const email = document.getElementById('reg-email').value;
      const password = document.getElementById('reg-password').value;

      try {
        const res = await fetch(`${API_BASE}/api/auth/register`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, password })
        });
        const data = await res.json();

        if (data.success) {
          state.token = data.token;
          localStorage.setItem('nexus_jwt_token', data.token);
          updateUserUI(data.user);
          closeAuthModal();
          showToast(`Account created! 10,000 initial credits added!`, 'emerald', 'fa-gift');
        } else {
          showToast(data.error || 'Registration failed', 'warning', 'fa-triangle-exclamation');
        }
      } catch (err) {
        showToast('Cannot connect to Express backend server.', 'warning', 'fa-server');
      }
    });
  }

  // Auto-login fetch current user if token exists
  async function checkUserSession() {
    if (!state.token) return;
    try {
      const res = await fetch(`${API_BASE}/api/auth/me`, {
        headers: { 'Authorization': `Bearer ${state.token}` }
      });
      const data = await res.json();
      if (data.success) {
        updateUserUI(data.user);
        fetchUserHistory();
      } else {
        localStorage.removeItem('nexus_jwt_token');
        state.token = null;
      }
    } catch (e) {
      console.warn('Session verification failed.');
    }
  }

  function updateUserUI(user) {
    state.user = user;
    const nameEl = document.getElementById('user-display-name');
    const welcomeName = document.getElementById('welcome-user-name');
    const emailEl = document.getElementById('user-display-email');
    const creditBadge = document.getElementById('credit-count-badge');
    const dashCredits = document.getElementById('dashboard-credits-val');
    const analyticsRemaining = document.getElementById('analytics-remaining-val');
    const fill = document.getElementById('credit-progress-fill');

    if (nameEl) nameEl.textContent = user.name;
    if (welcomeName) welcomeName.textContent = user.name;
    if (emailEl) emailEl.textContent = user.email;

    if (creditBadge) creditBadge.textContent = `${user.credits.toLocaleString()} / 10,000`;
    if (dashCredits) dashCredits.textContent = user.credits.toLocaleString();
    if (analyticsRemaining) analyticsRemaining.textContent = user.credits.toLocaleString();

    if (fill) {
      const pct = Math.max(0, Math.min(100, (user.credits / 10000) * 100));
      fill.style.width = `${pct}%`;
    }

    if (headerLoginBtn) {
      headerLoginBtn.innerHTML = `<i class="fa-solid fa-user-check"></i> ${user.name}`;
      headerLoginBtn.className = 'btn btn-sm btn-outline-glow';
    }
  }

  if (authActionBtn) {
    authActionBtn.addEventListener('click', () => {
      if (state.token) {
        localStorage.removeItem('nexus_jwt_token');
        state.token = null;
        state.user = null;
        location.reload();
      } else {
        openAuthModal('login');
      }
    });
  }

  /* ==========================================================================
     2. ROUTING & TABS
     ========================================================================== */
  const navItems = document.querySelectorAll('.sidebar-nav .nav-item');
  const viewPanels = document.querySelectorAll('.view-panel');

  function switchTab(tabId) {
    state.currentTab = tabId;
    navItems.forEach(item => item.classList.toggle('active', item.dataset.tab === tabId));
    viewPanels.forEach(panel => panel.classList.toggle('active', panel.id === `view-${tabId}`));
    if (tabId === 'dashboard') renderDashboardChart();
    if (tabId === 'history') fetchUserHistory();
  }

  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      switchTab(item.dataset.tab);
    });
  });

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-tab-target]');
    if (btn) switchTab(btn.dataset.tabTarget);
  });

  /* ==========================================================================
     3. REAL AI GENERATION ENDPOINTS
     ========================================================================== */

  // A. REAL TEXT STUDIO
  const generateTextBtn = document.getElementById('generate-text-btn');
  const textPromptInput = document.getElementById('text-prompt-input');
  const textOutputContainer = document.getElementById('text-output-container');

  if (generateTextBtn) {
    generateTextBtn.addEventListener('click', async () => {
      if (!checkAuthGuard()) return;

      const prompt = textPromptInput.value.trim();
      if (!prompt) {
        showToast('Please enter a prompt or topic.', 'warning', 'fa-triangle-exclamation');
        return;
      }

      generateTextBtn.disabled = true;
      generateTextBtn.innerHTML = `<i class="fa-solid fa-circle-notch fa-spin"></i> Processing Real AI Text...`;

      try {
        const res = await fetch(`${API_BASE}/api/ai/text`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${state.token}`
          },
          body: JSON.stringify({
            prompt,
            tone: document.getElementById('text-tone-select').value,
            length: document.getElementById('text-length-select').value
          })
        });
        const data = await res.json();

        if (data.success) {
          textOutputContainer.innerHTML = `<div class="formatted-output">${formatMarkdown(data.output)}</div>`;
          document.getElementById('word-count').textContent = data.output.split(/\s+/).length;
          document.getElementById('tokens-used').textContent = data.tokensUsed;

          if (state.user) {
            state.user.credits = data.remainingCredits;
            updateUserUI(state.user);
          }

          showToast('Real AI Content generated successfully!', 'emerald', 'fa-check');
        } else {
          showToast(data.error || 'Generation error', 'warning', 'fa-triangle-exclamation');
        }
      } catch (err) {
        showToast('Server connection failed.', 'warning', 'fa-wifi');
      }

      generateTextBtn.disabled = false;
      generateTextBtn.innerHTML = `<i class="fa-solid fa-wand-magic-sparkles"></i> Generate Content (420 Credits)`;
    });
  }

  // B. REAL IMAGE GENERATOR (Pollinations AI)
  const styleChips = document.querySelectorAll('.style-chip');
  const ratioChips = document.querySelectorAll('.ratio-chip');
  const generateImgBtn = document.getElementById('generate-image-btn');
  const imagePromptInput = document.getElementById('image-prompt-input');
  const imagePreviewWrapper = document.getElementById('image-preview-wrapper');

  styleChips.forEach(chip => chip.addEventListener('click', () => {
    styleChips.forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    state.selectedStyle = chip.dataset.style;
  }));

  ratioChips.forEach(chip => chip.addEventListener('click', () => {
    ratioChips.forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    state.selectedRatio = chip.dataset.ratio;
  }));

  if (generateImgBtn) {
    generateImgBtn.addEventListener('click', async () => {
      if (!checkAuthGuard()) return;

      const prompt = imagePromptInput.value.trim();
      if (!prompt) {
        showToast('Please enter an art prompt.', 'warning', 'fa-triangle-exclamation');
        return;
      }

      generateImgBtn.disabled = true;
      generateImgBtn.innerHTML = `<i class="fa-solid fa-circle-notch fa-spin"></i> Rendering 8K AI Artwork...`;

      imagePreviewWrapper.innerHTML = `
        <div class="shimmer-loader">
          <i class="fa-solid fa-wand-magic-sparkles fa-spin text-pink" style="font-size: 2.5rem;"></i>
          <p>Generating Real AI Image from Pollinations AI Engine...</p>
        </div>
      `;

      try {
        const res = await fetch(`${API_BASE}/api/ai/image`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${state.token}`
          },
          body: JSON.stringify({
            prompt,
            style: state.selectedStyle,
            ratio: state.selectedRatio,
            seed: document.getElementById('image-seed-input').value
          })
        });
        const data = await res.json();

        if (data.success) {
          imagePreviewWrapper.innerHTML = `<img src="${data.imageUrl}" alt="AI Artwork" class="generated-image-result">`;
          document.getElementById('image-action-btns').classList.remove('hidden');

          if (state.user) {
            state.user.credits = data.remainingCredits;
            updateUserUI(state.user);
          }

          showToast('Real 8K AI Artwork generated!', 'pink', 'fa-image');
          addGalleryItem(data.imageUrl, prompt);
        } else {
          showToast(data.error || 'Image render failed', 'warning', 'fa-triangle-exclamation');
        }
      } catch (err) {
        showToast('Failed to connect to Image server.', 'warning', 'fa-wifi');
      }

      generateImgBtn.disabled = false;
      generateImgBtn.innerHTML = `<i class="fa-solid fa-wand-magic-sparkles"></i> Render Real 8K Artwork (350 Credits)`;
    });
  }

  // C. REAL CODE GENERATOR
  const generateCodeBtn = document.getElementById('generate-code-btn');
  const codePromptInput = document.getElementById('code-prompt-input');
  const codeOutputContainer = document.getElementById('code-output-container');

  if (generateCodeBtn) {
    generateCodeBtn.addEventListener('click', async () => {
      if (!checkAuthGuard()) return;

      const prompt = codePromptInput.value.trim();
      if (!prompt) {
        showToast('Please enter code prompt instructions.', 'warning', 'fa-triangle-exclamation');
        return;
      }

      generateCodeBtn.disabled = true;
      generateCodeBtn.innerHTML = `<i class="fa-solid fa-circle-notch fa-spin"></i> Building Code Module...`;

      try {
        const res = await fetch(`${API_BASE}/api/ai/code`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${state.token}`
          },
          body: JSON.stringify({
            prompt,
            language: document.getElementById('code-lang-select').value
          })
        });
        const data = await res.json();

        if (data.success) {
          codeOutputContainer.innerHTML = `<pre><code>${formatCodeSyntax(data.output)}</code></pre>`;
          if (state.user) {
            state.user.credits = data.remainingCredits;
            updateUserUI(state.user);
          }
          showToast('Code module generated!', 'emerald', 'fa-code');
        } else {
          showToast(data.error || 'Code generation failed', 'warning', 'fa-triangle-exclamation');
        }
      } catch (err) {
        showToast('Failed to connect to Code server.', 'warning', 'fa-wifi');
      }

      generateCodeBtn.disabled = false;
      generateCodeBtn.innerHTML = `<i class="fa-solid fa-code"></i> Generate Code (180 Credits)`;
    });
  }

  // History API Fetch
  async function fetchUserHistory() {
    if (!state.token) return;
    try {
      const res = await fetch(`${API_BASE}/api/history`, {
        headers: { 'Authorization': `Bearer ${state.token}` }
      });
      const data = await res.json();
      if (data.success) {
        const tbody = document.getElementById('full-history-tbody');
        if (tbody) {
          tbody.innerHTML = data.history.map(item => `
            <tr>
              <td><span class="badge badge-${item.type === 'Text' ? 'indigo' : item.type === 'Image' ? 'pink' : 'emerald'}">${item.type}</span></td>
              <td><strong>${item.title}</strong></td>
              <td>${item.model}</td>
              <td>${item.tokens} tokens</td>
              <td>${new Date(item.date).toLocaleDateString()}</td>
            </tr>
          `).join('');
        }
      }
    } catch (e) {
      console.warn('History fetch error');
    }
  }

  // Helper auth check
  function checkAuthGuard() {
    if (!state.token) {
      showToast('Please sign in or register to use credits.', 'warning', 'fa-lock');
      openAuthModal('login');
      return false;
    }
    return true;
  }

  // Toast Utility
  function showToast(msg, type = 'indigo', icon = 'fa-check') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = `toast border-${type}`;
    toast.innerHTML = `<i class="fa-solid ${icon} text-${type}"></i><span>${msg}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100%)';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }

  function addGalleryItem(url, prompt) {
    const grid = document.getElementById('image-gallery-grid');
    if (!grid) return;
    const item = document.createElement('div');
    item.className = 'gallery-item';
    item.innerHTML = `<img src="${url}" alt="${prompt}">`;
    grid.prepend(item);
  }

  function formatMarkdown(str) {
    return str
      .replace(/^# (.*$)/gim, '<h1>$1</h1>')
      .replace(/^## (.*$)/gim, '<h2>$1</h2>')
      .replace(/^### (.*$)/gim, '<h3>$1</h3>')
      .replace(/\*\*(.*)\*\*/gim, '<strong>$1</strong>')
      .replace(/\n/g, '<br>');
  }

  function formatCodeSyntax(str) {
    return str
      .replace(/(import|export|from|const|let|var|return|function|class|def)/g, '<span class="code-keyword">$1</span>')
      .replace(/('[^']*'|"[^"]*")/g, '<span class="code-string">$1</span>');
  }

  function renderDashboardChart() {
    const canvas = document.getElementById('dashboard-chart');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.parentElement.clientWidth || 500;
    canvas.height = 180;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // Draw canvas line graph
    ctx.strokeStyle = '#6366F1';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(30, 140);
    ctx.lineTo(120, 80);
    ctx.lineTo(210, 100);
    ctx.lineTo(300, 40);
    ctx.lineTo(390, 70);
    ctx.lineTo(480, 20);
    ctx.stroke();
  }

  // Initialize Check
  checkUserSession();
});
