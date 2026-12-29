/* ==========================================================================
   ZUVACKA.EU — Interactive Logic & EN/SK Localization
   ========================================================================== */

(() => {
  'use strict';

  const i18n = {
    en: {
      'nav.features': 'Features',
      'nav.pricing': 'Pricing',
      'nav.compare': 'Why Us',
      'nav.faq': 'FAQ',
      'nav.cta': 'START SERVER',

      'hero.title': 'THE BEST<br />WAY TO HOST<br />MINECRAFT.',
      'hero.subtitle': 'Simple, fast, lag-free game servers built by real players. No queues, no surprise bills — just launch and play with your squad.',
      'hero.cta': 'LAUNCH YOUR SERVER',
      'hero.note': 'Ready in 30 seconds · From €2.90/mo',
      'hero.versions': 'MC 1.8 – 1.21.5 + FiveM',
      'hero.viewAll': 'View all',
      'hero.status': '99.9% uptime · Low-ping EU nodes',

      'speed.eyebrow': 'PERFORMANCE',
      'speed.title': 'ZERO-LAG<br />SERVER HOSTING.',
      'speed.subtitle': 'Spin up your world on fast NVMe hardware in Europe, invite your friends, and actually enjoy 20 TPS — even with heavy modpacks.',
      'speed.compat': '--- Works with popular modpacks & plugins.',

      'vibe.eyebrow': 'FOR REAL PLAYERS',
      'vibe.title': 'HOSTING THAT<br />JUST MAKES SENSE.',
      'vibe.subtitle': 'No bloated enterprise jargon or shady renewals. Built by a small team of Minecraft nerds who wanted hosting to actually feel fun.',
      'vibe.c1.anno': '--- Fair price!',
      'vibe.c1.title': 'Pay Only What You Use',
      'vibe.c1.desc': '1 credit = €0.01. Credits never expire and you can pause or scale anytime.',
      'vibe.c2.anno': '--- Fresh!',
      'vibe.c2.title': '1-Click Fresh Setup',
      'vibe.c2.desc': 'Pick a version, name your world, press start. No Linux commands needed.',
      'vibe.c3.anno': '--- Solid!',
      'vibe.c3.title': 'Bedrock Protection',
      'vibe.c3.desc': 'Always-on DDoS shield & reliable EU infrastructure keep your world safe.',
      'vibe.c4.anno': '--- Wave hi!',
      'vibe.c4.title': 'Human Support',
      'vibe.c4.desc': 'Real players answer on Discord & email. No robotic copy-paste replies.',

      'tools.eyebrow': 'CONTROL PANEL',
      'tools.title': 'PLAY WITH<br />YOUR FRIENDS.',
      'tools.subtitle': 'Everything you need to run a smooth SMP or modded world, packed inside our clean custom panel powered by Pterodactyl.',
      'tools.t1.title': 'AI Helper',
      'tools.t1.q': 'Server crashed after adding mods :(',
      'tools.t1.a': 'Missing GeckoLib 1.21.5 — fix in 1 click!',
      'tools.t2.title': 'Sub-Users',
      'tools.t2.note': 'Share console safely',
      'tools.t3.title': 'Auto Backups',
      'tools.t4.title': 'Credit Wallet',
      'tools.t4.sub': '= €12.50 · Never expires',

      'pricing.eyebrow': 'SIMPLE PRICING',
      'pricing.title': 'FAST.<br />FRIENDLY.<br />FOR EVERYONE.',
      'pricing.subtitle': 'Transparent credit pricing with zero hidden renewals. Start small for your duo or scale up for a full modded community.',
      'pricing.monthly': 'Monthly Plan',
      'pricing.credits': 'Credits (1 CR = €0.01)',
      'pricing.refund': '14-day refund on unused credits · Instant activation',
      'pricing.perMo': '/mo',

      'plan.p1.name': 'DUO / STARTER',
      'plan.p1.players': '2–5 players',
      'plan.p2.name': 'SQUAD SMP ★',
      'plan.p2.players': '5–12 players',
      'plan.p3.name': 'MODDED',
      'plan.p3.players': '10–25 players',
      'plan.p4.name': 'NETWORK',
      'plan.p4.players': '25+ / FiveM',
      'plan.common.ddos': 'DDoS Protection & AI Helper',
      'plan.common.all': 'Auto Backups + Free Subdomain',
      'plan.common.mod': 'All-the-Mods / Fabric Ready',
      'plan.common.vip': 'Priority Discord Support',
      'plan.cta': 'PICK STARTER',
      'plan.ctaPopular': 'LAUNCH SQUAD',
      'plan.ctaMod': 'PICK MODDED',
      'plan.ctaNet': 'PICK NETWORK',

      'compare.leftTitle': 'Ditch the free-host queues!',
      'compare.leftDesc': 'Tired of waiting 15 minutes just to load a laggy chunk? Switch to Zuvacka and keep your world online 24/7.',
      'compare.feature': 'Feature',
      'compare.free': 'Free Hosts',
      'compare.r1': 'Startup Queue',
      'compare.r2': 'Online 24/7',
      'compare.sleeps': 'Sleeps when empty',
      'compare.always': 'Always on',
      'compare.r3': 'Ads & Popups',
      'compare.everywhere': 'Everywhere',
      'compare.zero': 'Zero ads',
      'compare.r4': 'Modpacks',
      'compare.limited': 'Very limited',
      'compare.full': 'Full FTP + 1-click',
      'compare.rightTitle': 'Estimate your squad size',
      'compare.rightDesc': 'Slide to see the exact RAM and monthly credit cost you actually need — no overpaying.',

      'est.players': 'Players online',
      'est.type': 'Server type',
      'est.recommended': 'Recommended',
      'est.cta': 'DEPLOY THIS CONFIG',

      'reviews.eyebrow': 'COMMUNITY',
      'reviews.title': 'WHAT PLAYERS SAY<br />ABOUT ZUVACKA.',
      'reviews.subtitle': 'Real feedback from friends, SMP admins, and modpack builders.',

      'faq.title': 'FAQ',
      'faq.q1': 'How fast is my server online after paying?',
      'faq.a1': 'Your server is provisioned automatically on our Pterodactyl panel within about 30 seconds. Pick your Minecraft version or modpack, click Start, and share the IP with your friends right away.',
      'faq.q2': 'How do Zuvacka credits work?',
      'faq.a2': 'Simple math: 1 credit = €0.01. Top up safely with Comgate (card, Apple/Google Pay, bank QR), your credits never expire, and unused credits can be refunded within 14 days.',
      'faq.q3': 'Can I move my world from Aternos or another host?',
      'faq.a3': 'Yes! Download your world folder, upload it via the built-in file manager or SFTP, and keep playing with zero queues and full control over plugins and configs.',
      'faq.q4': 'What games and modloaders do you support?',
      'faq.a4': 'We support Minecraft Java (Vanilla, Paper, Purpur, Spigot, Fabric, Forge, NeoForge), Minecraft Bedrock, and FiveM. Custom JAR uploads are always allowed.',
      'faq.q5': 'Can I cancel anytime or withdraw from my contract?',
      'faq.a5': 'Of course. No lock-ins and no dark patterns. You can stop renewals in one click or use the online contract withdrawal link in our footer (§ 20a EU consumer protection).',
      'faq.more': 'Ask us anything on email ↗',

      'news.title': 'SUBSCRIBE<br />FOR DEALS',
      'news.placeholder': 'Your email address...',
      'news.cta': 'SUBSCRIBE',
      'news.legal': 'By signing up you accept our <a href="#footer" data-open-terms>Terms &amp; Conditions</a>. Zero spam, only promos &amp; updates.',
      'news.success': 'You are in! Watch your inbox for launch codes and server deals.',

      'footer.product': 'Product',
      'footer.launch': 'Launch Server',
      'footer.panel': 'Game Panel ↗',
      'footer.features': 'Features',
      'footer.pricing': 'Pricing & Credits',
      'footer.compare': 'Why Switch',
      'footer.faq': 'FAQ',
      'footer.community': 'Community',
      'footer.legal': 'Legal',
      'footer.privacy': 'Privacy Policy',
      'footer.terms': 'Terms & Conditions (VOP)',
      'footer.withdraw': 'Withdraw from Contract (§ 20a)',

      'modal.title': 'LAUNCH YOUR SERVER',
      'modal.game': 'Game / Software',
      'modal.plan': 'Server Plan',
      'modal.name': 'Subdomain Name',
      'modal.total': 'Estimated Total',
      'modal.submit': 'CONTINUE TO PANEL →',
      'modal.note': 'Redirects to panel.zuvacka.eu · 14-day unused credit refund',

      'ver.title': 'SUPPORTED VERSIONS',
      'ver.intro': 'Every major Minecraft release and modloader runs out of the box, plus custom JAR support.',

      'wd.title': 'WITHDRAW FROM CONTRACT (§ 20a)',
      'wd.intro': 'In accordance with EU Directive 2023/2673 (§ 20a Act 108/2024 Z. z.), submit your withdrawal request online. Confirmation is sent to your email immediately.',
      'wd.name': 'Full Name',
      'wd.email': 'Account Email',
      'wd.order': 'Order / Contract ID',
      'wd.submit': 'CONFIRM WITHDRAWAL',
      'wd.done': 'Withdrawal request recorded. Confirmation would be emailed from legal@zuvacka.eu.'
    },
    sk: {
      'nav.features': 'Výhody',
      'nav.pricing': 'Cenník',
      'nav.compare': 'Prečo my',
      'nav.faq': 'FAQ',
      'nav.cta': 'SPUSTIŤ SERVER',

      'hero.title': 'NAJLEPŠÍ<br />HOSTING PRE<br />MINECRAFT.',
      'hero.subtitle': 'Jednoduché, rýchle herné servery bez lagov vytvorené hráčmi. Žiadne čakačky, žiadne skryté poplatky — len klikni a hraj s partiou.',
      'hero.cta': 'SPUSTIŤ VLASTNÝ SERVER',
      'hero.note': 'Online do 30 sekúnd · Od 2,90 €/mes',
      'hero.versions': 'MC 1.8 – 1.21.5 + FiveM',
      'hero.viewAll': 'Zobraziť všetky',
      'hero.status': '99,9 % dostupnosť · Nízky ping v EÚ',

      'speed.eyebrow': 'VÝKON',
      'speed.title': 'HOSTING<br />BEZ LAGOV.',
      'speed.subtitle': 'Spusti svoj svet na rýchlom NVMe hardvéri v Európe, pozvi kamošov a uži si stabilných 20 TPS — aj s modpackmi.',
      'speed.compat': '--- Funguje s obľúbenými modpackmi a pluginmi.',

      'vibe.eyebrow': 'PRE SKUTOČNÝCH HRÁČOV',
      'vibe.title': 'HOSTING, KTORÝ<br />DÁVA ZMYSEL.',
      'vibe.subtitle': 'Žiadny korporátny balast ani nejasné faktúry. Vytvorené malým tímom Minecraft hráčov, ktorí chcú, aby hosting bol jednoduchý.',
      'vibe.c1.anno': '--- Férová cena!',
      'vibe.c1.title': 'Platíš len za to, čo využiješ',
      'vibe.c1.desc': '1 kredit = 0,01 €. Kredity neexpirujú a server môžeš kedykoľvek prispôsobiť.',
      'vibe.c2.anno': '--- Čerstvé!',
      'vibe.c2.title': 'Nastavenie na 1 klik',
      'vibe.c2.desc': 'Vyber verziu, zadaj názov sveta a stlač Štart. Žiadny zložitý Linux.',
      'vibe.c3.anno': '--- Pevné!',
      'vibe.c3.title': 'Bedrock ochrana',
      'vibe.c3.desc': 'Nepretržitá DDoS ochrana a spoľahlivá EÚ infraštruktúra chránia tvoj svet.',
      'vibe.c4.anno': '--- Ahoj!',
      'vibe.c4.title': 'Ľudská podpora',
      'vibe.c4.desc': 'Skutoční hráči ti poradia na Discorde aj e-maile. Žiadni otravní roboti.',

      'tools.eyebrow': 'ADMIN PANEL',
      'tools.title': 'HRAJ SO<br />SVOJOU PARTIOU.',
      'tools.subtitle': 'Všetko potrebné pre plynulé SMP alebo modovaný svet v prehľadnom paneli napojenom na Pterodactyl.',
      'tools.t1.title': 'AI Asistent',
      'tools.t1.q': 'Server padol po pridaní modov :(',
      'tools.t1.a': 'Chýba GeckoLib 1.21.5 — oprav na 1 klik!',
      'tools.t2.title': 'Prístupy',
      'tools.t2.note': 'Zdieľaj konzolu bezpečne',
      'tools.t3.title': 'Auto Zálohy',
      'tools.t4.title': 'Kreditová peňaženka',
      'tools.t4.sub': '= 12,50 € · Bez expirácie',

      'pricing.eyebrow': 'JEDNODUCHÝ CENNÍK',
      'pricing.title': 'RÝCHLY.<br />PRIATEĽSKÝ.<br />PRE KAŽDÉHO.',
      'pricing.subtitle': 'Transparentný kreditový systém bez prekvapení. Začni v malom pre duo alebo rozbehni veľkú komunitu.',
      'pricing.monthly': 'Mesačne',
      'pricing.credits': 'Kredity (1 CR = 0,01 €)',
      'pricing.refund': '14-dňové vrátenie nevyčerpaných kreditov · Okamžitá aktivácia',
      'pricing.perMo': '/mes',

      'plan.p1.name': 'DUO / STARTER',
      'plan.p1.players': '2–5 hráčov',
      'plan.p2.name': 'SQUAD SMP ★',
      'plan.p2.players': '5–12 hráčov',
      'plan.p3.name': 'MODDED',
      'plan.p3.players': '10–25 hráčov',
      'plan.p4.name': 'NETWORK',
      'plan.p4.players': '25+ / FiveM',
      'plan.common.ddos': 'DDoS ochrana & AI Asistent',
      'plan.common.all': 'Auto zálohy + subdoména zdarma',
      'plan.common.mod': 'Pripravené pre Modpacky / Fabric',
      'plan.common.vip': 'Prioritná podpora na Discorde',
      'plan.cta': 'VYBRAŤ STARTER',
      'plan.ctaPopular': 'SPUSTIŤ SQUAD',
      'plan.ctaMod': 'VYBRAŤ MODDED',
      'plan.ctaNet': 'VYBRAŤ NETWORK',

      'compare.leftTitle': 'Zbav sa čakačiek na free hostingu!',
      'compare.leftDesc': 'Nebaví ťa čakať 15 minút v rade len na lagujúce chunky? Prejdi na Zuvacku a maj svet online 24/7.',
      'compare.feature': 'Vlastnosť',
      'compare.free': 'Free hosting',
      'compare.r1': 'Čakacia doba',
      'compare.r2': 'Online 24/7',
      'compare.sleeps': 'Vypína sa',
      'compare.always': 'Stále beží',
      'compare.r3': 'Reklamy',
      'compare.everywhere': 'Všade',
      'compare.zero': 'Žiadne',
      'compare.r4': 'Modpacky',
      'compare.limited': 'Obmedzené',
      'compare.full': 'Plné FTP + 1 klik',
      'compare.rightTitle': 'Odhadni veľkosť partie',
      'compare.rightDesc': 'Posuň posuvník a zisti presnú RAM a cenu v kreditoch — bez preplácania.',

      'est.players': 'Hráčov online',
      'est.type': 'Typ servera',
      'est.recommended': 'Odporúčame',
      'est.cta': 'NASADIŤ TÚTO KONFIGURÁCIU',

      'reviews.eyebrow': 'KOMUNITA',
      'reviews.title': 'ČO HOVORIA HRÁČI<br />O ZUVACKE.',
      'reviews.subtitle': 'Skúsenosti od partii, správcov SMP aj tvorcov modpackov.',

      'faq.title': 'FAQ',
      'faq.q1': 'Ako rýchlo bude server online po zaplatení?',
      'faq.a1': 'Server sa vytvorí automaticky v paneli Pterodactyl do približne 30 sekúnd. Vyber verziu alebo modpack, klikni na Štart a pošli IP kamošom.',
      'faq.q2': 'Ako fungujú kredity na Zuvacke?',
      'faq.a2': 'Jednoduchá matematika: 1 kredit = 0,01 €. Dobiť môžeš bezpečne cez Comgate (karta, Apple/Google Pay, QR), kredity neexpirujú a nevyčerpané vieš vrátiť do 14 dní.',
      'faq.q3': 'Môžem preniesť svet z Aternosu alebo iného hostingu?',
      'faq.a3': 'Áno! Stiahni priečinok so svetom, nahraj ho cez správcu súborov alebo SFTP a pokračuj bez čakania a s plnou kontrolou.',
      'faq.q4': 'Aké hry a modloadery podporujete?',
      'faq.a4': 'Podporujeme Minecraft Java (Vanilla, Paper, Purpur, Spigot, Fabric, Forge, NeoForge), Minecraft Bedrock aj FiveM. Vlastné JAR súbory sú povolené.',
      'faq.q5': 'Môžem kedykoľvek zrušiť alebo odstúpiť od zmluvy?',
      'faq.a5': 'Samozrejme. Bez viazanosti a trikov. Predplatné vypneš jedným klikom alebo cez formulár odstúpenia v pätičke (§ 20a zákona 108/2024 Z. z.).',
      'faq.more': 'Napíš nám čokoľvek na e-mail ↗',

      'news.title': 'ODBER<br />NOVINIEK',
      'news.placeholder': 'Tvoja e-mailová adresa...',
      'news.cta': 'ODOBERAŤ',
      'news.legal': 'Prihlásením súhlasíš s našimi <a href="#footer" data-open-terms>VOP</a>. Žiadny spam, iba zľavy a novinky.',
      'news.success': 'Si v zozname! Sleduj e-mail pre zľavové kódy a novinky.',

      'footer.product': 'Produkt',
      'footer.launch': 'Spustiť server',
      'footer.panel': 'Herný panel ↗',
      'footer.features': 'Výhody',
      'footer.pricing': 'Cenník a kredity',
      'footer.compare': 'Prečo prejsť',
      'footer.faq': 'FAQ',
      'footer.community': 'Komunita',
      'footer.legal': 'Právne',
      'footer.privacy': 'Ochrana osobných údajov',
      'footer.terms': 'VOP',
      'footer.withdraw': 'Odstúpiť od zmluvy (§ 20a)',

      'modal.title': 'SPUSTIŤ VLASTNÝ SERVER',
      'modal.game': 'Hra / Softvér',
      'modal.plan': 'Balík',
      'modal.name': 'Názov subdomény',
      'modal.total': 'Odhadovaná cena',
      'modal.submit': 'POKRAČOVAŤ DO PANELU →',
      'modal.note': 'Presmeruje na panel.zuvacka.eu · 14-dňové vrátenie kreditov',

      'ver.title': 'PODPOROVANÉ VERZIE',
      'ver.intro': 'Každá hlavná verzia Minecraftu aj modloader beží okamžite, plus vlastné JAR súbory.',

      'wd.title': 'ODSTÚPENIE OD ZMLUVY (§ 20a)',
      'wd.intro': 'V súlade so smernicou EÚ 2023/2673 (§ 20a zákona 108/2024 Z. z.) odošli odstúpenie online. Potvrdenie dostaneš okamžite e-mailom.',
      'wd.name': 'Meno a priezvisko',
      'wd.email': 'E-mail účtu',
      'wd.order': 'Číslo objednávky / zmluvy',
      'wd.submit': 'POTVRDIŤ ODSTÚPENIE',
      'wd.done': 'Žiadosť o odstúpenie bola zaznamenaná. Potvrdenie odosielame z legal@zuvacka.eu.'
    }
  };

  const reviews = {
    en: [
      {
        quote: 'Switched our survival SMP from a free host in 10 minutes. Zero queues, solid 20 TPS even when everyone flies with elytra!',
        author: '@matej_smp on Discord'
      },
      {
        quote: 'Finally a Minecraft host where the panel doesn’t look like a 2009 spreadsheet. The AI crash helper saved our Friday night.',
        author: '@kika_builds on TikTok'
      },
      {
        quote: 'Credits never expire and €5.90 split across 6 friends is basically free. Best price-to-chill ratio we found in Slovakia.',
        author: '@ondrej_mc on Instagram'
      },
      {
        quote: 'Support actually replied like normal humans and helped fix our Forge modpack conflict in five minutes.',
        author: '@david_plays on Discord'
      }
    ],
    sk: [
      {
        quote: 'Presunuli sme naše SMP z free hostingu za 10 minút. Žiadne čakačky, stabilných 20 TPS aj keď všetci lietajú s elytrou!',
        author: '@matej_smp na Discorde'
      },
      {
        quote: 'Konečne hosting, kde panel nevyzerá ako tabuľka z roku 2009. AI asistent na pády nám zachránil piatkový večer.',
        author: '@kika_builds na TikToku'
      },
      {
        quote: 'Kredity neexpirujú a 5,90 € rozdelených medzi 6 kamošov je skoro zadarmo. Najlepší pomer ceny a pohody na Slovensku.',
        author: '@ondrej_mc na Instagrame'
      },
      {
        quote: 'Podpora odpísala normálne ľudsky a pomohla opraviť konflikt v Forge modpacku do piatich minút.',
        author: '@david_plays na Discorde'
      }
    ]
  };

  let currentLang = 'en';
  let currentBilling = 'monthly';
  let currentReview = 0;

  // --- Language Switcher ---
  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    const dict = i18n[lang];

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key]) el.innerHTML = dict[key];
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key]) el.setAttribute('placeholder', dict[key]);
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });

    updatePrices();
    updateEstimator();
    renderReviews();
  }

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  // --- Billing Mode Toggle ---
  function updatePrices() {
    document.querySelectorAll('.plan-price').forEach((el) => {
      const val = el.dataset[currentBilling];
      const suffix = currentBilling === 'monthly'
        ? `<small>${i18n[currentLang]['pricing.perMo']}</small>`
        : `<small>${currentLang === 'sk' ? '/mes v kreditoch' : '/mo in CR'}</small>`;
      el.innerHTML = `${val}${suffix}`;
    });
  }

  document.querySelectorAll('.toggle-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentBilling = btn.dataset.billing;
      document.querySelectorAll('.toggle-btn').forEach((b) => b.classList.toggle('active', b === btn));
      updatePrices();
      updateEstimator();
    });
  });

  // --- Squad Size Estimator ---
  const playerSlider = document.getElementById('playerSlider');
  const playerCountLabel = document.getElementById('playerCountLabel');
  const estPlanName = document.getElementById('estPlanName');
  const estPriceLabel = document.getElementById('estPriceLabel');
  const estDeployBtn = document.getElementById('estDeployBtn');
  let estMult = 1;
  let recommendedPlanValue = 'Squad SMP|5.90|590';

  function updateEstimator() {
    const players = Number(playerSlider.value);
    const load = players * estMult;
    playerCountLabel.textContent = currentLang === 'sk' ? `${players} hráčov` : `${players} players`;

    let plan = { name: 'Starter', ram: '2 GB', eur: '2.90', cr: '290' };
    if (load > 26) {
      plan = { name: 'Network', ram: '16 GB', eur: '19.90', cr: '1990' };
    } else if (load > 12) {
      plan = { name: 'Modded', ram: '8 GB', eur: '11.90', cr: '1190' };
    } else if (load > 5) {
      plan = { name: 'Squad SMP', ram: '4 GB', eur: '5.90', cr: '590' };
    }

    recommendedPlanValue = `${plan.name}|${plan.eur}|${plan.cr}`;
    estPlanName.textContent = `${plan.name} · ${plan.ram} RAM`;
    estPriceLabel.innerHTML = currentBilling === 'monthly'
      ? `€${plan.eur}<small>${i18n[currentLang]['pricing.perMo']}</small>`
      : `${Number(plan.cr).toLocaleString()} CR<small>${i18n[currentLang]['pricing.perMo']}</small>`;
  }

  playerSlider.addEventListener('input', updateEstimator);
  document.querySelectorAll('.est-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      estMult = Number(pill.dataset.mult);
      document.querySelectorAll('.est-pill').forEach((p) => p.classList.toggle('active', p === pill));
      updateEstimator();
    });
  });

  // --- Testimonials Carousel ---
  const activeQuote = document.getElementById('activeReviewQuote');
  const activeAuthor = document.getElementById('activeReviewAuthor');
  const ghostPrev = document.getElementById('ghostPrev');
  const ghostNext = document.getElementById('ghostNext');
  const dotsWrap = document.getElementById('reviewDots');

  function renderReviews() {
    const list = reviews[currentLang];
    const prevIdx = (currentReview - 1 + list.length) % list.length;
    const nextIdx = (currentReview + 1) % list.length;

    activeQuote.textContent = list[currentReview].quote;
    activeAuthor.textContent = list[currentReview].author;
    ghostPrev.querySelector('.review-quote').textContent = list[prevIdx].quote;
    ghostPrev.querySelector('.review-author').textContent = list[prevIdx].author;
    ghostNext.querySelector('.review-quote').textContent = list[nextIdx].quote;
    ghostNext.querySelector('.review-author').textContent = list[nextIdx].author;

    dotsWrap.innerHTML = '';
    list.forEach((_, idx) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = `c-dot${idx === currentReview ? ' active' : ''}`;
      dot.setAttribute('aria-label', `Review ${idx + 1}`);
      dot.addEventListener('click', () => {
        currentReview = idx;
        renderReviews();
      });
      dotsWrap.appendChild(dot);
    });
  }

  document.getElementById('prevReviewBtn').addEventListener('click', () => {
    currentReview = (currentReview - 1 + reviews[currentLang].length) % reviews[currentLang].length;
    renderReviews();
  });

  document.getElementById('nextReviewBtn').addEventListener('click', () => {
    currentReview = (currentReview + 1) % reviews[currentLang].length;
    renderReviews();
  });

  // --- FAQ Accordion ---
  document.querySelectorAll('.acc-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.acc-item');
      const isOpen = item.classList.contains('is-open');

      document.querySelectorAll('.acc-item').forEach((el) => {
        el.classList.remove('is-open');
        el.querySelector('.acc-trigger').setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // --- Modals ---
  const launchModal = document.getElementById('launchModal');
  const versionsModal = document.getElementById('versionsModal');
  const withdrawModal = document.getElementById('withdrawModal');
  const serverPlanSelect = document.getElementById('serverPlan');
  const modalTotalText = document.getElementById('modalTotalText');
  const modalCreditNote = document.getElementById('modalCreditNote');

  function openModal(modal) {
    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeAllModals() {
    [launchModal, versionsModal, withdrawModal].forEach((m) => {
      m.hidden = true;
      m.setAttribute('aria-hidden', 'true');
    });
    document.body.style.overflow = '';
  }

  function syncModalTotal() {
    const [, eur, cr] = serverPlanSelect.value.split('|');
    modalTotalText.textContent = currentLang === 'sk' ? `€${eur} / mesiac` : `€${eur} / month`;
    modalCreditNote.textContent = `${Number(cr).toLocaleString()} credits`;
  }

  serverPlanSelect.addEventListener('change', syncModalTotal);

  document.querySelectorAll('[data-open-launch]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      closeMobileDrawer();
      closeAllModals();
      syncModalTotal();
      openModal(launchModal);
    });
  });

  document.querySelectorAll('[data-select-plan]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.selectPlan;
      for (const opt of serverPlanSelect.options) {
        if (opt.value.startsWith(target + '|')) {
          serverPlanSelect.value = opt.value;
          break;
        }
      }
      syncModalTotal();
      openModal(launchModal);
    });
  });

  estDeployBtn.addEventListener('click', () => {
    serverPlanSelect.value = recommendedPlanValue;
    syncModalTotal();
    openModal(launchModal);
  });

  document.getElementById('versionsModalBtn').addEventListener('click', () => openModal(versionsModal));
  document.getElementById('withdrawBtn').addEventListener('click', () => openModal(withdrawModal));

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', closeAllModals);
  });

  [launchModal, versionsModal, withdrawModal].forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeAllModals();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllModals();
  });

  // Launch form -> redirect notice
  document.getElementById('launchForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const [planName] = serverPlanSelect.value.split('|');
    const game = document.getElementById('serverGame').value;
    const sub = document.getElementById('serverName').value.trim();
    const targetUrl = `https://panel.zuvacka.eu/?plan=${encodeURIComponent(planName)}&game=${encodeURIComponent(game)}&subdomain=${encodeURIComponent(sub)}`;
    window.open(targetUrl, '_blank', 'noopener,noreferrer');
    closeAllModals();
  });

  // § 20a withdrawal form
  document.getElementById('withdrawForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const res = document.getElementById('wdResult');
    res.hidden = false;
    res.style.color = 'var(--pastel-mint)';
    res.textContent = i18n[currentLang]['wd.done'];
  });

  // Newsletter form
  document.getElementById('newsletterForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const msg = document.getElementById('newsletterMsg');
    msg.style.color = 'var(--pastel-mint)';
    msg.textContent = i18n[currentLang]['news.success'];
    e.target.reset();
  });

  // Mobile menu drawer
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');

  function closeMobileDrawer() {
    mobileDrawer.hidden = true;
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  }

  mobileMenuBtn.addEventListener('click', () => {
    const open = mobileDrawer.hidden;
    mobileDrawer.hidden = !open;
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
  });

  mobileDrawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMobileDrawer);
  });

  // Scroll rainbow progress bar
  const navProgress = document.getElementById('navProgress');
  window.addEventListener('scroll', () => {
    const doc = document.documentElement;
    const scrollable = doc.scrollHeight - doc.clientHeight;
    const pct = scrollable > 0 ? (doc.scrollTop / scrollable) * 100 : 0;
    navProgress.style.width = `${Math.min(100, Math.max(0, pct))}%`;
  }, { passive: true });

  // IntersectionObserver reveals
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('in-view'));
  }

  // Initial render
  applyLanguage('en');
})();
