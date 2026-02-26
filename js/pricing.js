'use strict';
/* ═══════════════════════════════════════════════════════════
   CYBERAI — pricing.js
   Système de tarification & paiement (Stripe-ready)
   Author : Salim Elghazoui | Dev & Solutions Digitales 🇲🇦
   ═══════════════════════════════════════════════════════════ */

// ─── STATE ─────────────────────────────────────────────────
const PS = {
  billing: 'monthly',  // 'monthly' | 'annual'
  selectedPlan: null,
  faqOpen: null,
  processing: false,
};

// ─── PLANS DATA ─────────────────────────────────────────────
const PLANS = [
  {
    id: 'free',
    name: 'FREE',
    tagClass: 'free',
    desc: 'Parfait pour explorer la plateforme et débuter en cybersécurité.',
    priceMonthly: 0,
    priceAnnual: 0,
    cta: 'Commencer Gratuitement',
    ctaClass: 'free-cta',
    featured: false,
    features: [
      { text: '5 requêtes IA / jour', ok: true },
      { text: 'Terminal basique (10 commandes)', ok: true },
      { text: '3 CTF Challenges', ok: true },
      { text: 'Hash Generator (MD5, SHA-256)', ok: true },
      { text: 'Encoder/Decoder Base64 & URL', ok: true },
      { text: 'Threat Feed (lecture seule)', ok: true },
      { text: 'Scanner réseau — non inclus', ok: false },
      { text: 'CVE Database complète — non inclus', ok: false },
      { text: 'Rapports PDF — non inclus', ok: false },
      { text: 'Support prioritaire — non inclus', ok: false },
    ],
  },
  {
    id: 'pro',
    name: 'PRO',
    tagClass: 'featured',
    desc: 'La suite complète pour les pentesters et chercheurs en sécurité.',
    priceMonthly: 29,
    priceAnnual: 19,
    cta: 'Démarrer PRO',
    ctaClass: 'pro-cta',
    featured: true,
    featuredBadge: '⚡ MOST POPULAR',
    features: [
      { text: 'Requêtes IA illimitées (Claude Sonnet)', ok: true, highlight: true },
      { text: 'Terminal complet (toutes commandes)', ok: true },
      { text: 'Tous les CTF Challenges (40+)', ok: true, highlight: true },
      { text: 'Scanner réseau avancé (Nmap-like)', ok: true },
      { text: 'CVE Database complète + alertes', ok: true },
      { text: 'Hash Tools + Cracker GPU', ok: true },
      { text: 'Threat Map en temps réel', ok: true },
      { text: 'Rapports PDF automatiques', ok: true, highlight: true },
      { text: 'API Access (100 req/jour)', ok: true },
      { text: 'Support prioritaire 24/7', ok: false },
    ],
  },
  {
    id: 'enterprise',
    name: 'ENTERPRISE',
    tagClass: 'enterprise',
    desc: 'Solution sur mesure pour les équipes SOC et les organisations.',
    priceMonthly: 99,
    priceAnnual: 69,
    cta: 'Contacter Sales',
    ctaClass: 'ent-cta',
    featured: false,
    features: [
      { text: 'Tout le plan PRO inclus', ok: true, highlight: true },
      { text: 'Utilisateurs illimités', ok: true },
      { text: 'IA personnalisée (fine-tuning)', ok: true, highlight: true },
      { text: 'Intégration SIEM / SOAR', ok: true },
      { text: 'Tableau de bord équipe SOC', ok: true },
      { text: 'Scan automatisé 24/7', ok: true },
      { text: 'Compliance reports (ISO 27001)', ok: true, highlight: true },
      { text: 'API illimitée + webhooks', ok: true },
      { text: 'SSO / SAML / LDAP', ok: true },
      { text: 'Support dédié SLA 4h', ok: true, highlight: true },
    ],
  },
];

