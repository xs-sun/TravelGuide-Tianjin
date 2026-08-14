/* 津滨亲子自驾指南 — 轻交互，无第三方依赖 */
(function () {
  'use strict';

  /* 移动端菜单 */
  var toggle = document.getElementById('navtoggle');
  var nav = document.getElementById('nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    Array.prototype.forEach.call(nav.querySelectorAll('a'), function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('click', function (e) {
      if (!nav.classList.contains('is-open')) return;
      if (toggle.contains(e.target) || nav.contains(e.target)) return;
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  }

  /* 导航高亮（滚动监听） */
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav__link'));
  var sections = links
    .map(function (l) { return document.querySelector(l.getAttribute('href')); })
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          var id = e.target.id;
          links.forEach(function (l) {
            l.classList.toggle('is-active', l.getAttribute('href') === '#' + id);
          });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* 两套行程方案切换 */
  var tabs = document.querySelectorAll('.plantab');
  var boards = { planA: document.getElementById('planA'), planB: document.getElementById('planB') };
  Array.prototype.forEach.call(tabs, function (tab) {
    tab.addEventListener('click', function () {
      var plan = tab.getAttribute('data-plan');
      Array.prototype.forEach.call(tabs, function (t) {
        var on = t === tab;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      Object.keys(boards).forEach(function (k) {
        if (boards[k]) boards[k].classList.toggle('is-hidden', k !== plan);
      });
    });
  });

  /* 回到顶部 */
  var totop = document.getElementById('totop');
  if (totop) {
    var onScroll = function () {
      totop.classList.toggle('is-show', window.scrollY > 600);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
})();
