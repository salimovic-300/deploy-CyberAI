# 🚀 CyberAI v3.0 — Guide de Déploiement
### Par Salim Elghazoui | Dev & Solutions Digitales 🇲🇦

---

## 📁 Structure du projet

```
CyberAI_Deploy/
├── index.html          ← App principale
├── pricing.html        ← Page tarification + paiement
├── netlify.toml        ← Config Netlify
├── vercel.json         ← Config Vercel
├── css/
│   ├── style.css       ← Styles principaux
│   └── pricing.css     ← Styles page pricing
└── js/
    ├── app.js          ← Logique app (1400+ lignes)
    └── pricing.js      ← Logique paiement Stripe
```

---

## 🌐 OPTION 1 — Déployer sur Netlify (recommandé, gratuit)

### Méthode drag & drop (2 minutes)

1. Aller sur **https://netlify.com** → Se connecter / créer un compte
2. Dashboard → cliquer **"Add new site"** → **"Deploy manually"**
3. **Glisser-déposer le dossier `CyberAI_Deploy`** dans la zone de drop
4. ✅ Netlify génère une URL automatique : `https://random-name.netlify.app`

### Méthode CLI (recommandée)

```bash
# Installer Netlify CLI
npm install -g netlify-cli

# Se connecter
netlify login

# Déployer depuis le dossier
cd CyberAI_Deploy
netlify deploy --prod --dir .
```

### Domaine personnalisé Netlify

```
Dashboard → Your site → Domain settings
→ Add custom domain → cyberai.ma (ou votre domaine)
→ DNS: Ajouter CNAME www → your-site.netlify.app
```

---

## ⚡ OPTION 2 — Déployer sur Vercel

```bash
# Installer Vercel CLI
npm install -g vercel

# Déployer
cd CyberAI_Deploy
vercel --prod

# URL générée : https://cyberai-salim.vercel.app
```

---

## 🐙 OPTION 3 — GitHub Pages (gratuit)

```bash
# 1. Créer un repo GitHub : "cyberai"
# 2. Pousser le code
git init
git add .
git commit -m "🚀 CyberAI v3.0 — Salim Elghazoui"
git remote add origin https://github.com/votre-username/cyberai.git
git push -u origin main

# 3. GitHub → Settings → Pages → Source: main branch
# URL: https://votre-username.github.io/cyberai
```

---

## 💳 INTÉGRATION STRIPE (paiements réels)

### 1. Créer un compte Stripe
→ https://stripe.com → Sign up (gratuit, KYC requis au Maroc)

### 2. Récupérer vos clés API

```
Dashboard Stripe → Developers → API Keys
→ Publishable key : pk_live_xxxx (côté client)
→ Secret key      : sk_live_xxxx (côté serveur — JAMAIS exposé côté client)
```

### 3. Intégrer Stripe.js dans pricing.html

```html
<!-- Ajouter dans <head> de pricing.html -->
<script src="https://js.stripe.com/v3/"></script>
```

### 4. Remplacer le formulaire simulé par Stripe Elements

```javascript
// Dans pricing.js — remplacer processPayment()
const stripe = Stripe('pk_live_VOTRE_CLE');
const elements = stripe.elements();

const cardElement = elements.create('card', {
  style: {
    base: {
      color: '#00ff88',
      fontFamily: 'Share Tech Mono, monospace',
      backgroundColor: '#050810',
    }
  }
});
cardElement.mount('#card-element');

async function processPayment() {
  const { paymentMethod, error } = await stripe.createPaymentMethod({
    type: 'card',
    card: cardElement,
    billing_details: {
      name: document.getElementById('pm-cname').value,
      email: document.getElementById('pm-email').value,
    }
  });

  if (error) {
    shakeModal(error.message);
    return;
  }

  // Envoyer paymentMethod.id à votre backend
  const response = await fetch('/api/create-subscription', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      paymentMethodId: paymentMethod.id,
      planId: PS.selectedPlan.id,
      email: document.getElementById('pm-email').value,
    })
  });
  
  const data = await response.json();
  if (data.success) renderModal('success');
  else shakeModal(data.error);
}
```

### 5. Backend Node.js (Express) — server.js

```javascript
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const express = require('express');
const app = express();
app.use(express.json());

// Prix Stripe (créer dans le dashboard)
const PRICE_IDS = {
  pro_monthly:    'price_xxxx_pro_monthly',
  pro_annual:     'price_xxxx_pro_annual',
  enterprise_monthly: 'price_xxxx_ent_monthly',
};

app.post('/api/create-subscription', async (req, res) => {
  const { paymentMethodId, planId, email } = req.body;
  
  try {
    // Créer ou récupérer customer
    const customers = await stripe.customers.list({ email });
    let customer = customers.data[0] || await stripe.customers.create({
      email,
      payment_method: paymentMethodId,
      invoice_settings: { default_payment_method: paymentMethodId }
    });

    // Créer l'abonnement
    const subscription = await stripe.subscriptions.create({
      customer: customer.id,
      items: [{ price: PRICE_IDS[planId] }],
      expand: ['latest_invoice.payment_intent'],
    });

    res.json({ success: true, subscriptionId: subscription.id });
  } catch (error) {
    res.json({ success: false, error: error.message });
  }
});

app.listen(3001, () => console.log('Stripe server running on :3001'));
```

### 6. Variables d'environnement

```bash
# .env (NE PAS committer sur GitHub !)
STRIPE_SECRET_KEY=sk_live_xxxx
STRIPE_WEBHOOK_SECRET=whsec_xxxx
```

### 7. Webhook Stripe (pour confirmer les paiements)

```javascript
app.post('/webhook', express.raw({type:'application/json'}), (req, res) => {
  const sig = req.headers['stripe-signature'];
  const event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  
  if (event.type === 'invoice.paid') {
    // Activer le compte PRO de l'utilisateur
    const email = event.data.object.customer_email;
    activateProAccount(email);
  }
  res.json({ received: true });
});
```

---

## 🌍 Domaines recommandés

| Option | Prix | Registrar |
|--------|------|-----------|
| cyberai.ma | ~200 DH/an | MARNIC (anrt.ma) |
| cyberai.tech | ~$5/an | Namecheap |
| cyberai.io | ~$40/an | GoDaddy |
| salim.dev | ~$12/an | Google Domains |

---

## 🔒 Sécurité en production

```nginx
# nginx.conf — Headers de sécurité
add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-Frame-Options "SAMEORIGIN" always;
add_header Content-Security-Policy "default-src 'self' https: 'unsafe-inline'" always;
```

---

## 📊 Analytics recommandés

- **Plausible** (privacy-first, RGPD) : plausible.io
- **Google Analytics 4** : analytics.google.com
- **Posthog** : posthog.com (open source)

---

*CyberAI v3.0 — Salim Elghazoui | Dev & Solutions Digitales | Casablanca 🇲🇦*