const TESTIMONIALS = [
  { icon: '🛡️', name: 'Yassine Berrada', role: 'Pentester @ CyberDefense MA', stars: 5,
    text: 'CyberAI a transformé ma façon de travailler. L\'assistant IA m\'a aidé à identifier des vulnérabilités critiques que j\'aurais peut-être manquées. Indispensable !' },
  { icon: '🔐', name: 'Nour El Houda', role: 'SOC Analyst @ Attijariwafa', stars: 5,
    text: 'Le threat feed en temps réel et la carte des menaces mondiales nous donnent une visibilité exceptionnelle. La version PRO vaut vraiment chaque dirham.' },
  { icon: '💻', name: 'Mehdi Tazi', role: 'Dev Full-Stack & Bug Hunter', stars: 5,
    text: 'Les CTF challenges sont de vraie qualité pédagogique. J\'ai progressé rapidement en reverse engineering et crypto grâce à CyberAI. Tool incroyable !' },
  { icon: '🌐', name: 'Sara Akl', role: 'CISO @ TechMaroc Group', stars: 5,
    text: 'La version Enterprise nous a permis d\'intégrer CyberAI dans notre SOC. Les rapports automatiques font gagner énormément de temps à notre équipe.' },
];

const FAQS = [
  { q: 'Comment fonctionne l\'essai gratuit ?',
    a: 'Le plan Free est permanent, pas de carte bancaire requise. Vous avez accès aux fonctionnalités de base sans limite de temps. Passez en PRO à tout moment.' },
  { q: 'Puis-je annuler mon abonnement à tout moment ?',
    a: 'Oui, annulation immédiate sans frais ni engagement. Vous gardez l\'accès PRO jusqu\'à la fin de la période payée. Aucune question posée.' },
  { q: 'Quels modes de paiement acceptez-vous ?',
    a: 'Nous acceptons toutes les cartes (Visa, Mastercard, Amex), Apple Pay, Google Pay, et le virement bancaire IBAN pour les entreprises marocaines.' },
  { q: 'L\'IA est-elle vraiment Claude d\'Anthropic ?',
    a: 'Oui, CyberAI utilise Claude Sonnet (Anthropic) spécialisé pour la cybersécurité avec un système prompt expert. Tous les plans PRO et Enterprise y ont accès illimité.' },
  { q: 'Y a-t-il une réduction pour les étudiants ?',
    a: '50% de réduction sur le plan PRO pour les étudiants vérifiés (carte étudiante requise). Contactez-nous à student@cyberai.ma pour en bénéficier.' },
  { q: 'La plateforme est-elle conforme RGPD / CNDP ?',
    a: 'CyberAI est conforme CNDP (Commission Nationale de Protection des Données au Maroc) et RGPD européen. Vos données restent chiffrées et sécurisées AES-256.' },
];

// ─── COMPARISON TABLE DATA ───────────────────────────────────
const COMPARE_ROWS = [
  { cat: 'INTELLIGENCE ARTIFICIELLE' },
  { feature: 'Requêtes IA', free: '5/jour', pro: 'Illimitées', ent: 'Illimitées' },
  { feature: 'Modèle IA', free: 'Haiku', pro: 'Claude Sonnet', ent: 'Claude Opus + Fine-tuning' },
  { feature: 'Historique conversations', free: '7 jours', pro: '1 an', ent: 'Illimité' },
  { cat: 'OUTILS DE SÉCURITÉ' },
  { feature: 'Terminal avancé', free: false, pro: true, ent: true },
  { feature: 'Scanner réseau', free: false, pro: true, ent: true },
  { feature: 'CVE Database', free: '10/mois', pro: 'Complète', ent: 'Complète + API' },
  { feature: 'Hash & Crypto tools', free: 'Basique', pro: 'Avancé', ent: 'Avancé + GPU' },
  { feature: 'Encoder/Decoder', free: true, pro: true, ent: true },
  { feature: 'Threat Map temps réel', free: false, pro: true, ent: true },
  { cat: 'CTF & FORMATION' },
  { feature: 'CTF Challenges', free: '3', pro: '40+', ent: '100+ personnalisés' },
  { feature: 'Certificats', free: false, pro: true, ent: true },
  { feature: 'Parcours d\'apprentissage', free: false, pro: true, ent: true },
  { cat: 'REPORTING & API' },
  { feature: 'Rapports PDF', free: false, pro: true, ent: true },
  { feature: 'API Access', free: false, pro: '100 req/j', ent: 'Illimitée' },
  { feature: 'Webhooks', free: false, pro: false, ent: true },
  { cat: 'SUPPORT & SLA' },
  { feature: 'Support email', free: '48h', pro: '4h', ent: 'SLA 1h dédié' },
  { feature: 'Onboarding dédié', free: false, pro: false, ent: true },
  { feature: 'SLA garanti', free: false, pro: '99.5%', ent: '99.9%' },
];

