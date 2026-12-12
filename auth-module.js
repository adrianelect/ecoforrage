/**
 * EcoForraje UTNBA - Módulo de Autenticación y Ciberseguridad Educativa
 * IIFE compatible con ejecución directa (file:// y HTTP) sin import/export.
 * Expone window.EcoAuth.
 */
(function (global) {
  'use strict';

  var SESSION_KEY = 'ecoforraje_session';
  var STYLE_ID = 'eco-auth-styles';
  var OVERLAY_ID = 'authOverlay';

  var DEMO_ACCOUNTS = [
    {
      username: 'productor',
      password: 'campo2026',
      role: 'producer',
      roleLabel: 'Productor',
      name: 'Juan Pérez (Chacra La Esperanza)',
      description: 'Acceso de campo: ve el clima de su vagón, registra la cosecha diaria y revisa su contrato.'
    },
    {
      username: 'soporte',
      password: 'utnba2026',
      role: 'tech',
      roleLabel: 'Soporte Técnico',
      name: 'Ing. Adrian Vigne (Soporte Técnico UTNBA)',
      description: 'Acceso técnico y comercial: monitorea toda la flota, alertas remotas, mantenimiento y costos CAPEX/OPEX.'
    }
  ];

  var state = {
    onLoginSuccess: null,
    onLogout: null,
    memorySession: null,
    badgeContainers: [],
    initialized: false
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function findAccountByUsername(username) {
    var normalized = String(username || '').trim().toLowerCase();
    for (var i = 0; i < DEMO_ACCOUNTS.length; i++) {
      if (DEMO_ACCOUNTS[i].username === normalized) {
        return DEMO_ACCOUNTS[i];
      }
    }
    return null;
  }

  function buildPublicSession(account) {
    return {
      username: account.username,
      role: account.role,
      roleLabel: account.roleLabel,
      name: account.name,
      description: account.description,
      loginAt: new Date().toISOString()
    };
  }

  function readStorage() {
    try {
      return global.sessionStorage.getItem(SESSION_KEY);
    } catch (err) {
      return state.memorySession ? JSON.stringify(state.memorySession) : null;
    }
  }

  function writeStorage(sessionObj) {
    var safeSession = global.EcoSecurity
      ? global.EcoSecurity.redactSensitiveFields(sessionObj)
      : sessionObj;
    state.memorySession = safeSession;
    try {
      global.sessionStorage.setItem(SESSION_KEY, JSON.stringify(safeSession));
    } catch (err) {
      // Respaldo en memoria si el navegador restringe sessionStorage en file://
    }
  }

  function clearStorage() {
    state.memorySession = null;
    try {
      global.sessionStorage.removeItem(SESSION_KEY);
    } catch (err) {
      // Ignorar si sessionStorage no está disponible
    }
  }

  function getSession() {
    var raw = readStorage();
    if (!raw) {
      return null;
    }
    try {
      var parsed = JSON.parse(raw);
      if (!parsed || !parsed.username || !parsed.role) {
        return null;
      }
      var validAccount = findAccountByUsername(parsed.username);
      if (!validAccount || validAccount.role !== parsed.role) {
        return null;
      }
      return {
        username: validAccount.username,
        role: validAccount.role,
        roleLabel: validAccount.roleLabel,
        name: parsed.name || validAccount.name,
        description: parsed.description || validAccount.description,
        loginAt: parsed.loginAt || null
      };
    } catch (err) {
      return null;
    }
  }

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) {
      return;
    }
    var style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = [
      '#authOverlay {',
      '  position: fixed;',
      '  inset: 0;',
      '  z-index: 99999;',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: center;',
      '  padding: 20px;',
      '  overflow-y: auto;',
      '  background: var(--bg, var(--background, #f6f8f6));',
      '  background: color-mix(in srgb, var(--bg, var(--background, #f6f8f6)) 92%, rgba(20, 35, 27, 0.25));',
      '  backdrop-filter: blur(8px);',
      '  -webkit-backdrop-filter: blur(8px);',
      '  color: var(--text, var(--foreground, #24332b));',
      '  font-family: var(--font-sans, "Inter", "Segoe UI", system-ui, -apple-system, sans-serif);',
      '}',
      '#authOverlay[hidden] { display: none !important; }',
      '#authOverlay * { box-sizing: border-box; }',
      '#authOverlay .eco-auth-card {',
      '  width: 100%;',
      '  max-width: 860px;',
      '  margin: auto;',
      '  background: var(--surface, var(--card, #fcfdfc));',
      '  border: 1px solid var(--border, #d9e4dc);',
      '  border-radius: 18px;',
      '  box-shadow: 0 18px 48px rgba(24, 42, 32, 0.12);',
      '  overflow: hidden;',
      '  display: grid;',
      '  grid-template-columns: 1.05fr 0.95fr;',
      '}',
      '@media (max-width: 780px) {',
      '  #authOverlay .eco-auth-card { grid-template-columns: 1fr; }',
      '}',
      '#authOverlay .eco-auth-main {',
      '  padding: 28px 28px 24px;',
      '  display: flex;',
      '  flex-direction: column;',
      '  gap: 16px;',
      '}',
      '#authOverlay .eco-auth-aside {',
      '  padding: 26px 24px;',
      '  background: var(--surface-alt, var(--content, #edf3ee));',
      '  border-left: 1px solid var(--border, #d9e4dc);',
      '  display: flex;',
      '  flex-direction: column;',
      '  gap: 16px;',
      '}',
      '@media (max-width: 780px) {',
      '  #authOverlay .eco-auth-aside {',
      '    border-left: none;',
      '    border-top: 1px solid var(--border, #d9e4dc);',
      '  }',
      '}',
      '#authOverlay .eco-auth-brand {',
      '  display: flex;',
      '  align-items: center;',
      '  gap: 12px;',
      '}',
      '#authOverlay .eco-auth-logo {',
      '  width: 42px;',
      '  height: 42px;',
      '  border-radius: 12px;',
      '  display: inline-flex;',
      '  align-items: center;',
      '  justify-content: center;',
      '  background: var(--surface-alt, var(--content, #edf3ee));',
      '  background: color-mix(in srgb, var(--primary, #2e7d5b) 14%, transparent);',
      '  color: var(--primary, #2e7d5b);',
      '  border: 1px solid var(--border, #d9e4dc);',
      '  border: 1px solid color-mix(in srgb, var(--primary, #2e7d5b) 28%, transparent);',
      '  flex-shrink: 0;',
      '}',
      '#authOverlay .eco-auth-title {',
      '  margin: 0;',
      '  font-size: 1.22rem;',
      '  font-weight: 700;',
      '  letter-spacing: -0.01em;',
      '  color: var(--text, var(--foreground, #24332b));',
      '}',
      '#authOverlay .eco-auth-subtitle {',
      '  margin: 2px 0 0;',
      '  font-size: 0.85rem;',
      '  color: var(--text-muted, var(--muted-foreground, #5e7267));',
      '}',
      '#authOverlay .eco-auth-form {',
      '  display: flex;',
      '  flex-direction: column;',
      '  gap: 14px;',
      '}',
      '#authOverlay .eco-auth-field {',
      '  display: flex;',
      '  flex-direction: column;',
      '  gap: 6px;',
      '}',
      '#authOverlay .eco-auth-label {',
      '  font-size: 0.84rem;',
      '  font-weight: 600;',
      '  color: var(--text, var(--foreground, #24332b));',
      '}',
      '#authOverlay .eco-auth-input-wrap {',
      '  position: relative;',
      '  display: flex;',
      '  align-items: center;',
      '}',
      '#authOverlay .eco-auth-input {',
      '  width: 100%;',
      '  padding: 10px 12px;',
      '  border-radius: 10px;',
      '  border: 1px solid var(--border, #d9e4dc);',
      '  background: var(--bg, var(--background, #f6f8f6));',
      '  color: var(--text, var(--foreground, #24332b));',
      '  font-size: 0.94rem;',
      '  font-family: inherit;',
      '  transition: border-color 0.15s ease, box-shadow 0.15s ease;',
      '}',
      '#authOverlay .eco-auth-input-pw { padding-right: 92px; }',
      '#authOverlay .eco-auth-input:focus {',
      '  outline: none;',
      '  border-color: var(--primary, #2e7d5b);',
      '  box-shadow: 0 0 0 3px color-mix(in srgb, var(--primary, #2e7d5b) 18%, transparent);',
      '}',
      '#authOverlay .eco-auth-toggle-pw {',
      '  position: absolute;',
      '  right: 6px;',
      '  top: 50%;',
      '  transform: translateY(-50%);',
      '  border: 1px solid var(--border, #d9e4dc);',
      '  background: var(--surface, var(--card, #fcfdfc));',
      '  color: var(--text-muted, var(--muted-foreground, #5e7267));',
      '  border-radius: 7px;',
      '  padding: 4px 9px;',
      '  font-size: 0.76rem;',
      '  font-weight: 600;',
      '  cursor: pointer;',
      '  font-family: inherit;',
      '  display: inline-flex;',
      '  align-items: center;',
      '  gap: 4px;',
      '}',
      '#authOverlay .eco-auth-toggle-pw:hover {',
      '  color: var(--text, var(--foreground, #24332b));',
      '  border-color: var(--primary, #2e7d5b);',
      '}',
      '#authOverlay .eco-auth-error {',
      '  padding: 10px 12px;',
      '  border-radius: 10px;',
      '  font-size: 0.84rem;',
      '  line-height: 1.4;',
      '  color: var(--danger, var(--error, #c75450));',
      '  background: var(--surface-alt, var(--content, #edf3ee));',
      '  background: color-mix(in srgb, var(--danger, var(--error, #c75450)) 10%, transparent);',
      '  border: 1px solid var(--danger, var(--error, #c75450));',
      '  border: 1px solid color-mix(in srgb, var(--danger, var(--error, #c75450)) 30%, transparent);',
      '}',
      '#authOverlay .eco-auth-error[hidden] { display: none; }',
      '#authOverlay .eco-auth-submit {',
      '  width: 100%;',
      '  padding: 11px 16px;',
      '  border: none;',
      '  border-radius: 10px;',
      '  background: var(--primary, #2e7d5b);',
      '  color: var(--primary-fg, var(--primary-foreground, #fcfdfc));',
      '  font-size: 0.94rem;',
      '  font-weight: 600;',
      '  font-family: inherit;',
      '  cursor: pointer;',
      '  transition: opacity 0.15s ease, transform 0.1s ease;',
      '}',
      '#authOverlay .eco-auth-submit:hover { opacity: 0.94; }',
      '#authOverlay .eco-auth-submit:active { transform: translateY(1px); }',
      '#authOverlay .eco-auth-quick-section {',
      '  display: flex;',
      '  flex-direction: column;',
      '  gap: 9px;',
      '  margin-top: 2px;',
      '}',
      '#authOverlay .eco-auth-quick-title {',
      '  font-size: 0.78rem;',
      '  font-weight: 700;',
      '  text-transform: uppercase;',
      '  letter-spacing: 0.04em;',
      '  color: var(--text-muted, var(--muted-foreground, #5e7267));',
      '}',
      '#authOverlay .eco-auth-quick-grid {',
      '  display: grid;',
      '  grid-template-columns: 1fr 1fr;',
      '  gap: 10px;',
      '}',
      '@media (max-width: 480px) {',
      '  #authOverlay .eco-auth-quick-grid { grid-template-columns: 1fr; }',
      '}',
      '#authOverlay .eco-auth-quick-card {',
      '  text-align: left;',
      '  padding: 11px 12px;',
      '  border-radius: 12px;',
      '  border: 1px solid var(--border, #d9e4dc);',
      '  background: var(--surface-alt, var(--content, #edf3ee));',
      '  color: var(--text, var(--foreground, #24332b));',
      '  cursor: pointer;',
      '  font-family: inherit;',
      '  display: flex;',
      '  flex-direction: column;',
      '  gap: 5px;',
      '  transition: border-color 0.15s ease, background 0.15s ease, transform 0.12s ease;',
      '}',
      '#authOverlay .eco-auth-quick-card:hover {',
      '  border-color: var(--primary, #2e7d5b);',
      '  background: color-mix(in srgb, var(--primary, #2e7d5b) 8%, var(--surface, var(--card, #fcfdfc)));',
      '  transform: translateY(-1px);',
      '}',
      '#authOverlay .eco-auth-quick-head {',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: space-between;',
      '  gap: 6px;',
      '  font-size: 0.85rem;',
      '  font-weight: 700;',
      '}',
      '#authOverlay .eco-auth-pill {',
      '  font-size: 0.7rem;',
      '  font-weight: 700;',
      '  padding: 2px 7px;',
      '  border-radius: 999px;',
      '  background: color-mix(in srgb, var(--primary, #2e7d5b) 14%, transparent);',
      '  color: var(--primary, #2e7d5b);',
      '}',
      '#authOverlay .eco-auth-pill--tech {',
      '  background: color-mix(in srgb, var(--warning, #c7822b) 16%, transparent);',
      '  color: var(--warning, #c7822b);',
      '}',
      '#authOverlay .eco-auth-creds {',
      '  font-family: var(--font-mono, ui-monospace, Consolas, monospace);',
      '  font-size: 0.75rem;',
      '  color: var(--text-muted, var(--muted-foreground, #5e7267));',
      '}',
      '#authOverlay .eco-auth-guide {',
      '  background: var(--surface, var(--card, #fcfdfc));',
      '  border: 1px solid var(--border, #d9e4dc);',
      '  border-radius: 14px;',
      '  padding: 16px;',
      '  display: flex;',
      '  flex-direction: column;',
      '  gap: 10px;',
      '}',
      '#authOverlay .eco-auth-guide-title {',
      '  margin: 0;',
      '  font-size: 0.94rem;',
      '  font-weight: 700;',
      '  color: var(--text, var(--foreground, #24332b));',
      '  display: flex;',
      '  align-items: center;',
      '  gap: 8px;',
      '}',
      '#authOverlay .eco-auth-guide-text {',
      '  margin: 0;',
      '  font-size: 0.83rem;',
      '  line-height: 1.5;',
      '  color: var(--text-muted, var(--muted-foreground, #5e7267));',
      '}',
      '#authOverlay .eco-auth-guide-list {',
      '  margin: 0;',
      '  padding-left: 18px;',
      '  display: flex;',
      '  flex-direction: column;',
      '  gap: 8px;',
      '  font-size: 0.82rem;',
      '  line-height: 1.45;',
      '  color: var(--text, var(--foreground, #24332b));',
      '}',
      '#authOverlay .eco-auth-role-box {',
      '  background: var(--surface, var(--card, #fcfdfc));',
      '  border: 1px solid var(--border, #d9e4dc);',
      '  border-radius: 12px;',
      '  padding: 12px 14px;',
      '  display: flex;',
      '  flex-direction: column;',
      '  gap: 8px;',
      '}',
      '#authOverlay .eco-auth-role-item {',
      '  font-size: 0.8rem;',
      '  line-height: 1.42;',
      '  color: var(--text-muted, var(--muted-foreground, #5e7267));',
      '}',
      '#authOverlay .eco-auth-role-item strong {',
      '  color: var(--text, var(--foreground, #24332b));',
      '}',
      '.eco-auth-badge {',
      '  display: inline-flex;',
      '  align-items: center;',
      '  flex-wrap: wrap;',
      '  gap: 10px;',
      '  padding: 6px 10px;',
      '  border-radius: 12px;',
      '  background: var(--surface-alt, var(--content, #edf3ee));',
      '  border: 1px solid var(--border, #d9e4dc);',
      '  color: var(--text, var(--foreground, #24332b));',
      '  font-size: 0.82rem;',
      '}',
      '.eco-auth-badge-user {',
      '  display: flex;',
      '  flex-direction: column;',
      '  line-height: 1.25;',
      '}',
      '.eco-auth-badge-name {',
      '  font-weight: 600;',
      '  color: var(--text, var(--foreground, #24332b));',
      '}',
      '.eco-auth-badge-role {',
      '  font-size: 0.73rem;',
      '  font-weight: 600;',
      '  color: var(--success, #2d8a5e);',
      '}',
      '.eco-auth-badge-role--tech {',
      '  color: var(--warning, #c7822b);',
      '}',
      '.eco-auth-logout-btn {',
      '  padding: 5px 10px;',
      '  border-radius: 8px;',
      '  border: 1px solid var(--border, #d9e4dc);',
      '  background: var(--surface, var(--card, #fcfdfc));',
      '  color: var(--text, var(--foreground, #24332b));',
      '  font-size: 0.78rem;',
      '  font-weight: 600;',
      '  font-family: inherit;',
      '  cursor: pointer;',
      '  transition: border-color 0.15s ease, color 0.15s ease;',
      '}',
      '.eco-auth-logout-btn:hover {',
      '  border-color: var(--danger, var(--error, #c75450));',
      '  color: var(--danger, var(--error, #c75450));',
      '}'
    ].join('\n');
    document.head.appendChild(style);
  }

  function createOverlayMarkup() {
    var producer = DEMO_ACCOUNTS[0];
    var tech = DEMO_ACCOUNTS[1];

    return [
      '<div class="eco-auth-card" role="dialog" aria-modal="true" aria-labelledby="ecoAuthTitle">',
      '  <div class="eco-auth-main">',
      '    <div class="eco-auth-brand">',
      '      <div class="eco-auth-logo" aria-hidden="true">',
      '        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">',
      '          <rect x="3" y="11" width="18" height="10" rx="2"></rect>',
      '          <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>',
      '        </svg>',
      '      </div>',
      '      <div>',
      '        <h2 id="ecoAuthTitle" class="eco-auth-title">Acceso Seguro EcoForraje</h2>',
      '        <p class="eco-auth-subtitle">Plataforma de monitoreo y control · UTNBA</p>',
      '      </div>',
      '    </div>',
      '    <form id="authForm" class="eco-auth-form" novalidate>',
      '      <div class="eco-auth-field">',
      '        <label class="eco-auth-label" for="authUsername">Usuario</label>',
      '        <input id="authUsername" class="eco-auth-input" type="text" autocomplete="username" placeholder="Ej: productor o soporte" required />',
      '      </div>',
      '      <div class="eco-auth-field">',
      '        <label class="eco-auth-label" for="authPassword">Contraseña</label>',
      '        <div class="eco-auth-input-wrap">',
      '          <input id="authPassword" class="eco-auth-input eco-auth-input-pw" type="password" autocomplete="current-password" placeholder="Ingresá tu contraseña" required />',
      '          <button type="button" id="authTogglePassword" class="eco-auth-toggle-pw" aria-pressed="false" aria-label="Mostrar contraseña">',
      '            <span>Mostrar</span>',
      '          </button>',
      '        </div>',
      '      </div>',
      '      <div id="authError" class="eco-auth-error" role="alert" aria-live="polite" hidden></div>',
      '      <button type="submit" class="eco-auth-submit">Ingresar al panel</button>',
      '    </form>',
      '    <div class="eco-auth-quick-section">',
      '      <div class="eco-auth-quick-title">Acceso rápido de prueba (1 clic)</div>',
      '      <div class="eco-auth-quick-grid">',
      '        <button type="button" class="eco-auth-quick-card" data-quick-user="' + escapeHtml(producer.username) + '">',
      '          <div class="eco-auth-quick-head">',
      '            <span>Productor</span>',
      '            <span class="eco-auth-pill">Campo</span>',
      '          </div>',
      '          <div class="eco-auth-creds">Usuario: ' + escapeHtml(producer.username) + '<br>Clave: ' + escapeHtml(producer.password) + '</div>',
      '        </button>',
      '        <button type="button" class="eco-auth-quick-card" data-quick-user="' + escapeHtml(tech.username) + '">',
      '          <div class="eco-auth-quick-head">',
      '            <span>Soporte Técnico</span>',
      '            <span class="eco-auth-pill eco-auth-pill--tech">UTNBA</span>',
      '          </div>',
      '          <div class="eco-auth-creds">Usuario: ' + escapeHtml(tech.username) + '<br>Clave: ' + escapeHtml(tech.password) + '</div>',
      '        </button>',
      '      </div>',
      '    </div>',
      '  </div>',
      '  <aside class="eco-auth-aside">',
      '    <div class="eco-auth-guide">',
      '      <h3 class="eco-auth-guide-title">',
      '        <span aria-hidden="true">&#128737;&#65039;</span>',
      '        <span>¿Por qué pedimos usuario y contraseña? (Guía rápida)</span>',
      '      </h3>',
      '      <p class="eco-auth-guide-text">',
      '        Un vagón hidropónico conectado a internet administra activos físicos de alto valor. Autenticarse protege dos datos e interfaces críticas:',
      '      </p>',
      '      <ul class="eco-auth-guide-list">',
      '        <li><strong>Ubicación GPS exacta del vagón:</strong> evita exponer dónde está instalada la unidad y previene robos rurales de equipamiento.</li>',
      '        <li><strong>Accionamiento remoto de bombas de riego:</strong> impide manipulaciones maliciosas que podrían inundar, secar o dañar la producción forrajera.</li>',
      '      </ul>',
      '    </div>',
      '    <div class="eco-auth-role-box">',
      '      <div class="eco-auth-role-item">',
      '        <strong>Rol Productor:</strong> ' + escapeHtml(producer.description),
      '      </div>',
      '      <div class="eco-auth-role-item">',
      '        <strong>Rol Soporte Técnico / Empresa:</strong> ' + escapeHtml(tech.description),
      '      </div>',
      '    </div>',
      '  </aside>',
      '</div>'
    ].join('\n');
  }

  function showError(message) {
    var errorEl = document.getElementById('authError');
    if (!errorEl) {
      return;
    }
    if (!message) {
      errorEl.textContent = '';
      errorEl.hidden = true;
      return;
    }
    errorEl.textContent = message;
    errorEl.hidden = false;
  }

  function setOverlayVisible(visible) {
    var overlay = document.getElementById(OVERLAY_ID);
    if (!overlay) {
      return;
    }
    overlay.hidden = !visible;
    if (document.body) {
      document.body.style.overflow = visible ? 'hidden' : '';
    }
  }

  function refreshRegisteredBadges() {
    var validContainers = [];
    for (var i = 0; i < state.badgeContainers.length; i++) {
      var el = state.badgeContainers[i];
      if (el && document.contains(el)) {
        renderSessionBadge(el, true);
        validContainers.push(el);
      }
    }
    state.badgeContainers = validContainers;
  }

  function completeLogin(account) {
    var session = buildPublicSession(account);
    writeStorage(session);
    showError('');
    setOverlayVisible(false);
    refreshRegisteredBadges();
    if (typeof state.onLoginSuccess === 'function') {
      state.onLoginSuccess(session);
    }
    return session;
  }

  var loginLimiter = global.EcoSecurity
    ? global.EcoSecurity.createRateLimiter({ key: 'login', maxAttempts: 5, windowMs: 60000, lockoutMs: 30000 })
    : null;

  function handleFormSubmit(event) {
    if (event) {
      event.preventDefault();
    }
    if (loginLimiter) {
      var rl = loginLimiter.check();
      if (!rl.allowed) {
        var secs = Math.ceil(rl.remainingMs / 1000);
        showError('Demasiados intentos fallidos (OWASP API4). Esperá ' + secs + ' s antes de volver a intentar.');
        return;
      }
    }

    var userInput = document.getElementById('authUsername');
    var passInput = document.getElementById('authPassword');
    var rawUser = userInput ? userInput.value.trim() : '';
    var rawPass = passInput ? passInput.value : '';

    if (!rawUser || !rawPass) {
      showError('Ingresá tu usuario y contraseña, o elegí una de las tarjetas de acceso rápido de prueba.');
      return;
    }

    var account = findAccountByUsername(rawUser);
    if (!account || account.password !== rawPass) {
      if (loginLimiter) {
        var after = loginLimiter.consume();
        if (!after.allowed) {
          showError('Límite de intentos alcanzado (OWASP API4). Acceso pausado 30 s para proteger la cuenta.');
          return;
        }
      }
      showError('Usuario o contraseña incorrectos. Probá con productor / campo2026 o soporte / utnba2026.');
      if (passInput) {
        passInput.focus();
      }
      return;
    }

    if (loginLimiter) {
      loginLimiter.reset();
    }
    completeLogin(account);
  }

  function ensureOverlay() {
    injectStyles();
    var existing = document.getElementById(OVERLAY_ID);
    if (existing) {
      return existing;
    }

    var overlay = document.createElement('div');
    overlay.id = OVERLAY_ID;
    overlay.innerHTML = createOverlayMarkup();
    document.body.appendChild(overlay);

    var form = document.getElementById('authForm');
    if (form) {
      form.addEventListener('submit', handleFormSubmit);
    }

    var userInput = document.getElementById('authUsername');
    var passInput = document.getElementById('authPassword');
    var toggleBtn = document.getElementById('authTogglePassword');

    if (toggleBtn && passInput) {
      toggleBtn.addEventListener('click', function () {
        var isHidden = passInput.type === 'password';
        passInput.type = isHidden ? 'text' : 'password';
        toggleBtn.setAttribute('aria-pressed', isHidden ? 'true' : 'false');
        toggleBtn.setAttribute('aria-label', isHidden ? 'Ocultar contraseña' : 'Mostrar contraseña');
        var labelSpan = toggleBtn.querySelector('span');
        if (labelSpan) {
          labelSpan.textContent = isHidden ? 'Ocultar' : 'Mostrar';
        }
      });
    }

    var quickButtons = overlay.querySelectorAll('[data-quick-user]');
    for (var i = 0; i < quickButtons.length; i++) {
      quickButtons[i].addEventListener('click', function () {
        var targetUsername = this.getAttribute('data-quick-user');
        var account = findAccountByUsername(targetUsername);
        if (!account) {
          return;
        }
        if (userInput) {
          userInput.value = account.username;
        }
        if (passInput) {
          passInput.value = account.password;
        }
        showError('');
        completeLogin(account);
      });
    }

    return overlay;
  }

  function resolveContainer(containerEl) {
    if (!containerEl) {
      return null;
    }
    if (typeof containerEl === 'string') {
      return document.querySelector(containerEl);
    }
    return containerEl;
  }

  function renderSessionBadge(containerEl, skipRegister) {
    var target = resolveContainer(containerEl);
    if (!target) {
      return;
    }
    injectStyles();

    if (!skipRegister && state.badgeContainers.indexOf(target) === -1) {
      state.badgeContainers.push(target);
    }

    var session = getSession();
    if (!session) {
      target.innerHTML = '';
      return;
    }

    var roleClass = session.role === 'tech' ? 'eco-auth-badge-role eco-auth-badge-role--tech' : 'eco-auth-badge-role';
    target.innerHTML = [
      '<div class="eco-auth-badge" data-role="' + escapeHtml(session.role) + '">',
      '  <div class="eco-auth-badge-user">',
      '    <span class="eco-auth-badge-name">' + escapeHtml(session.name) + '</span>',
      '    <span class="' + roleClass + '">' + escapeHtml(session.roleLabel) + ' (@' + escapeHtml(session.username) + ')</span>',
      '  </div>',
      '  <button type="button" class="eco-auth-logout-btn">Cerrar sesión</button>',
      '</div>'
    ].join('\n');

    var logoutBtn = target.querySelector('.eco-auth-logout-btn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', function () {
        logout();
      });
    }
  }

  function logout() {
    clearStorage();
    refreshRegisteredBadges();

    var overlay = ensureOverlay();
    var userInput = document.getElementById('authUsername');
    var passInput = document.getElementById('authPassword');
    var toggleBtn = document.getElementById('authTogglePassword');

    if (userInput) {
      userInput.value = '';
    }
    if (passInput) {
      passInput.value = '';
      passInput.type = 'password';
    }
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-pressed', 'false');
      toggleBtn.setAttribute('aria-label', 'Mostrar contraseña');
      var labelSpan = toggleBtn.querySelector('span');
      if (labelSpan) {
        labelSpan.textContent = 'Mostrar';
      }
    }

    showError('');
    setOverlayVisible(true);

    if (overlay && userInput) {
      userInput.focus();
    }
    if (typeof state.onLogout === 'function') {
      state.onLogout();
    }
  }

  function init(options) {
    var opts = options || {};
    state.onLoginSuccess = typeof opts.onLoginSuccess === 'function' ? opts.onLoginSuccess : null;
    state.onLogout = typeof opts.onLogout === 'function' ? opts.onLogout : null;
    state.initialized = true;

    function boot() {
      ensureOverlay();
      var currentSession = getSession();
      if (currentSession) {
        setOverlayVisible(false);
        refreshRegisteredBadges();
        if (state.onLoginSuccess) {
          state.onLoginSuccess(currentSession);
        }
      } else {
        setOverlayVisible(true);
        var userInput = document.getElementById('authUsername');
        if (userInput) {
          userInput.focus();
        }
      }
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', boot, { once: true });
    } else {
      boot();
    }
  }

  global.EcoAuth = {
    init: init,
    getSession: getSession,
    logout: logout,
    renderSessionBadge: renderSessionBadge
  };
})(window);
