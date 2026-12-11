/* Robot gate: a live Turnstile proof is attached to login and to link minting. */
(function () {
  var SITEKEY = '0x4AAAAAAGbp3JNTb9KFdv8V';
  var box = document.getElementById('turnstileBox');
  var widgetId = null;
  var token = '';
  var waiters = [];
  var veil = null;

  function settle() {
    var list = waiters;
    waiters = [];
    for (var i = 0; i < list.length; i++) list[i](token);
  }

  function setToken(next) {
    token = next || '';
    if (token) settle();
  }

  function render() {
    if (widgetId !== null || !box || !window.turnstile) return widgetId !== null;
    try {
      widgetId = window.turnstile.render(box, {
        sitekey: SITEKEY,
        theme: 'dark',
        language: (document.documentElement.lang || 'ar').slice(0, 2) === 'en' ? 'en' : 'ar',
        callback: setToken,
        'expired-callback': function () {
          token = '';
        },
        'error-callback': function () {
          token = '';
          widgetId = null;
        },
      });
    } catch (e) {
      widgetId = null;
    }
    return widgetId !== null;
  }

  /* The widget lives in the login card, which stays hidden on the dashboard.
     A hidden widget never finishes a challenge, so minting the subscription
     link must bring the gate on screen before waiting for a fresh token. */
  function openGate() {
    if (veil || !box || box.getClientRects().length) return;
    veil = document.createElement('div');
    veil.className = 'ts-veil';
    veil.setAttribute('role', 'dialog');
    if (box.parentNode) box.parentNode.removeChild(box);
    veil.appendChild(box);
    document.body.appendChild(veil);
    token = '';
    if (window.turnstile && widgetId !== null) {
      try {
        window.turnstile.reset(widgetId);
        return;
      } catch (e) {
        widgetId = null;
      }
    }
    render();
  }

  function closeGate() {
    if (!veil) return;
    var form = document.querySelector('#authView .login-form');
    var err = document.getElementById('loginErr');
    if (form) form.insertBefore(box, err || null);
    if (veil.parentNode) veil.parentNode.removeChild(veil);
    veil = null;
  }

  function tokenFor(timeout) {
    if (token) return Promise.resolve(token);
    openGate();
    return new Promise(function (resolve) {
      var done = false;
      var timer = setTimeout(function () {
        if (done) return;
        done = true;
        resolve('');
      }, timeout || 60000);
      waiters.push(function (t) {
        if (done) return;
        done = true;
        clearTimeout(timer);
        resolve(t);
      });
    }).then(function (t) {
      closeGate();
      return t;
    });
  }

  function reset() {
    token = '';
    if (window.turnstile && widgetId !== null) {
      try {
        window.turnstile.reset(widgetId);
        return;
      } catch (e) {
        widgetId = null;
      }
    }
    render();
  }

  var tries = 0;
  (function boot() {
    if (render()) return;
    if (tries++ < 75) setTimeout(boot, 200);
  })();

  window.__zxTurnstile = { token: tokenFor, reset: reset };

  var nativeFetch = window.fetch;
  if (typeof nativeFetch === 'function') {
    window.fetch = function (input, init) {
      var url = typeof input === 'string' ? input : (input && input.url) || '';
      var isLogin = url.indexOf('action=verify_key') !== -1;
      var isSub = url.indexOf('action=get_sub') !== -1;
      var isReset = url.indexOf('action=reset_my_device') !== -1;
      if (!isLogin && !isSub && !isReset) return nativeFetch.apply(this, arguments);
      var self = this;
      return tokenFor(isLogin ? 30000 : 60000)
        .then(function (t) {
          var opts = init || {};
          var copy = {};
          for (var k in opts) copy[k] = opts[k];
          if (isLogin && t && typeof opts.body === 'string') {
            try {
              var parsed = JSON.parse(opts.body);
              parsed.turnstile = t;
              copy.body = JSON.stringify(parsed);
            } catch (e) {
              /* body already sent unchanged */
            }
          }
          if ((isSub || isReset) && t) {
            var headers = new Headers(opts.headers || undefined);
            headers.set('X-Turnstile-Token', t);
            copy.headers = headers;
          }
          return nativeFetch.call(self, input, copy);
        })
        .then(function (res) {
          reset(); /* tokens are single-use */
          return res;
        });
    };
  }
})();