// ─── HELPERS ────────────────────────────────────────────────
function price(plan) {
  const p = PS.billing === 'annual' ? plan.priceAnnual : plan.priceMonthly;
  return p;
}
function fmtPrice(n) {
  if (n === 0) return '<sup></sup>0<sub>/mois</sub>';
  return `<sup>$</sup>${n}<sub>/mois</sub>`;
}

// ─── RENDER ─────────────────────────────────────────────────
function renderPricing() {
  document.getElementById('page-content').innerHTML = buildPage();
}

function buildPage() {
  return `
    ${buildHero()}
    <div style="padding:0 20px 60px;max-width:1200px;margin:0 auto">
      ${buildPlans()}
      ${buildCompare()}
      ${buildTestimonials()}
      ${buildFAQ()}
      ${buildCTA()}
    </div>
  `;
}

function buildHero() {
  const isAnnual = PS.billing === 'annual';
  return `
<div class="pricing-hero">
  <div class="pricing-tagline">◈ TARIFICATION TRANSPARENTE ◈</div>
  <h1 class="pricing-title">Choisissez votre<br><span>Arsenal Cyber</span></h1>
  <p class="pricing-subtitle">
    De l'exploration gratuite à la suite SOC complète — CyberAI s'adapte à vos besoins.
    Annulez à tout moment, sans engagement.
  </p>
  <div class="billing-toggle">
    <span>Mensuel</span>
    <button class="billing-toggle-switch ${isAnnual ? 'annual' : ''}" onclick="toggleBilling()" id="billing-switch"></button>
    <span style="${isAnnual ? 'color:var(--green)' : ''}">Annuel</span>
    <span class="annual-badge">-35% 🔥</span>
  </div>
</div>`;
}

function buildPlans() {
  const cards = PLANS.map(plan => {
    const p = price(plan);
    const features = plan.features.map(f => `
      <li class="plan-feature ${!f.ok ? 'disabled' : ''} ${f.highlight ? 'featured-feat' : ''}">
        <span class="pf-icon">${f.ok ? '<span class="pf-check">◈</span>' : '<span class="pf-cross">–</span>'}</span>
        ${f.text}
      </li>`).join('');

    return `
<div class="plan-card ${plan.id === 'pro' ? 'featured' : ''} ${plan.tagClass}">
  ${plan.featured ? `<div class="plan-featured-badge">${plan.featuredBadge}</div>` : ''}
  <div class="plan-name">${plan.name}</div>
  <div class="plan-desc">${plan.desc}</div>
  <div class="plan-price-block">
    <div class="plan-price">${fmtPrice(p)}</div>
    ${PS.billing === 'annual' && p > 0 ? `<div class="plan-price-note">Facturé $${p * 12}/an · Économisez $${(plan.priceMonthly - plan.priceAnnual) * 12}/an</div>` : ''}
    ${p === 0 ? '<div class="plan-price-note">Gratuit pour toujours</div>' : ''}
  </div>
  <ul class="plan-features">${features}</ul>
  <button class="plan-cta ${plan.ctaClass}" onclick="selectPlan('${plan.id}')">
    ${plan.id === 'free' ? '▶ ' : '⚡ '}${plan.cta}
  </button>
</div>`;
  }).join('');

  return `<div class="plans-grid">${cards}</div>`;
}

