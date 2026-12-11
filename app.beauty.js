const API = '/api.php';
const STORE = {
  key: 'sasukewire_access',
  csrf: 'sasukewire_csrf',
  device: 'sasukewire_device',
  lang: 'sasukewire_lang',
  expires: 'sasukewire_expires',
  created: 'sasukewire_created',
  note: 'sasukewire_note',
};

const $ = (id) => document.getElementById(id);

const I18N = {
  ar: {
    tagline: 'SASUKE WIRE',
    keyLbl: 'مفتاح الوصول',
    paste: 'لصق',
    loginBtn: 'تفعيل',
    loginHint: 'لا تملك مفتاحاً؟ تواصل مع البائع.',
    getKey: 'الحصول على مفتاح',
    loginHintDim: 'يبدأ وقتك عند الاتصال.',
    daysLeft: 'يوم متبقٍ',
    timeLeft: 'الوقت المتبقي',
    keyName: 'اسم المفتاح',
    device: 'الجهاز',
    expiresAt: 'ينتهي في',
    addSub: 'إضافة الاشتراك',
    addSubSmall: 'يفتح Happ ويضيف الاشتراك تلقائيًا',
    copyKey: 'نسخ المفتاح',
    copy: 'نسخ',
    logout: 'تسجيل الخروج',
    note: 'الاشتراك مرتبط بجهاز واحد فقط، ولا يعمل على جهاز آخر.',
    settingsTitle: 'الإعدادات',
    settingsDesc: 'إدارة جلستك وبيانات الاشتراك.',
    langLabel: 'اللغة',
    langValue: 'العربية',
    tabHome: 'الرئيسية',
    tabFeatures: 'الميزات',
    tabSettings: 'الإعدادات',
    featuresTitle: 'الميزات',
    featuresDesc: 'فعّل الميزة التي تريدها، ثم اضغط إضافة الاشتراك.',
    featureReady: 'اشتراك مستقل',
    featureActivate: 'تفعيل',
    featureActivated: 'مفعّل',
    featuresNote: 'كل ميزة تُضاف كاشتراك منفصل داخل Happ، وتعمل بنفس المفتاح والجهاز.',
    active: 'ACTIVE',
    expired: 'EXPIRED',
    live: 'LIVE',
    waiting: 'جارٍ التفعيل…',
    loading: 'جارٍ التوليد…',
    copied: 'تم النسخ',
    copyFail: 'تعذر النسخ، حاول مرة أخرى',
    pasteFail: 'تعذر القراءة من الحافظة — ألصق يدوياً',
    linkReady: 'تم توليد الرابط — سيُفتح Happ الآن',
    happFallback: 'إن لم يُفتح Happ، تأكد من تثبيته ثم أعد المحاولة',
    errInvalid: 'مفتاح غير صحيح',
    errDevice: 'هذا المفتاح مرتبط بجهاز آخر',
    errDisabled: 'المفتاح معطل',
    errExpired: 'انتهى الاشتراك',
    errSession: 'انتهت الجلسة، أعد إدخال المفتاح',
    errConfig: 'الاشتراك غير مهيأ على الخادم',
    errNetwork: 'تعذر الاتصال بالخادم',
    errGeneric: 'حدث خطأ، حاول مرة أخرى',
    resetDev: 'تغيير الجهاز',
    resetConfirm: 'سيتم فك ارتباط الاشتراك بالجهاز الحالي. هل تريد المتابعة؟',
    resetDone: 'تم فك الارتباط — أدخل المفتاح من جديد.',
    resetWait: 'لا يمكن تغيير الجهاز إلا مرة كل 24 ساعة.',
    resetNoKey: 'أدخل مفتاحك أولاً.',
  },
  en: {
    tagline: 'SASUKE WIRE',
    keyLbl: 'Access key',
    paste: 'Paste',
    loginBtn: 'Unlock',
    loginHint: 'No key? Contact your seller.',
    getKey: 'Get a key',
    loginHintDim: 'Your time starts when you connect.',
    daysLeft: 'days left',
    timeLeft: 'time left',
    keyName: 'Key name',
    device: 'Device',
    expiresAt: 'Expires',
    addSub: 'Add subscription',
    addSubSmall: 'Opens Happ and adds the subscription automatically',
    copyKey: 'Copy key',
    copy: 'Copy',
    logout: 'Sign out',
    note: 'This subscription is locked to a single device.',
    settingsTitle: 'Settings',
    settingsDesc: 'Manage your session and subscription data.',
    langLabel: 'Language',
    langValue: 'English',
    tabHome: 'Home',
    tabFeatures: 'Features',
    tabSettings: 'Settings',
    featuresTitle: 'Features',
    featuresDesc: 'Activate the feature you want, then tap Add subscription.',
    featureReady: 'Dedicated subscription',
    featureActivate: 'ACTIVATE',
    featureActivated: 'ACTIVATED',
    featuresNote: 'Each feature is added as a separate subscription in Happ and uses the same key and device.',
    active: 'ACTIVE',
    expired: 'EXPIRED',
    live: 'LIVE',
    waiting: 'Activating…',
    loading: 'Generating…',
    copied: 'Copied',
    copyFail: 'Copy failed, try again',
    pasteFail: 'Clipboard blocked — paste manually',
    linkReady: 'Link generated — opening Happ',
    happFallback: 'If Happ did not open, make sure it is installed and try again',
    errInvalid: 'Invalid access key',
    errDevice: 'This key is bound to another device',
    errDisabled: 'Key disabled',
    errExpired: 'Subscription expired',
    errSession: 'Session expired, enter your key again',
    errConfig: 'Subscription is not configured on the server',
    errNetwork: 'Could not reach the server',
    errGeneric: 'Something went wrong, try again',
    resetDev: 'Change device',
    resetConfirm: 'The subscription will be unlinked from this device. Continue?',
    resetDone: 'Unlinked — enter your key again.',
    resetWait: 'The device can be changed only once every 24 hours.',
    resetNoKey: 'Enter your key first.',
  },
};

