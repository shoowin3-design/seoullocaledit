/* Seoul & Beyond — site behaviour
   Vanilla JS, no dependencies. */

(function () {
  'use strict';

  var root = document.body.getAttribute('data-root') || '';

  /* ---------- Seoul clock ---------- */
  var clocks = document.querySelectorAll('[data-clock]');
  function tickClock() {
    if (!clocks.length) return;
    var now = new Date();
    var time;
    try {
      time = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Seoul',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }).format(now);
    } catch (e) {
      time = now.toTimeString().slice(0, 5);
    }
    clocks.forEach(function (el) {
      var isFooter = el.classList.contains('foot__clock');
      el.textContent = (isFooter ? 'Seoul ' : '') + time + ' KST';
    });
  }
  tickClock();
  setInterval(tickClock, 30000);

  /* ---------- Sticky header ---------- */
  var head = document.getElementById('siteHead');
  if (head) {
    var onScroll = function () {
      head.classList.toggle('is-stuck', window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealItems.length) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    revealItems.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealItems.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Overlay, search and menu ---------- */
  var overlay = document.querySelector('[data-overlay]');
  var searchPanel = document.getElementById('searchPanel');
  var menuPanel = document.getElementById('menuPanel');
  var searchInput = document.getElementById('searchInput');
  var searchResults = document.getElementById('searchResults');

  var searchIndex = [
    {
      title: 'A 3-day Seoul itinerary for K-pop and K-drama fans',
      category: 'K-Pop & K-Drama',
      url: 'articles/first-time-seoul-kpop-kdrama-itinerary.html',
      excerpt: 'Han River ramyeon, the Bukchon lanes, Seongsu and Hongdae — a realistic 72-hour route.'
    },
    {
      title: 'Seoul’s K-drama filming locations, scene by scene',
      category: 'K-Pop & K-Drama',
      url: 'articles/seoul-kdrama-filming-locations-guide.html',
      excerpt: 'Gyeongbokgung, Bukchon, the Deoksugung stone wall, Namsan and Jamsu Bridge — exits, hours and 2026 visitor rules.'
    },
    {
      title: 'How to get around Korea in 2026: T-money, Climate Card, KTX and the apps that matter',
      category: 'Travel Essentials',
      url: 'articles/korea-transport-tmoney-ktx-apps-2026.html',
      excerpt: 'Fares, airport trains, booking KTX, Naver Map, Kakao T, Papago and the 1330 hotline.'
    },
    {
      title: 'Beyond Myeongdong: the Seoul markets where locals actually eat',
      category: 'Local Eats',
      url: 'articles/seoul-street-food-local-markets-guide.html',
      excerpt: 'Gwangjang, Mangwon, Tongin and Namdaemun — what to order and what to pay.'
    },
    {
      title: 'Korean BBQ in Seoul: the cuts, the rules, the right order',
      category: 'Local Eats',
      url: 'articles/seoul-korean-bbq-guide-ordering-etiquette.html',
      excerpt: 'Samgyeopsal, moksal and galmaegisal explained, the two-serving rule, Mapo and Majang-dong, and what a table costs in 2026.'
    },
    {
      title: 'Incheon Airport to Seoul: the arrival-day guide',
      category: 'Travel Essentials',
      url: 'articles/incheon-airport-to-seoul-arrival-guide.html',
      excerpt: 'The e-Arrival Card, Terminal 1 vs 2, AREX fares, limousine and night buses, taxi prices and the last train.'
    },
    {
      title: 'Suwon Hwaseong: a day trip inside the walls',
      category: 'Neighborhoods',
      url: 'articles/suwon-hwaseong-day-trip-from-seoul.html',
      excerpt: 'Subway, train and bus fares, the palace and its 11:00 performance, the 5.74km wall loop, archery, the fortress trolley, wang-galbi and the last train home.'
    },
    {
      title: 'Seoul in winter: how the cold rewrites the day',
      category: 'Seasons & Winter',
      url: 'articles/seoul-winter-guide-december-february.html',
      excerpt: 'December to February temperatures and sunset times, the 1,000-won Seoul Plaza rink, the lantern festival and Christmas markets, palace winter hours, jjimjilbangs and street-food prices.'
    },
    {
      title: 'Olive Young must-buys, pharmacy staples and the instant tax refund',
      category: 'Beauty & Shopping',
      url: 'articles/olive-young-must-buys-and-tax-refund.html',
      excerpt: 'A realistic shopping list, Korean pharmacy phrases and the VAT refund rules.'
    },
    {
      title: 'Where to stay in Seoul: five neighborhoods, honestly compared',
      category: 'Neighborhoods',
      url: 'articles/seoul-neighborhoods-where-to-stay.html',
      excerpt: 'Bukchon, Seochon, Ikseon-dong, Seongsu and Hongdae, by the evening you want.'
    },
    {
      title: 'About Seoul & Beyond and our editorial policy',
      category: 'About',
      url: 'about.html',
      excerpt: 'Who writes this, how we pay for it and what we will not do.'
    },
    {
      title: 'Contact the editors',
      category: 'Contact',
      url: 'contact.html',
      excerpt: 'Questions, corrections, press and partnerships.'
    },
    {
      title: 'Privacy policy, cookies and advertising',
      category: 'Legal',
      url: 'privacy-policy.html',
      excerpt: 'How we handle data, Google AdSense cookies and your choices.'
    }
  ];

  function lockBody(locked) {
    document.body.classList.toggle('is-locked', locked);
  }

  function closeAll() {
    if (searchPanel) {
      searchPanel.classList.remove('is-open');
      searchPanel.setAttribute('aria-hidden', 'true');
    }
    if (menuPanel) {
      menuPanel.classList.remove('is-open');
      menuPanel.setAttribute('aria-hidden', 'true');
    }
    if (overlay) overlay.classList.remove('is-open');
    var menuBtn = document.querySelector('[data-menu-open]');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
    lockBody(false);
  }

  function openSearch() {
    if (!searchPanel) return;
    closeAll();
    searchPanel.classList.add('is-open');
    searchPanel.setAttribute('aria-hidden', 'false');
    if (overlay) overlay.classList.add('is-open');
    lockBody(true);
    renderResults('');
    window.setTimeout(function () { if (searchInput) searchInput.focus(); }, 260);
  }

  function openMenu() {
    if (!menuPanel) return;
    closeAll();
    menuPanel.classList.add('is-open');
    menuPanel.setAttribute('aria-hidden', 'false');
    if (overlay) overlay.classList.add('is-open');
    lockBody(true);
    var menuBtn = document.querySelector('[data-menu-open]');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'true');
  }

  function renderResults(query) {
    if (!searchResults) return;
    var q = (query || '').trim().toLowerCase();
    var matches = searchIndex.filter(function (item) {
      if (!q) return true;
      return (item.title + ' ' + item.category + ' ' + item.excerpt).toLowerCase().indexOf(q) !== -1;
    });
    if (!matches.length) {
      searchResults.innerHTML = '<p class="search-empty">Nothing for “' + escapeHtml(query) + '” yet. Try “market”, “train”, “beauty” or “stay”.</p>';
      return;
    }
    searchResults.innerHTML = matches.map(function (item) {
      return '<div class="search-result"><a href="' + root + item.url + '">' +
        '<h4>' + escapeHtml(item.title) + '</h4>' +
        '<p>' + escapeHtml(item.excerpt) + '</p>' +
        '<span>' + escapeHtml(item.category) + '</span>' +
        '</a></div>';
    }).join('');
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  document.querySelectorAll('[data-search-open]').forEach(function (btn) {
    btn.addEventListener('click', openSearch);
  });
  document.querySelectorAll('[data-search-close]').forEach(function (btn) {
    btn.addEventListener('click', closeAll);
  });
  document.querySelectorAll('[data-menu-open]').forEach(function (btn) {
    btn.addEventListener('click', openMenu);
  });
  document.querySelectorAll('[data-menu-close]').forEach(function (btn) {
    btn.addEventListener('click', closeAll);
  });
  if (overlay) overlay.addEventListener('click', closeAll);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeAll();
    if (e.key === '/' && !/input|textarea/i.test(document.activeElement.tagName)) {
      e.preventDefault();
      openSearch();
    }
  });

  if (searchInput) {
    searchInput.addEventListener('input', function () { renderResults(this.value); });
    searchInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        var first = searchResults && searchResults.querySelector('a');
        if (first) window.location.href = first.getAttribute('href');
      }
    });
    renderResults('');
  }

  /* ---------- Homepage category filter ---------- */
  var tabs = document.querySelectorAll('.tab[data-filter]');
  var noteCards = Array.prototype.slice.call(document.querySelectorAll('#notesGrid [data-category]'));
  if (tabs.length) {
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var filter = tab.getAttribute('data-filter');
        tabs.forEach(function (t) {
          t.classList.toggle('is-active', t === tab);
          t.setAttribute('aria-selected', t === tab ? 'true' : 'false');
        });
        var shown = 0;
        noteCards.forEach(function (card) {
          var match = filter === 'all' || card.getAttribute('data-category') === filter;
          card.hidden = !match;
          if (match) shown++;
        });
        var grid = document.getElementById('notesGrid');
        var empty = grid && grid.querySelector('.empty-state');
        if (!shown && grid) {
          if (!empty) {
            empty = document.createElement('p');
            empty.className = 'empty-state';
            empty.textContent = 'No guides in this section yet — the next issue is in the works.';
            grid.appendChild(empty);
          }
        } else if (empty && empty.parentNode) {
          empty.parentNode.removeChild(empty);
        }
      });
    });
  }

  /* ---------- Newsletter (front-end demo) ---------- */
  document.querySelectorAll('[data-newsletter]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var input = form.querySelector('input[type="email"]');
      var status = form.querySelector('.form-status');
      if (!input || !status) return;
      var value = input.value.trim();
      var valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
      if (!valid) {
        status.textContent = 'That address looks incomplete — mind checking it?';
        status.classList.add('is-error');
        input.focus();
        return;
      }
      status.classList.remove('is-error');
      status.textContent = 'You’re on the list. The next letter lands on a Sunday.';
      form.reset();
    });
  });

  /* ---------- Reading progress ---------- */
  var progress = document.querySelector('.progress');
  if (progress) {
    var updateProgress = function () {
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      progress.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
  }

  /* ---------- Table of contents highlight ---------- */
  var tocLinks = Array.prototype.slice.call(document.querySelectorAll('.toc a[href^="#"]'));
  if (tocLinks.length) {
    var targets = tocLinks.map(function (link) {
      return document.getElementById(link.getAttribute('href').slice(1));
    }).filter(Boolean);

    if (targets.length && 'IntersectionObserver' in window) {
      var tocObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          tocLinks.forEach(function (link) {
            link.classList.toggle('is-active', link.getAttribute('href') === '#' + entry.target.id);
          });
        });
      }, { rootMargin: '-15% 0px -70% 0px', threshold: 0 });
      targets.forEach(function (t) { tocObserver.observe(t); });
    }
  }

  /* ---------- Share buttons ---------- */
  document.querySelectorAll('[data-share]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var type = btn.getAttribute('data-share');
      var url = window.location.href;
      var title = document.title;
      if (type === 'copy') {
        var done = function () {
          var original = btn.getAttribute('aria-label');
          btn.setAttribute('aria-label', 'Link copied');
          btn.classList.add('is-copied');
          window.setTimeout(function () {
            btn.setAttribute('aria-label', original);
            btn.classList.remove('is-copied');
          }, 1600);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(done, done);
        } else {
          var tmp = document.createElement('textarea');
          tmp.value = url;
          document.body.appendChild(tmp);
          tmp.select();
          try { document.execCommand('copy'); } catch (e) {}
          document.body.removeChild(tmp);
          done();
        }
      } else if (type === 'x') {
        window.open('https://twitter.com/intent/tweet?text=' + encodeURIComponent(title) + '&url=' + encodeURIComponent(url), '_blank', 'noopener');
      } else if (type === 'facebook') {
        window.open('https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url), '_blank', 'noopener');
      } else if (type === 'email') {
        window.location.href = 'mailto:?subject=' + encodeURIComponent(title) + '&body=' + encodeURIComponent(url);
      }
    });
  });

  /* ---------- Contact form (composes an email) ---------- */
  var contactForm = document.querySelector('[data-contact]');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var status = contactForm.querySelector('.form-status');
      var name = (contactForm.querySelector('[name="name"]') || {}).value || '';
      var email = (contactForm.querySelector('[name="email"]') || {}).value || '';
      var topic = (contactForm.querySelector('[name="topic"]') || {}).value || 'General';
      var message = (contactForm.querySelector('[name="message"]') || {}).value || '';
      if (!name.trim() || !message.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
        if (status) {
          status.textContent = 'Please add your name, a valid email and a message.';
          status.classList.add('is-error');
        }
        return;
      }
      var body = 'Name: ' + name + '\nEmail: ' + email + '\nTopic: ' + topic + '\n\n' + message;
      window.location.href = 'mailto:hello@seoullocaledit.com?subject=' +
        encodeURIComponent('[Seoul & Beyond] ' + topic) + '&body=' + encodeURIComponent(body);
      if (status) {
        status.classList.remove('is-error');
        status.textContent = 'Your email app should open with the message ready — press send and it reaches us.';
      }
    });
  }
})();