function buildCompare() {
  const rows = COMPARE_ROWS.map(r => {
    if (r.cat) return `<tr class="cat-row"><td colspan="4">${r.cat}</td></tr>`;
    const fmtCell = v => {
      if (v === true) return '<td style="text-align:center"><span class="ct-check">✓</span></td>';
      if (v === false) return '<td style="text-align:center"><span class="ct-cross">–</span></td>';
      return `<td style="text-align:center;font-family:var(--font-mono);font-size:12px">${v}</td>`;
    };
    return `<tr>
      <td>${r.feature}</td>
      ${fmtCell(r.free)}${fmtCell(r.pro)}${fmtCell(r.ent)}
    </tr>`;
  }).join('');

  return `
<div style="margin-bottom:48px">
  <div class="section-title">◈ COMPARAISON DÉTAILLÉE</div>
  <div class="card">
    <div class="card-body" style="padding:0;overflow-x:auto">
      <table class="compare-table">
        <thead>
          <tr>
            <th style="text-align:left;color:var(--text2);min-width:200px">FONCTIONNALITÉ</th>
            <th class="col-free" style="min-width:120px">FREE</th>
            <th class="col-pro" style="min-width:120px">PRO ⚡</th>
            <th class="col-ent" style="min-width:140px">ENTERPRISE</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  </div>
</div>`;
}

function buildTestimonials() {
  const cards = TESTIMONIALS.map(t => `
<div class="testimonial-card">
  <div class="tc-text">${t.text}</div>
  <div class="tc-author">
    <div class="tc-avatar">${t.icon}</div>
    <div>
      <div class="tc-name">${t.name}</div>
      <div class="tc-role">${t.role}</div>
      <div class="tc-stars">${'★'.repeat(t.stars)}</div>
    </div>
  </div>
</div>`).join('');

  return `
<div style="margin-bottom:48px">
  <div class="section-title">◈ ILS UTILISENT CYBERAI</div>
  <div class="testimonials-grid">${cards}</div>
</div>`;
}

function buildFAQ() {
  const items = FAQS.map((f, i) => `
<div class="faq-item ${PS.faqOpen === i ? 'open' : ''}" id="faq-${i}">
  <div class="faq-q" onclick="toggleFaq(${i})">
    <span>${f.q}</span>
    <span class="faq-arrow">▼</span>
  </div>
  <div class="faq-a">${f.a}</div>
</div>`).join('');

  return `
<div style="margin-bottom:48px;max-width:720px;margin-left:auto;margin-right:auto">
  <div class="section-title">◈ FAQ</div>
  ${items}
</div>`;
}

function buildCTA() {
  return `
<div style="text-align:center;padding:40px 20px;background:var(--panel);border:1px solid var(--border);border-radius:16px;position:relative;overflow:hidden;margin-bottom:40px">
  <div style="position:absolute;inset:0;background:radial-gradient(ellipse 60% 80% at 50% 50%,rgba(0,255,136,.05),transparent);pointer-events:none"></div>
  <div style="font-family:var(--font-hud);font-size:28px;font-weight:900;color:var(--green);text-shadow:var(--glow-g);margin-bottom:12px">
    Prêt à élever votre niveau ?
  </div>
  <p style="color:var(--text2);font-size:15px;margin-bottom:24px;max-width:480px;margin-left:auto;margin-right:auto;line-height:1.6">
    Rejoignez 500+ chercheurs en sécurité qui utilisent CyberAI au Maroc et en Afrique du Nord.
  </p>
  <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
    <button class="plan-cta pro-cta" style="width:auto;padding:14px 32px" onclick="selectPlan('pro')">⚡ Démarrer PRO — $29/mois</button>
    <button class="plan-cta free-cta" style="width:auto;padding:14px 32px" onclick="selectPlan('free')">▶ Essai Gratuit</button>
  </div>
  <div style="margin-top:20px;font-family:var(--font-mono);font-size:12px;color:var(--text3)">
    🔒 Paiement sécurisé Stripe · Annulation immédiate · Pas d'engagement
  </div>
</div>`;
}