let lang = localStorage.getItem(STORE.lang) || 'ar';
let ticker = null;

const FEATURE_NAMES = {
  aimbot: 'AIM BOT',
  aimneck: 'AIM NECK',
  espdrone: 'ESP DRONE'
};

const state = {
  key: '',
  csrf: '',
  expires: 0,
  created: 0,
  expired: false,
  note: '',
  device: '',
  deviceInfo: '',
  feature: ''
};

function t(key) {
  return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
}

function applyLang(next) {
  lang = next;
  localStorage.setItem(STORE.lang, lang);
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll('.lang-code').forEach((el) => {
    el.textContent = lang === 'ar' ? 'ع' : 'EN';
  });
  document.querySelectorAll('.lang-item').forEach((item) => {
    const on = item.dataset.lang === lang;
    item.classList.toggle('sel', on);
    item.setAttribute('aria-checked', on ? 'true' : 'false');
  });
  $('langVal').textContent = t('langValue');
  $('loginBtnText').textContent = t('loginBtn');
  $('statusText').textContent = state.expired ? t('expired') : t('active');
  renderInfo();
  renderFeatures();
}

const DEVICE_COOKIE = 'zx_dev';
let devicePromise = null;

function readCookie(name) {
  const match = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'));
  return match ? decodeURIComponent(match[1]) : '';
}

