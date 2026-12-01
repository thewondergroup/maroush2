/* Cookie consent for maroush.com. Loaded in <head> on every page.
   Google Tag Manager is not loaded at all until the visitor allows analytics or marketing.
   The choice is also passed to Google Consent Mode, and Tag Manager tags check it. */
(function () {
  var GTM = 'GTM-MHZR55W8', KEY = 'maroushConsent', VERSION = 1, MAX_AGE = 182 * 864e5;
  var root = new URL('../', document.currentScript.src).href;
  var loaded = false, box = null, opener = null;

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }

  function read() {
    try {
      var c = JSON.parse(localStorage.getItem(KEY));
      if (c && c.v === VERSION && Date.now() - c.t < MAX_AGE) return c;
    } catch (e) {}
    return null;
  }
  var choice = read();

  function state(c) {
    var a = c && c.analytics ? 'granted' : 'denied', m = c && c.marketing ? 'granted' : 'denied';
    return { analytics_storage: a, ad_storage: m, ad_user_data: m, ad_personalization: m };
  }

  /* Microsoft Clarity needs to be told about consent before it can link one page view to the next.
     The call is queued here and read by Clarity when Tag Manager loads it. */
  function tellClarity(c) {
    window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); };
    window.clarity('consentv2', { ad_Storage: c.marketing ? 'granted' : 'denied', analytics_Storage: 'granted' });
  }

  function loadTags() {
    if (loaded || !choice || !(choice.analytics || choice.marketing)) return;
    loaded = true;
    if (choice.analytics) tellClarity(choice);
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM;
    document.head.appendChild(s);
  }

  /* Remove the analytics and advertising cookies for whatever has been refused */
  function clearCookies(c) {
    var drop = [];
    if (!c.analytics) drop.push(/^_ga/, /^_gid$/, /^_gat/, /^_cl(ck|sk)$/);
    if (!c.marketing) drop.push(/^_fb[pc]$/, /^_gcl/);
    var host = location.hostname, domains = ['', host, '.' + host.replace(/^www\./, '')];
    document.cookie.split(';').forEach(function (pair) {
      var name = pair.split('=')[0].trim();
      if (!drop.some(function (r) { return r.test(name); })) return;
      domains.forEach(function (d) {
        document.cookie = name + '=; Max-Age=0; path=/' + (d ? '; domain=' + d : '');
      });
    });
  }

  gtag('consent', 'default', state(null));
  if (choice) { gtag('consent', 'update', state(choice)); loadTags(); }

  function save(analytics, marketing) {
    var before = choice;
    choice = { v: VERSION, t: Date.now(), analytics: !!analytics, marketing: !!marketing };
    try { localStorage.setItem(KEY, JSON.stringify(choice)); } catch (e) {}
    gtag('consent', 'update', state(choice));
    clearCookies(choice);
    hide();
    /* Tags already running can only be stopped, or newly allowed ones started cleanly, by reloading */
    if (loaded && before && (before.analytics !== choice.analytics || before.marketing !== choice.marketing)) {
      location.reload();
      return;
    }
    loadTags();
    document.dispatchEvent(new CustomEvent('maroush:consent', { detail: choice }));
  }

  function hide() {
    if (!box) return;
    box.parentNode.removeChild(box);
    box = null;
    document.documentElement.classList.remove('mc-open');
    if (opener) { opener.focus(); opener = null; }
  }

  function row(id, title, text, checked, locked) {
    return '<label class="mc-row"><span><b>' + title + '</b><small>' + text + '</small></span>' +
      '<input type="checkbox" id="' + id + '"' + (checked ? ' checked' : '') + (locked ? ' disabled' : '') + '>' +
      '<i aria-hidden="true"></i></label>';
  }

  function show(settings) {
    hide();
    box = document.createElement('section');
    box.id = 'mc';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-labelledby', 'mc-title');
    box.innerHTML =
      '<div class="mc-in">' +
        '<div class="mc-copy"><p class="mc-label">Cookies</p><h2 id="mc-title" tabindex="-1">Your privacy</h2>' +
        '<p>We would like to use cookies to understand how our website is used and to measure our advertising. ' +
        'They are only set if you allow them. <a href="' + root + 'privacy-policy/">Privacy policy</a></p></div>' +
        '<div class="mc-prefs" hidden>' +
          row('mc-essential', 'Essential', 'Needed for the website to work and to remember your choice.', true, true) +
          row('mc-analytics', 'Analytics', 'Google Analytics and Microsoft Clarity show us how the site is used.', choice && choice.analytics) +
          row('mc-marketing', 'Marketing', 'The Meta Pixel measures our Facebook and Instagram advertising.', choice && choice.marketing) +
        '</div>' +
        '<div class="mc-actions">' +
          '<button type="button" class="mc-btn mc-accept">Accept all</button>' +
          '<button type="button" class="mc-btn mc-reject">Reject all</button>' +
          '<button type="button" class="mc-btn mc-save" hidden>Save my choices</button>' +
          '<button type="button" class="mc-link mc-choose" aria-expanded="false">Choose cookies</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(box);
    document.documentElement.classList.add('mc-open');

    function q(s) { return box.querySelector(s); }
    function openPrefs() {
      q('.mc-prefs').hidden = false;
      q('.mc-save').hidden = false;
      q('.mc-choose').hidden = true;
      q('.mc-choose').setAttribute('aria-expanded', 'true');
    }
    q('.mc-accept').addEventListener('click', function () { save(true, true); });
    q('.mc-reject').addEventListener('click', function () { save(false, false); });
    q('.mc-save').addEventListener('click', function () { save(q('#mc-analytics').checked, q('#mc-marketing').checked); });
    q('.mc-choose').addEventListener('click', function () { openPrefs(); q('#mc-analytics').focus(); });
    if (settings) { openPrefs(); q('#mc-title').focus(); }
  }

  window.maroushConsent = {
    decided: function () { return !!choice; },
    open: function () { show(true); }
  };

  function ready() {
    var foot = document.querySelector('.rfoot-b small');
    if (foot) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'mc-foot';
      b.textContent = 'Cookie settings';
      b.addEventListener('click', function () { show(true); opener = b; });
      foot.appendChild(document.createTextNode(' · '));
      foot.appendChild(b);
    }
    if (!choice) show(false);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready);
  else ready();
})();