// ─── PAYMENT MODAL ──────────────────────────────────────────
function selectPlan(planId) {
  if (planId === 'free') {
    showFreeSuccess();
    return;
  }
  if (planId === 'enterprise') {
    showContactSales();
    return;
  }
  PS.selectedPlan = PLANS.find(p => p.id === planId);
  renderModal('form');
}

function renderModal(state) {
  const root = document.getElementById('modal-root');
  if (!root) return;
  if (state === 'form') root.innerHTML = buildPaymentForm();
  else if (state === 'processing') root.innerHTML = buildProcessingModal();
  else if (state === 'success') root.innerHTML = buildSuccessModal();
  else root.innerHTML = '';
}

function closeModal() {
  document.getElementById('modal-root').innerHTML = '';
}

function buildPaymentForm() {
  const plan = PS.selectedPlan;
  const p = price(plan);
  const annualTotal = p * 12;
  const savings = PS.billing === 'annual' ? (plan.priceMonthly - plan.priceAnnual) * 12 : 0;

  return `
<div class="modal-overlay" onclick="if(event.target===this)closeModal()">
  <div class="payment-modal" id="pm">
    <div class="pm-header">
      <div class="pm-title">🔐 PAIEMENT SÉCURISÉ</div>
      <button class="pm-close" onclick="closeModal()">✕</button>
    </div>
    <div class="pm-body">

      <!-- Order Summary -->
      <div class="pm-order-summary">
        <div class="pm-order-header">◈ RÉCAPITULATIF DE COMMANDE</div>
        <div class="pm-order-line">
          <span>Plan <strong style="color:var(--green)">${plan.name}</strong></span>
          <span class="pm-order-price">$${plan.priceMonthly}/mois</span>
        </div>
        ${PS.billing === 'annual' ? `
        <div class="pm-order-line">
          <span style="color:var(--text2);font-size:13px">Facturation annuelle (×12)</span>
          <span style="color:var(--text2);font-size:13px">$${annualTotal}</span>
        </div>
        <div class="pm-order-line">
          <span style="color:var(--green);font-size:13px">Réduction annuelle (-35%)</span>
          <span style="color:var(--green);font-size:13px">-$${savings}</span>
        </div>` : ''}
        <div class="pm-order-line total">
          <span>Total aujourd'hui</span>
          <span class="pm-order-price pm-order-total">$${PS.billing === 'annual' ? annualTotal - savings : p}</span>
        </div>
      </div>

      ${savings > 0 ? `<div class="pm-savings">🎉 Vous économisez $${savings}/an avec la facturation annuelle !</div>` : ''}

      <!-- Customer Info -->
      <div>
        <div class="pm-section-label">INFORMATIONS CLIENT</div>
        <div style="display:flex;flex-direction:column;gap:10px">
          <div class="pm-row">
            <div class="pm-field">
              <label>Prénom</label>
              <input class="pm-input" id="pm-fname" placeholder="Salim" value="Salim">
            </div>
            <div class="pm-field">
              <label>Nom</label>
              <input class="pm-input" id="pm-lname" placeholder="Elghazoui" value="Elghazoui">
            </div>
          </div>
          <div class="pm-field">
            <label>Email</label>
            <input class="pm-input" id="pm-email" type="email" placeholder="salim@example.ma" value="salim@dev-solutions.ma">
          </div>
        </div>
      </div>

      <!-- Card Info -->
      <div>
        <div class="pm-section-label">CARTE BANCAIRE</div>
        <div style="display:flex;flex-direction:column;gap:10px">
          <div class="pm-field">
            <label>Numéro de carte</label>
            <div class="card-field-wrap">
              <input id="pm-card" placeholder="1234 5678 9012 3456" maxlength="19"
                oninput="formatCard(this)" autocomplete="cc-number">
              <div class="card-brand-icons">
                <span class="card-brand" id="brand-visa">💳</span>
              </div>
            </div>
          </div>
          <div class="pm-row">
            <div class="pm-field">
              <label>Date d'expiration</label>
              <div class="card-field-wrap">
                <input id="pm-exp" placeholder="MM / AA" maxlength="7"
                  oninput="formatExp(this)" autocomplete="cc-exp">
              </div>
            </div>
            <div class="pm-field">
              <label>CVC</label>
              <div class="card-field-wrap">
                <input id="pm-cvc" placeholder="●●●" maxlength="4" type="password" autocomplete="cc-csc">
                <span style="color:var(--text3);font-size:16px">🔒</span>
              </div>
            </div>
          </div>
          <div class="pm-field">
            <label>Nom sur la carte</label>
            <input class="pm-input" id="pm-cname" placeholder="SALIM ELGHAZOUI" style="text-transform:uppercase" value="SALIM ELGHAZOUI">
          </div>
        </div>
      </div>

      <!-- Pay Button -->
      <button class="pm-pay-btn" onclick="processPayment()" id="pm-pay-btn">
        <span class="lock-icon">🔐</span>
        PAYER $${PS.billing === 'annual' ? annualTotal - savings : p} MAINTENANT
        <span style="font-size:18px">→</span>
      </button>

      <!-- Security badges -->
      <div class="pm-security">
        <span>🔒 SSL 256-bit</span>
        <span>·</span>
        <span>💳 Stripe Secure</span>
        <span>·</span>
        <span>🛡️ PCI DSS</span>
        <span>·</span>
        <span>✅ Paiement chiffré</span>
      </div>

    </div>
  </div>
</div>`;
}