function writeCookie(name, value) {
  const secure = location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${name}=${encodeURIComponent(value)}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`;
}

function deviceTraits() {
  const ua = navigator.userAgent || '';
  const os = /Android/i.test(ua) ?
    'Android' :
    /iPhone|iPad|iPod/i.test(ua) ?
    'iOS' :
    /Windows/i.test(ua) ?
    'Windows' :
    /Macintosh|Mac OS X/i.test(ua) ?
    'macOS' :
    /CrOS/i.test(ua) ?
    'ChromeOS' :
    /Linux/i.test(ua) ?
    'Linux' :
    'Other';
  const browser = /Edg\//.test(ua) ?
    'Edge' :
    /OPR\//.test(ua) ?
    'Opera' :
    /Firefox\//.test(ua) ?
    'Firefox' :
    /Chrome\//.test(ua) ?
    'Chrome' :
    /Safari\//.test(ua) ?
    'Safari' :
    'Browser';
  return {
    os,
    browser,
    w: Math.min(screen.width, screen.height),
    h: Math.max(screen.width, screen.height)
  };
}

function deviceLabel() {
  const {
    os,
    browser,
    w,
    h
  } = deviceTraits();
  return `${os} · ${browser} · ${w}×${h}`;
}

/* iPadOS reports a Macintosh UA; touch points are what separate it from a Mac. */
function isIOS() {
  const ua = navigator.userAgent || '';
  if (/Android/i.test(ua)) return false;
  return /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && (navigator.maxTouchPoints || 0) > 1);
}

function randomDeviceId() {
  const raw = crypto.getRandomValues(new Uint8Array(16));
  return 'ZX_DEV_' + [...raw].map((b) => b.toString(16).padStart(2, '0')).join('').toUpperCase();
}

async function computeDeviceId() {
  return localStorage.getItem(STORE.device) || readCookie(DEVICE_COOKIE) || randomDeviceId();
}

function deviceId() {
  if (!devicePromise) {
    devicePromise = computeDeviceId()
      .then((id) => {
        try {
          localStorage.setItem(STORE.device, id);
        } catch {
          /* storage unavailable */
        }
        try {
          if (readCookie(DEVICE_COOKIE) !== id) writeCookie(DEVICE_COOKIE, id);
        } catch {
          /* cookies unavailable */
        }
        return id;
      })
      .catch(() => 'ZX_DEV_' + Date.now().toString(16).toUpperCase());
  }
  return devicePromise;
}

function toast(message) {
  const el = $('toast');
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => el.classList.remove('show'), 2800);
}

function errorText(code) {
  const map = {
    'Invalid access key': 'errInvalid',
    'Device limit reached': 'errDevice',
    'Key disabled': 'errDisabled',
    'Subscription expired': 'errExpired',
    'Session expired': 'errSession',
    'Subscription is not configured': 'errConfig',
  };
  for (const [needle, key] of Object.entries(map)) {
    if (String(code || '').includes(needle)) return t(key);
  }
  return t('errGeneric');
}

async function post(body) {
  const res = await fetch(`${API}?action=verify_key`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    credentials: 'same-origin',
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  return {
    res,
    data
  };
}

function setBusy(btn, busy, label) {
  if (!btn) return;
  btn.classList.toggle('loading', busy);
  btn.disabled = busy;
  const el = btn.querySelector('.btn-label');
  if (el && label) el.textContent = label;
}

function showAuth(message = '') {
  $('dashView').classList.add('hidden');
  $('authView').classList.remove('hidden');
  $('loginErr').textContent = message;
  setBusy($('loginBtn'), false, t('loginBtn'));
  if (message) {
    const field = $('keyField');
    field.classList.remove('shake');
    void field.offsetWidth;
    field.classList.add('shake');
    $('keyInput').focus();
  }
  if (ticker) clearInterval(ticker);
  ticker = null;
}

function showDash() {
  $('authView').classList.add('hidden');
  $('dashView').classList.remove('hidden');
  activateTab('home');
  requestAnimationFrame(() => moveTabBubble(document.querySelector('.tab.active')));
  renderFeatures();
  render();
  if (ticker) clearInterval(ticker);
  ticker = setInterval(render, 1000);
}

function renderInfo() {
  $('keyOut').textContent = state.key || '—';
  $('keyName').textContent = state.note || 'SASUKE WIRE';
  $('deviceOut').textContent = state.deviceInfo || deviceLabel();
  $('deviceOut').setAttribute('title', state.device || '');
  const expiry = state.expires ?
    new Date(state.expires * 1000).toLocaleDateString(lang === 'ar' ? 'ar-DZ' : 'en-GB', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }) :
    '—';
  $('expiresAt').textContent = expiry;
  $('expiresAtHome').textContent = expiry;
}

/* ── gauge ── */
const GAUGE = {
  cx: 150,
  cy: 142,
  r1: 114,
  r2: 128,
  start: 135,
  sweep: 270,
  count: 64
};
const ticks = [];

(function buildGauge() {
  const group = $('ticks');
  if (!group) return;
  const ns = 'http://www.w3.org/2000/svg';
  for (let i = 0; i < GAUGE.count; i++) {
    const rad = ((GAUGE.start + (GAUGE.sweep * i) / (GAUGE.count - 1)) * Math.PI) / 180;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);
    const line = document.createElementNS(ns, 'line');
    line.setAttribute('x1', (GAUGE.cx + cos * GAUGE.r1).toFixed(2));
    line.setAttribute('y1', (GAUGE.cy + sin * GAUGE.r1).toFixed(2));
    line.setAttribute('x2', (GAUGE.cx + cos * GAUGE.r2).toFixed(2));
    line.setAttribute('y2', (GAUGE.cy + sin * GAUGE.r2).toFixed(2));
    line.setAttribute('class', 'tick' + (i % 8 === 0 ? ' major' : ''));
    line.style.setProperty('--i', String(i));
    group.appendChild(line);
    ticks.push(line);
  }
})();

function renderGauge(pct) {
  const lit = Math.max(1, Math.round((pct / 100) * (GAUGE.count - 1)) + 1);
  for (let i = 0; i < ticks.length; i++) {
    const on = i < lit;
    if (ticks[i].classList.contains('lit') !== on) ticks[i].classList.toggle('lit', on);
  }
  const rad = ((GAUGE.start + (GAUGE.sweep * pct) / 100) * Math.PI) / 180;
  const mark = $('gaugeMark');
  mark.setAttribute('cx', (GAUGE.cx + Math.cos(rad) * (GAUGE.r2 + 7)).toFixed(2));
  mark.setAttribute('cy', (GAUGE.cy + Math.sin(rad) * (GAUGE.r2 + 7)).toFixed(2));
  mark.style.opacity = pct <= 0 ? '0' : '1';
}

function render() {
  const now = Math.floor(Date.now() / 1000);
  const left = Math.max(0, state.expires - now);
  const total = Math.max(1, state.expires - state.created);
  const pct = Math.min(100, Math.max(0, (left / total) * 100));

  state.expired = left <= 0;

  const days = Math.floor(left / 86400);
  const hh = String(Math.floor((left % 86400) / 3600)).padStart(2, '0');
  const mm = String(Math.floor((left % 3600) / 60)).padStart(2, '0');
  const ss = String(left % 60).padStart(2, '0');

  if (days >= 1) {
    $('daysLeft').textContent = String(days);
    $('timeLabel').textContent = t('daysLeft');
    $('timer').textContent = `${hh}:${mm}:${ss}`;
    $('timer').hidden = false;
  } else {
    $('daysLeft').textContent = `${hh}:${mm}:${ss}`;
    $('timeLabel').textContent = t('timeLeft');
    $('timer').hidden = true;
  }

  renderGauge(pct);

  const pill = $('statusPill');
  pill.classList.toggle('on', !state.expired);
  pill.classList.toggle('expired', state.expired);
  $('statusText').textContent = state.expired ? t('expired') : t('active');

  $('addSubBtn').disabled = state.expired;
  document.querySelectorAll('.feature-activate').forEach((btn) => {
    btn.disabled = state.expired || btn.getAttribute('aria-pressed') === 'true';
  });
  const gauge = $('gauge');
  gauge.classList.toggle('is-expired', state.expired);
}

function renderFeatures() {
  document.querySelectorAll('.feature').forEach((card) => {
    const btn = card.querySelector('.feature-activate');
    const on = !!state.feature && !!btn && btn.dataset.feature === state.feature;
    card.classList.toggle('sel', on);
    if (btn) {
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      btn.disabled = on || state.expired;
      const label = btn.querySelector('.btn-label');
      if (label) label.textContent = t(on ? 'featureActivated' : 'featureActivate');
    }
    const status = card.querySelector('.feature-state');
    if (status) status.textContent = t(on ? 'active' : 'featureReady');
  });
}

function persist(data) {
  state.key = data.access_key || state.key;
  state.created = Number(data.started_at) || Number(data.created_at) || state.created;
  state.expires = Number(data.expires_at) || state.expires;
  state.note = data.note || state.note;
  state.device = data.device_id || state.device;
  state.deviceInfo = data.device_info || state.deviceInfo || deviceLabel();
  localStorage.setItem(STORE.key, state.key);
  localStorage.setItem(STORE.expires, String(state.expires));
  localStorage.setItem(STORE.created, String(state.created));
  localStorage.setItem(STORE.note, state.note || '');
  renderInfo();
}

function moveTabBubble(btn) {
  const nav = document.querySelector('.tabbar');
  const bubble = nav && nav.querySelector('.tab-bubble');
  if (!nav || !bubble || !btn) return;
  const nr = nav.getBoundingClientRect();
  const tr = btn.getBoundingClientRect();
  if (!tr.width || !nr.width) return;
  const width = Math.min(tr.width - 16, 104);
  bubble.style.width = `${width}px`;
  bubble.style.transform = `translate3d(${tr.left - nr.left + (tr.width - width) / 2}px, 0, 0)`;
}

function activateTab(name) {
  let activeBtn = null;
  document.querySelectorAll('.tab').forEach((btn) => {
    const on = btn.dataset.tab === name;
    btn.classList.toggle('active', on);
    btn.setAttribute('aria-selected', on ? 'true' : 'false');
    if (on) activeBtn = btn;
  });
  moveTabBubble(activeBtn);
  ['home', 'features', 'settings'].forEach((tab) => {
    const page = $(`tab-${tab}`);
    if (!page) return;
    page.classList.toggle('hidden', tab !== name);
  });
  $('homeCta').classList.toggle('hidden', name !== 'home' && name !== 'features');
  $('pageMain').scrollTop = 0;
}

async function activate(key) {
  const {
    res,
    data
  } = await post({
    key,
    device_id: await deviceId(),
    device_label: deviceLabel()
  });
  if (!res.ok || !data.success) {
    showAuth(errorText(data.error));
    return false;
  }
  state.csrf = data.csrf;
  state.feature = data.feature || '';
  localStorage.setItem(STORE.csrf, state.csrf);
  persist(data.key_data);
  showDash();
  return true;
}

async function copyText(value) {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    try {
      const ta = document.createElement('textarea');
      ta.value = value;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  }
}

function launchHapp(link) {
  const click = (href) => {
    const a = document.createElement('a');
    a.href = href;
    a.rel = 'noopener';
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  if (!/Android/i.test(navigator.userAgent)) {
    click(link);
    setTimeout(() => {
      if (document.visibilityState === 'visible') toast(t('happFallback'));
    }, 3500);
    return;
  }

  const payload = link.replace(/^happ:\/\/crypt5\//, '');
  // Scheme-only intent first: Android hands off to whichever Happ build is
  // installed (official or forks). Then known packages, then the raw link.
  const targets = [
    `intent://crypt5/${payload}#Intent;scheme=happ;end`,
    `intent://crypt5/${payload}#Intent;scheme=happ;package=com.happproxy;end`,
    link,
  ];
  let index = 0;
  const attempt = () => {
    if (document.visibilityState === 'hidden' || index >= targets.length) return;
    click(targets[index++]);
    if (index < targets.length) setTimeout(attempt, 1200);
  };
  attempt();
  setTimeout(() => {
    if (document.visibilityState === 'visible') toast(t('happFallback'));
  }, 4200);
}

