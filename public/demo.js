// Language and theme buttons for the demo pages; choices are shared with the main site
(function () {
  var root = document.documentElement;
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  var moon = '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>';
  var sun = '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
  function build() {
    var bar = document.querySelector('.dt');
    if (!bar || bar.querySelector('.dt-ctl')) return;
    var ctl = document.createElement('div');
    ctl.className = 'dt-ctl';
    ctl.innerHTML = '<div class="dt-seg" role="group" aria-label="Language"><button type="button" data-l="zh">中</button><button type="button" data-l="en">EN</button></div><button type="button" class="dt-theme" aria-label="Theme"></button>';
    var last = bar.lastElementChild, right = document.createElement('div');
    right.className = 'dt-right';
    bar.appendChild(right);
    right.appendChild(ctl);
    if (last && last !== right) right.appendChild(last);
    var theme = ctl.querySelector('.dt-theme');
    function paint() {
      ctl.querySelectorAll('[data-l]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.l === root.dataset.lang); });
      theme.innerHTML = root.dataset.theme === 'dark' ? sun : moon;
      root.lang = root.dataset.lang === 'en' ? 'en' : 'zh-Hant';
    }
    ctl.querySelectorAll('[data-l]').forEach(function (b) {
      b.onclick = function () { root.dataset.lang = b.dataset.l; save('mh.lang', b.dataset.l); paint(); };
    });
    theme.onclick = function () {
      var t = root.dataset.theme === 'dark' ? 'light' : 'dark';
      root.dataset.theme = t; save('mh.theme', t); paint();
      document.dispatchEvent(new CustomEvent('mh:theme', {detail: t}));
    };
    paint();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