function buildProcessingModal() {
  return `
<div class="modal-overlay">
  <div class="payment-modal" id="pm" style="position:relative">
    <div class="pm-header">
      <div class="pm-title">🔐 TRAITEMENT EN COURS</div>
    </div>
    <div class="pm-body" style="align-items:center;text-align:center">
      <div class="processing-ring"></div>
      <div class="processing-text">Connexion à Stripe...</div>
      <div class="processing-steps" id="proc-steps">
        <div class="ps-step active" id="step-0"><div class="ps-dot"></div> Validation de la carte</div>
        <div class="ps-step" id="step-1"><div class="ps-dot"></div> Authentification 3D Secure</div>
        <div class="ps-step" id="step-2"><div class="ps-dot"></div> Traitement du paiement</div>
        <div class="ps-step" id="step-3"><div class="ps-dot"></div> Activation du compte PRO</div>
      </div>
    </div>
  </div>
</div>`;
}

function buildSuccessModal() {
  const plan = PS.selectedPlan;
  const p = price(plan);
  const ref = 'PI_' + Math.random().toString(36).substring(2,10).toUpperCase();
  const now = new Date().toLocaleString('fr-FR');
  return `
<div class="modal-overlay">
  <div class="payment-modal" id="pm">
    <div class="pm-header">
      <div class="pm-title">✅ PAIEMENT CONFIRMÉ</div>
      <button class="pm-close" onclick="closeModal();window.location.href='index.html'">✕</button>
    </div>
    <div class="pm-body">
      <div class="payment-success">
        <div class="success-hex">✅</div>
        <div class="success-title">ACCÈS PRO ACTIVÉ !</div>
        <div class="success-subtitle">
          Bienvenue dans CyberAI PRO, Salim ! 🎉<br>
          Votre compte est maintenant actif. Toutes les fonctionnalités sont débloquées.
        </div>
        <div class="success-details">
          <div>Plan <span class="sd-val">${plan.name} (${PS.billing === 'annual' ? 'Annuel' : 'Mensuel'})</span></div>
          <div>Montant <span class="sd-val">$${PS.billing === 'annual' ? p * 12 : p}</span></div>
          <div>Référence <span class="sd-val" style="color:var(--cyan);font-size:11px">${ref}</span></div>
          <div>Date <span class="sd-val">${now}</span></div>
          <div>Email <span class="sd-val" style="font-size:11px">salim@dev-solutions.ma</span></div>
          <div>Prochain débit <span class="sd-val">${PS.billing === 'annual' ? 'Dans 12 mois' : 'Dans 30 jours'}</span></div>
        </div>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
          <button class="plan-cta pro-cta" style="width:auto;padding:12px 24px"
            onclick="window.location.href='index.html'">▶ Accéder à la plateforme</button>
          <button class="plan-cta free-cta" style="width:auto;padding:12px 24px"
            onclick="downloadReceipt('${ref}')">📄 Télécharger reçu</button>
        </div>
      </div>
    </div>
  </div>
</div>`;
}