async function getSubscription() {
  const btn = $('addSubBtn');
  btn.disabled = true;
  setBusy(btn, true, t('loading'));
  try {
    // iOS Happ cannot decrypt the crypt5 payload, so ask for the base64 URI
    // list the same token serves at ?fmt=uri.
    const fmt = isIOS() ? '&fmt=uri' : '';
    const res = await fetch(`${API}?action=get_sub&_t=${Date.now()}${fmt}`, {
      credentials: 'same-origin',
      headers: {
        'X-CSRF-Token': state.csrf
      },
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.success) {
      toast(errorText(data.error));
      if (String(data.error || '').includes('Session')) {
        localStorage.removeItem(STORE.csrf);
        showAuth(t('errSession'));
      }
      return;
    }
    if (data.expires_at) {
      state.expires = Number(data.expires_at);
      localStorage.setItem(STORE.expires, String(state.expires));
    }

    if (data.feature) {
      state.feature = data.feature;
      renderFeatures();
    }

    // iOS Happ rejects the crypt5 format, so hand it the plain subscription
    // URL through the happ://add/ one-tap import instead.
    const link = isIOS() && data.direct_url ? 'happ://add/' + data.direct_url : data.subscription_url;
    if (!link) {
      toast(t('errGeneric'));
      return;
    }
    launchHapp(link);
    toast(data.feature ? (FEATURE_NAMES[data.feature] || t('tabFeatures')) + ' — ' + t('linkReady') : t('linkReady'));
  } catch {
    toast(t('errNetwork'));
  } finally {
    setBusy(btn, false, t('addSub'));
    render();
  }
}

async function activateFeature(feature) {
  // One-way: an active feature stays active; there is no DEACTIVATE action.
  if (!feature || state.expired || state.feature === feature) return;
  const btn = document.querySelector('.feature-activate[data-feature="' + feature + '"]');
  if (!btn) return;
  setBusy(btn, true, t('loading'));
  try {
    const res = await fetch(API + '?action=set_feature&_t=' + Date.now(), {
      method: 'POST',
      credentials: 'same-origin',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRF-Token': state.csrf
      },
      body: JSON.stringify({
        feature
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.success) {
      toast(errorText(data.error));
      if (String(data.error || '').includes('Session')) {
        localStorage.removeItem(STORE.csrf);
        showAuth(t('errSession'));
      }
      return;
    }
    state.feature = data.feature;
    toast((FEATURE_NAMES[data.feature] || t('tabFeatures')) + ' — ' + t('featureActivated'));
  } catch {
    toast(t('errNetwork'));
  } finally {
    setBusy(btn, false, t('featureActivate'));
    renderFeatures();
  }
}

async function copyKey() {
  toast((await copyText(state.key)) ? t('copied') : t('copyFail'));
}

async function pasteKey() {
  try {
    const text = await navigator.clipboard.readText();
    if (text) {
      $('keyInput').value = text.trim().toUpperCase();
      $('keyInput').focus();
    }
  } catch {
    toast(t('pasteFail'));
    $('keyInput').focus();
  }
}

async function resetDevice() {
  const key = state.key || ($('keyInput').value || '').trim().toUpperCase();
  if (!key) {
    toast(t('resetNoKey'));
    return;
  }
  if (!window.confirm(t('resetConfirm'))) return;
  try {
    const res = await fetch(`${API}?action=reset_my_device&_t=${Date.now()}`, {
      method: 'POST',
      credentials: 'same-origin',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        key
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.success) {
      localStorage.removeItem(STORE.key);
      localStorage.removeItem(STORE.csrf);
      localStorage.removeItem(STORE.expires);
      localStorage.removeItem(STORE.created);
      localStorage.removeItem(STORE.note);
      state.key = '';
      state.csrf = '';
      state.expires = 0;
      state.created = 0;
      state.note = '';
      state.feature = '';
      $('keyInput').value = '';
      showAuth(t('resetDone'));
      return;
    }
    if (res.status === 429) {
      toast(t('resetWait'));
      return;
    }
    toast(errorText(data.error));
  } catch {
    toast(t('errNetwork'));
  }
}

$('loginForm').addEventListener('submit', async (event) => {
  event.preventDefault();
  const key = $('keyInput').value.trim().toUpperCase();
  $('loginErr').textContent = '';
  $('keyField').classList.remove('invalid');
  if (!key) {
    $('loginErr').textContent = t('errInvalid');
    $('keyField').classList.add('shake');
    return;
  }
  setBusy($('loginBtn'), true, t('waiting'));
  try {
    const ok = await activate(key);
    if (!ok) {
      $('keyField').classList.add('invalid', 'shake');
      setBusy($('loginBtn'), false, t('loginBtn'));
    }
  } catch {
    showAuth(t('errNetwork'));
  }
});

$('pasteBtn').addEventListener('click', pasteKey);
$('addSubBtn').addEventListener('click', getSubscription);
document.querySelectorAll('.feature-activate').forEach((btn) => {
  btn.addEventListener('click', () => activateFeature(btn.dataset.feature));
});
$('copyKey').addEventListener('click', copyKey);
$('copyKey2').addEventListener('click', copyKey);
$('resetDevBtn').addEventListener('click', resetDevice);
$('resetDevBtnAuth').addEventListener('click', resetDevice);

$('logoutBtn').addEventListener('click', () => {
  localStorage.removeItem(STORE.key);
  localStorage.removeItem(STORE.csrf);
  localStorage.removeItem(STORE.expires);
  localStorage.removeItem(STORE.created);
  localStorage.removeItem(STORE.note);
  state.key = '';
  state.csrf = '';
  state.expires = 0;
  state.created = 0;
  state.note = '';
  state.device = '';
  state.deviceInfo = '';
  state.feature = '';
  $('keyInput').value = '';
  $('loginErr').textContent = '';
  showAuth('');
  renderFeatures();
});

function toggleLang(next) {
  applyLang(next || (lang === 'ar' ? 'en' : 'ar'));
  render();
}

document.querySelectorAll('.lang-btn').forEach((btn) => {
  btn.addEventListener('click', (event) => {
    event.stopPropagation();
    const wrap = btn.closest('.lang');
    document.querySelectorAll('.lang.open').forEach((other) => {
      if (other !== wrap) other.classList.remove('open');
    });
    wrap.classList.toggle('open');
  });
});
document.querySelectorAll('.lang-item').forEach((item) => {
  item.addEventListener('click', (event) => {
    event.stopPropagation();
    item.closest('.lang').classList.remove('open');
    toggleLang(item.dataset.lang);
  });
});
document.addEventListener('click', () => {
  document.querySelectorAll('.lang.open').forEach((l) => l.classList.remove('open'));
});

$('langRow').addEventListener('click', () => toggleLang());



document.querySelectorAll('.tab').forEach((btn) => {
  btn.addEventListener('click', () => activateTab(btn.dataset.tab));
});

window.addEventListener('resize', () => moveTabBubble(document.querySelector('.tab.active')));
window.addEventListener('orientationchange', () => setTimeout(() => moveTabBubble(document.querySelector('.tab.active')), 180));

(async function boot() {
  applyLang(lang);
  const savedKey = localStorage.getItem(STORE.key);
  const savedCsrf = localStorage.getItem(STORE.csrf);
  state.expires = Number(localStorage.getItem(STORE.expires)) || 0;
  state.created = Number(localStorage.getItem(STORE.created)) || 0;
  state.note = localStorage.getItem(STORE.note) || '';
  state.key = savedKey || '';

  if (!savedKey || !savedCsrf) {
    showAuth('');
    return;
  }

  state.csrf = savedCsrf;
  try {
    const ok = await activate(savedKey);
    if (!ok) localStorage.removeItem(STORE.csrf);
  } catch {
    showAuth(t('errNetwork'));
  }
})();