function showFreeSuccess() {
  document.getElementById('modal-root').innerHTML = `
<div class="modal-overlay" onclick="if(event.target===this)closeModal()">
  <div class="payment-modal">
    <div class="pm-header">
      <div class="pm-title">▶ COMPTE GRATUIT</div>
      <button class="pm-close" onclick="closeModal()">✕</button>
    </div>
    <div class="pm-body">
      <div class="payment-success">
        <div class="success-hex">🆓</div>
        <div class="success-title">ACCÈS GRATUIT ACTIVÉ !</div>
        <div class="success-subtitle">
          Votre compte Free est prêt. Explorez la plateforme sans carte bancaire.
          Passez en PRO à tout moment pour débloquer toutes les fonctionnalités.
        </div>
        <button class="plan-cta pro-cta" style="width:100%;margin-bottom:10px"
          onclick="window.location.href='index.html'">▶ Commencer maintenant</button>
        <button class="plan-cta free-cta" style="width:100%"
          onclick="closeModal();selectPlan('pro')">⚡ Passer en PRO</button>
      </div>
    </div>
  </div>
</div>`;
}

function showContactSales() {
  document.getElementById('modal-root').innerHTML = `
<div class="modal-overlay" onclick="if(event.target===this)closeModal()">
  <div class="payment-modal">
    <div class="pm-header">
      <div class="pm-title">📞 CONTACTER SALES</div>
      <button class="pm-close" onclick="closeModal()">✕</button>
    </div>
    <div class="pm-body">
      <div style="text-align:center;padding:20px 0">
        <div style="font-size:48px;margin-bottom:16px">🤝</div>
        <div class="success-title" style="color:var(--cyan)">PLAN ENTERPRISE</div>
        <div class="success-subtitle">
          Pour les équipes et organisations. Notre équipe vous contactera sous 24h pour un devis personnalisé.
        </div>
      </div>
      <div style="display:flex;flex-direction:column;gap:10px">
        <input class="pm-input" placeholder="Votre nom complet" value="Salim Elghazoui">
        <input class="pm-input" placeholder="Email professionnel" value="salim@dev-solutions.ma">
        <input class="pm-input" placeholder="Nom de l'entreprise" value="Dev & Solutions Digitales">
        <input class="pm-input" placeholder="Taille de l'équipe" value="10-50 personnes">
        <textarea class="pm-input" rows="3" placeholder="Vos besoins spécifiques...">SOC intégration, 15 analystes, compliance ISO 27001</textarea>
        <button class="plan-cta ent-cta" style="width:100%" onclick="submitEnterprise()">
          📩 Envoyer la demande
        </button>
      </div>
    </div>
  </div>
</div>`;
}

// ─── PAYMENT PROCESSING ──────────────────────────────────────
function processPayment() {
  // Basic validation
  const card = document.getElementById('pm-card')?.value.replace(/\s/g, '');
  const exp  = document.getElementById('pm-exp')?.value;
  const cvc  = document.getElementById('pm-cvc')?.value;
  const email= document.getElementById('pm-email')?.value;

  if (!email || !email.includes('@')) {
    document.getElementById('pm-email')?.classList.add('error');
    shakeModal(); return;
  }
  if (!card || card.length < 15) {
    shakeModal('Numéro de carte invalide'); return;
  }
  if (!exp || exp.length < 5) {
    shakeModal('Date d\'expiration invalide'); return;
  }
  if (!cvc || cvc.length < 3) {
    shakeModal('CVC invalide'); return;
  }

  // Simulate processing
  renderModal('processing');
  const steps = ['step-0','step-1','step-2','step-3'];
  let current = 0;
  const iv = setInterval(() => {
    if (current > 0) {
      const prev = document.getElementById(steps[current-1]);
      if (prev) { prev.className = 'ps-step done'; }
    }
    const el = document.getElementById(steps[current]);
    if (el) el.className = 'ps-step active';
    const txt = document.querySelector('.processing-text');
    if (txt) txt.textContent = ['Validation carte...','3D Secure...','Chargement...','Activation PRO...'][current];
    current++;
    if (current > steps.length) {
      clearInterval(iv);
      setTimeout(() => renderModal('success'), 600);
    }
  }, 900);
}

function shakeModal(msg) {
  const pm = document.getElementById('pm');
  if (pm) {
    pm.style.animation = 'none';
    pm.style.transform = 'translateX(-8px)';
    setTimeout(() => { pm.style.transform = 'translateX(8px)'; }, 80);
    setTimeout(() => { pm.style.transform = 'translateX(0)'; pm.style.animation = ''; }, 160);
  }
  if (msg) {
    const existing = document.querySelector('.pm-err-msg');
    if (existing) existing.remove();
    const div = document.createElement('div');
    div.className = 'pm-err-msg';
    div.style.cssText = 'color:var(--red);font-family:var(--font-mono);font-size:12px;text-align:center;padding:6px;';
    div.textContent = '✗ ' + msg;
    document.querySelector('.pm-pay-btn')?.before(div);
  }
}

function downloadReceipt(ref) {
  const plan = PS.selectedPlan;
  const p = price(plan);
  const content = `CYBERAI — REÇU DE PAIEMENT
══════════════════════════════════════
Référence   : ${ref}
Date        : ${new Date().toLocaleString('fr-FR')}
Client      : Salim Elghazoui
Email       : salim@dev-solutions.ma
══════════════════════════════════════
Plan        : CyberAI ${plan.name}
Facturation : ${PS.billing === 'annual' ? 'Annuelle' : 'Mensuelle'}
Montant     : $${PS.billing === 'annual' ? p * 12 : p}
Méthode     : Carte bancaire (Stripe)
Statut      : ✅ PAYÉ
══════════════════════════════════════
Merci pour votre confiance !
CyberAI — Dev & Solutions Digitales
Casablanca, Maroc 🇲🇦
`;
  const blob = new Blob([content], { type: 'text/plain' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `recu_cyberai_${ref}.txt`;
  a.click();
}

function submitEnterprise() {
  closeModal();
  setTimeout(() => {
    document.getElementById('modal-root').innerHTML = `
<div class="modal-overlay" onclick="if(event.target===this)closeModal()">
  <div class="payment-modal">
    <div class="pm-body">
      <div class="payment-success">
        <div class="success-hex">📩</div>
        <div class="success-title" style="color:var(--cyan)">DEMANDE ENVOYÉE !</div>
        <div class="success-subtitle">Notre équipe vous contactera sous 24h. Vérifiez votre boîte email.</div>
        <button class="plan-cta ent-cta" style="width:100%" onclick="closeModal()">✕ Fermer</button>
      </div>
    </div>
  </div>
</div>`;
  }, 100);
}

// ─── CARD FORMATTING ────────────────────────────────────────
function formatCard(el) {
  let v = el.value.replace(/\D/g, '').substring(0, 16);
  el.value = v.replace(/(.{4})/g, '$1 ').trim();
  // Detect brand
  const brand = document.getElementById('brand-visa');
  if (brand) {
    if (v.startsWith('4')) brand.textContent = '💳 Visa';
    else if (v.startsWith('5')) brand.textContent = '💳 MC';
    else if (v.startsWith('3')) brand.textContent = '💳 Amex';
    else brand.textContent = '💳';
  }
}
function formatExp(el) {
  let v = el.value.replace(/\D/g, '').substring(0, 4);
  if (v.length >= 2) v = v.substring(0, 2) + ' / ' + v.substring(2);
  el.value = v;
}

// ─── INTERACTIONS ────────────────────────────────────────────
function toggleBilling() {
  PS.billing = PS.billing === 'monthly' ? 'annual' : 'monthly';
  renderPricing();
}
function toggleFaq(i) {
  PS.faqOpen = PS.faqOpen === i ? null : i;
  renderPricing();
}

// ─── INIT ────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', renderPricing);
