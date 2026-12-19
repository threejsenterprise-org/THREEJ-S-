(function () {
  'use strict';

  var WA = '254758288253';
  var FORMSPREE = 'https://formspree.io/f/mvzlezpg';

  // ---------- Icons (inline SVG paths, 24x24 stroke) ----------
  var ICONS = {
    id: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2"/><path d="M14 10h4M14 14h4M6 16c.6-1.4 1.7-2 3-2s2.4.6 3 2"/>',
    receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
    users: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M16 5.5a3 3 0 0 1 0 5.5M18 14.5c1.8.8 3 2.6 3 5.5"/>',
    building: '<path d="M4 21V5l8-3 8 3v16"/><path d="M9 21v-5h6v5M9 9h.01M15 9h.01M9 13h.01M15 13h.01"/>',
    handshake: '<path d="m11 17 2 2a2 2 0 0 0 3-3M14 14l2 2a2 2 0 0 0 3-3l-3.5-3.5a3 3 0 0 0-4.2 0l-.6.6"/><path d="M3 11l5-5 4 1 2 2M21 11l-3-3"/>',
    passport: '<rect x="5" y="2" width="14" height="20" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M9 17h6"/>',
    shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
    code: '<path d="m8 8-5 4 5 4M16 8l5 4-5 4M14 5l-4 14"/>'
  };
  function icon(name, size) {
    size = size || 24;
    return '<svg viewBox="0 0 24 24" width="' + size + '" height="' + size + '" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[name] + '</svg>';
  }

  // ---------- Service data ----------
  var CATS = ['All', 'Tax', 'Business', 'Government', 'Digital'];
  var SERVICES = [
    {
      id: 'kra-pin', name: 'KRA PIN Registration', cat: 'Tax', icon: 'id',
      brief: 'Get your KRA PIN for individuals, minors, foreign nationals and companies.',
      reqs: [
        'Registration certificate (business name / incorporation)',
        'CR12 and CR13 (for limited companies and partnerships)',
        "Directors' PIN and tax compliance certificate",
        'Request letter',
        'Sample of an invoice',
        'Directors ID copies',
        "Company's PIN and compliance certificate"
      ]
    },
    {
      id: 'vat', name: 'VAT Obligation', cat: 'Tax', icon: 'receipt',
      brief: 'Register for Value Added Tax and stay compliant with KRA.',
      reqs: [
        'Registration certificate (business name / incorporation)',
        'CR12 and CR13 (for limited companies and partnerships)',
        "Directors' PIN and tax compliance certificate",
        'Request letter',
        'Sample of an invoice',
        'Directors ID copies',
        "Company's PIN and compliance certificate"
      ]
    },
    {
      id: 'paye', name: 'PAYE Obligation', cat: 'Tax', icon: 'users',
      brief: 'Register for Pay As You Earn to handle employee tax deductions properly.',
      reqs: [
        'Registration certificate (business name / incorporation)',
        'CR12 and CR13 (for limited companies and partnerships)',
        "Directors' PIN and compliance certificate (limited / partnership)",
        'Request letter',
        'Directors ID copies',
        "Company's PIN and compliance certificate (limited)"
      ]
    },
    {
      id: 'brs', name: 'Business Name / Company Registration', cat: 'Business', icon: 'building',
      brief: 'Register a business name or incorporate a company through BRS.',
      reqs: [
        'Active eCitizen account',
        'Three proposed names in order of priority',
        'Passport photo',
        'Directors / proprietors ID copies',
        'Office phone number and email'
      ]
    },
    {
      id: 'agpo', name: 'AGPO Application', cat: 'Business', icon: 'handshake',
      brief: 'Apply for the Access to Government Procurement Opportunities programme.',
      reqs: [
        'Registration certificate (business name / incorporation)',
        'PIN and tax compliance certificate',
        'Active email address',
        'Directors / proprietors ID copies'
      ]
    },
    {
      id: 'passport', name: 'Passport Application', cat: 'Government', icon: 'passport',
      brief: 'Help with Kenyan passport applications, fast and hassle-free.',
      reqs: [
        'Active eCitizen account',
        "Applicant's original ID / birth certificate",
        "Applicant's 3 passport photos",
        'Parents ID copies / death certificates',
        'Referee / next of kin ID copy',
        'Contact details (phone and email)'
      ]
    },
    {
      id: 'nssf', name: 'NSSF & eCitizen', cat: 'Government', icon: 'shield',
      brief: 'NSSF registration, employer contributions and eCitizen account setup.',
      reqs: [
        'Registration certificate (business name / incorporation)',
        'PIN and tax compliance certificate',
        'Directors / proprietors ID copies',
        'Active eCitizen account (for eCitizen services)',
        'Contact details (phone and email)'
      ]
    },
    {
      id: 'web', name: 'Web Development', cat: 'Digital', icon: 'code', web: true,
      brief: 'Mobile-friendly websites, landing pages and online stores.',
      reqs: []
    }
  ];
  var POPULAR = ['kra-pin', 'brs', 'passport', 'agpo'];

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function byId(id) { return SERVICES.filter(function (s) { return s.id === id; })[0]; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function waLink(text) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(text); }

  // ---------- Theme ----------
  var root = document.documentElement;
  var themeMeta = $('#theme-color-meta');
  function setTheme(t) {
    root.dataset.theme = t;
    if (themeMeta) themeMeta.content = t === 'dark' ? '#0a0a12' : '#e60000';
    try { localStorage.setItem('theme', t); } catch (e) {}
  }
  setTheme(root.dataset.theme || 'light');
  $('#themeToggle').addEventListener('click', function () {
    setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
  });

  // ---------- Nav ----------
  var nav = $('#nav'), burger = $('#burger'), links = $('#navLinks');
  burger.addEventListener('click', function () {
    var open = links.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(open));
  });
  $$('a', links).forEach(function (a) {
    a.addEventListener('click', function () { links.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { links.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
  });

  // scroll progress, nav shadow, back-to-top
  var progress = $('#progress'), toTop = $('#toTop');
  var ticking = false;
  function onScroll() {
    var h = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = (h > 0 ? (scrollY / h) * 100 : 0) + '%';
    nav.classList.toggle('scrolled', scrollY > 10);
    toTop.hidden = scrollY < 600;
    ticking = false;
  }
  addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();
  toTop.addEventListener('click', function () { scrollTo({ top: 0, behavior: 'smooth' }); });

  // active link highlighting
  if ('IntersectionObserver' in window) {
    var secMap = {};
    $$('a', links).forEach(function (a) { secMap[a.getAttribute('href').slice(1)] = a; });
    var secObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var a = secMap[en.target.id];
        if (a && en.isIntersecting) {
          $$('a', links).forEach(function (x) { x.classList.remove('active'); });
          a.classList.add('active');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(secMap).forEach(function (id) { var el = document.getElementById(id); if (el) secObs.observe(el); });
  }

  // scroll-spy for the mobile tab bar
  if ('IntersectionObserver' in window) {
    var tabs = $$('#tabbar a[data-sec]');
    var tabObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var id = en.target.id === 'process' || en.target.id === 'faq' ? null : en.target.id;
        if (!id) return;
        tabs.forEach(function (t) { t.classList.toggle('active', t.dataset.sec === id); });
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    ['top', 'services', 'checklist', 'contact'].forEach(function (id) { var el = document.getElementById(id); if (el) tabObs.observe(el); });
  }

  // reveal on scroll
  function setupReveal() {
    var items = $$('.reveal:not(.in)');
    if (!('IntersectionObserver' in window)) { items.forEach(function (i) { i.classList.add('in'); }); return; }
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); obs.unobserve(en.target); } });
    }, { threshold: 0.12 });
    items.forEach(function (i, idx) { i.style.transitionDelay = Math.min((idx % 6) * 60, 300) + 'ms'; obs.observe(i); });
  }

  // ---------- Hero popular list ----------
  $('#heroList').innerHTML = POPULAR.map(function (id) {
    var s = byId(id);
    return '<li><button type="button" data-open="' + s.id + '"><span class="pi">' + icon(s.icon, 20) + '</span><span><b>' + esc(s.name) + '</b><small>' + s.reqs.length + ' documents to prepare</small></span></button></li>';
  }).join('');

  // ---------- Services grid ----------
  var state = { cat: 'All', q: '' };
  var chipsEl = $('#chips'), cardsEl = $('#cards'), emptyEl = $('#empty');

  chipsEl.innerHTML = CATS.map(function (c) {
    return '<button class="chip" role="tab" aria-selected="' + (c === 'All') + '" data-cat="' + c + '">' + c + '</button>';
  }).join('');
  chipsEl.addEventListener('click', function (e) {
    var b = e.target.closest('.chip'); if (!b) return;
    state.cat = b.dataset.cat;
    $$('.chip', chipsEl).forEach(function (c) { c.setAttribute('aria-selected', String(c === b)); });
    renderCards();
  });
  $('#search').addEventListener('input', function (e) { state.q = e.target.value.trim().toLowerCase(); renderCards(); });

  function renderCards() {
    var list = SERVICES.filter(function (s) {
      var okCat = state.cat === 'All' || s.cat === state.cat;
      var hay = (s.name + ' ' + s.brief + ' ' + s.cat + ' ' + s.reqs.join(' ')).toLowerCase();
      return okCat && (!state.q || hay.indexOf(state.q) !== -1);
    });
    cardsEl.innerHTML = list.map(function (s) {
      return '<button class="card reveal in" data-open="' + s.id + '" type="button">' +
        '<span class="ci">' + icon(s.icon, 26) + '</span>' +
        '<span class="tag">' + s.cat + '</span>' +
        '<h3>' + esc(s.name) + '</h3>' +
        '<p>' + esc(s.brief) + '</p>' +
        '<span class="more">' + (s.web ? 'Start an inquiry' : 'View requirements') + ' <span>→</span></span></button>';
    }).join('');
    emptyEl.hidden = list.length > 0;
  }
  renderCards();

  // ---------- Dialogs ----------
  var svcDialog = $('#svcDialog'), dlgBody = $('#dlgBody'), webDialog = $('#webDialog');

  function openService(id) {
    var s = byId(id); if (!s) return;
    if (s.web) { webDialog.showModal(); return; }
    dlgBody.innerHTML =
      '<p class="eyebrow">' + s.cat + '</p>' +
      '<h3 id="dlgTitle">' + esc(s.name) + '</h3>' +
      '<p class="sub sm">' + esc(s.brief) + '</p>' +
      '<ul class="dlg-list">' + s.reqs.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ul>' +
      '<p class="dlg-note">Requirements can vary with your situation. Message us and we will confirm exactly what applies to you.</p>' +
      '<div class="dlg-actions">' +
        '<a class="btn btn-wa" target="_blank" rel="noopener noreferrer" href="' + waLink('Hello ThreeJ\'s Enterprise, I need help with: ' + s.name) + '">Ask on WhatsApp</a>' +
        '<button class="btn btn-ghost" type="button" data-add="' + s.id + '">Add to my checklist</button>' +
        '<button class="btn btn-ghost" type="button" data-quote="' + s.id + '">Request a quote</button>' +
      '</div>';
    svcDialog.showModal();
  }

  document.addEventListener('click', function (e) {
    var o = e.target.closest('[data-open]');
    if (o) { openService(o.dataset.open); return; }
    var add = e.target.closest('[data-add]');
    if (add) { selected[add.dataset.add] = true; renderPicker(); renderChecklist(); svcDialog.close(); $('#checklist').scrollIntoView({ behavior: 'smooth' }); return; }
    var q = e.target.closest('[data-quote]');
    if (q) { svcDialog.close(); $('#service').value = q.dataset.quote; $('#contact').scrollIntoView({ behavior: 'smooth' }); return; }
    // click on backdrop closes dialogs
    if (e.target === svcDialog || e.target === webDialog) e.target.close();
  });

  // ---------- Checklist builder ----------
  var selected = {};
  var checked = {};
  var pickerEl = $('#picker');
  var DOC_SERVICES = SERVICES.filter(function (s) { return !s.web; });

  function renderPicker() {
    pickerEl.innerHTML = DOC_SERVICES.map(function (s) {
      return '<button type="button" class="pick" data-pick="' + s.id + '" aria-pressed="' + !!selected[s.id] + '">' + esc(s.name) + '</button>';
    }).join('');
  }
  pickerEl.addEventListener('click', function (e) {
    var b = e.target.closest('[data-pick]'); if (!b) return;
    var id = b.dataset.pick;
    if (selected[id]) delete selected[id]; else selected[id] = true;
    renderPicker(); renderChecklist();
  });

  function renderChecklist() {
    var ids = DOC_SERVICES.filter(function (s) { return selected[s.id]; });
    var listEl = $('#clList');
    var html = '', total = 0, done = 0;
    // de-duplicate identical requirements across services
    var seen = {};
    ids.forEach(function (s) {
      var rows = '';
      s.reqs.forEach(function (r) {
        var key = r.toLowerCase();
        if (seen[key]) return;
        seen[key] = true;
        total++;
        var isDone = !!checked[key];
        if (isDone) done++;
        rows += '<li><label><input type="checkbox" data-key="' + esc(key) + '"' + (isDone ? ' checked' : '') + ' /><span>' + esc(r) + '</span></label></li>';
      });
      if (rows) html += '<li class="grp">' + esc(s.name) + '</li>' + rows;
    });
    listEl.innerHTML = html;
    $('#clEmpty').hidden = ids.length > 0;
    $('#clCount').textContent = done + ' of ' + total;
    $('#clBar').style.width = (total ? (done / total) * 100 : 0) + '%';
    $('#clSend').disabled = !ids.length;
    $('#clCopy').disabled = !ids.length;
  }
  $('#clList').addEventListener('change', function (e) {
    var cb = e.target.closest('input[data-key]'); if (!cb) return;
    checked[cb.dataset.key] = cb.checked;
    var cbs = $$('input[data-key]', $('#clList'));
    var d = cbs.filter(function (c) { return c.checked; }).length;
    $('#clCount').textContent = d + ' of ' + cbs.length;
    $('#clBar').style.width = (cbs.length ? (d / cbs.length) * 100 : 0) + '%';
  });

  function checklistText() {
    var lines = ["Hello ThreeJ's Enterprise, here is my document checklist:", ''];
    DOC_SERVICES.filter(function (s) { return selected[s.id]; }).forEach(function (s) {
      lines.push('*' + s.name + '*');
      s.reqs.forEach(function (r) { lines.push((checked[r.toLowerCase()] ? '[x] ' : '[ ] ') + r); });
      lines.push('');
    });
    lines.push('[x] = ready, [ ] = still gathering');
    return lines.join('\n');
  }
  $('#clSend').addEventListener('click', function () { window.open(waLink(checklistText()), '_blank', 'noopener'); });
  $('#clCopy').addEventListener('click', function () {
    var btn = $('#clCopy'), txt = checklistText();
    function done() { btn.textContent = 'Copied'; setTimeout(function () { btn.textContent = 'Copy list'; }, 1800); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, function () { btn.textContent = 'Copy failed'; });
    else { btn.textContent = 'Copy not supported'; }
  });
  renderPicker(); renderChecklist();

  // ---------- Contact form ----------
  var svcSelect = $('#service');
  svcSelect.innerHTML = '<option value="">General enquiry</option>' + SERVICES.map(function (s) { return '<option value="' + s.id + '">' + esc(s.name) + '</option>'; }).join('');

  function showStatus(el, type, text) {
    el.hidden = false; el.className = 'status ' + (type === 'ok' ? 'ok' : 'err'); el.textContent = text;
    clearTimeout(el._t); el._t = setTimeout(function () { el.hidden = true; }, 8000);
  }
  function validPhone(p) { var d = p.replace(/[\s()-]/g, ''); return /^(\+?254|0)[17]\d{8}$/.test(d); }
  function validEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }
  function mark(el, bad) { el.classList.toggle('invalid', !!bad); el.setAttribute('aria-invalid', String(!!bad)); }

  function postForm(data) {
    var fd = new FormData();
    Object.keys(data).forEach(function (k) { fd.append(k, data[k]); });
    return fetch(FORMSPREE, { method: 'POST', body: fd, headers: { Accept: 'application/json' } });
  }

  $('#contactForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target, status = $('#formStatus'), btn = $('#submitBtn');
    var name = $('#name'), phone = $('#phone'), email = $('#email'), msg = $('#message');
    var bad = false;
    [[name, !name.value.trim()], [phone, !validPhone(phone.value)], [email, !validEmail(email.value.trim())], [msg, !msg.value.trim()]].forEach(function (p) { mark(p[0], p[1]); if (p[1]) bad = true; });
    if (bad) { showStatus(status, 'err', 'Please check the highlighted fields. Phone should look like 07XX XXX XXX.'); return; }

    var svc = byId(svcSelect.value);
    var via = f.elements.via.value;
    var payload = { name: name.value.trim(), phone: phone.value.trim(), email: email.value.trim(), service: svc ? svc.name : 'General enquiry', message: msg.value.trim() };

    if (via === 'whatsapp') {
      var t = "Hello ThreeJ's Enterprise,\n\nName: " + payload.name + '\nPhone: ' + payload.phone + '\nEmail: ' + payload.email + '\nService: ' + payload.service + '\n\n' + payload.message;
      window.open(waLink(t), '_blank', 'noopener');
      showStatus(status, 'ok', 'Opening WhatsApp. Send the pre-filled message, then attach any documents in the chat.');
      f.reset();
      return;
    }
    btn.disabled = true; var old = btn.textContent; btn.textContent = 'Sending…';
    postForm(payload).then(function (r) {
      if (r.ok) { showStatus(status, 'ok', 'Message sent. We will reply within 24 hours.'); f.reset(); }
      else showStatus(status, 'err', 'Could not send. Please try again or use WhatsApp.');
    }).catch(function () {
      showStatus(status, 'err', 'Network error. Check your connection or use WhatsApp.');
    }).then(function () { btn.disabled = false; btn.textContent = old; });
  });
  $$('#contactForm input, #contactForm textarea').forEach(function (el) { el.addEventListener('input', function () { mark(el, false); }); });

  // ---------- Web dev form ----------
  function webData() {
    var feats = $$('#webForm .checks input:checked').map(function (c) { return c.value; }).join(', ');
    return {
      name: $('#wd_name').value.trim(), phone: $('#wd_phone').value.trim(), email: $('#wd_email').value.trim(),
      type: $('#wd_type').value, features: feats || 'None specified', timeline: $('#wd_timeline').value,
      budget: $('#wd_budget').value || 'Not specified', details: $('#wd_details').value.trim() || 'No extra details'
    };
  }
  function webValid(d) {
    var ok = true;
    mark($('#wd_name'), !d.name); mark($('#wd_phone'), !validPhone(d.phone)); mark($('#wd_email'), !validEmail(d.email)); mark($('#wd_type'), !d.type);
    if (!d.name || !validPhone(d.phone) || !validEmail(d.email) || !d.type) ok = false;
    if (!ok) showStatus($('#webStatus'), 'err', 'Please complete name, phone, email and project type.');
    return ok;
  }
  $('#wdWa').addEventListener('click', function () {
    var d = webData(); if (!webValid(d)) return;
    var t = "Web development inquiry\n\nName: " + d.name + '\nPhone: ' + d.phone + '\nEmail: ' + d.email + '\nProject: ' + d.type + '\nFeatures: ' + d.features + '\nTimeline: ' + d.timeline + '\nBudget (KSh): ' + d.budget + '\n\n' + d.details;
    window.open(waLink(t), '_blank', 'noopener');
    webDialog.close();
  });
  $('#wdEmail').addEventListener('click', function () {
    var d = webData(); if (!webValid(d)) return;
    var btn = $('#wdEmail'); btn.disabled = true;
    postForm({ name: d.name, phone: d.phone, email: d.email, service: 'Web Development', message: 'Project: ' + d.type + '\nFeatures: ' + d.features + '\nTimeline: ' + d.timeline + '\nBudget (KSh): ' + d.budget + '\nDetails: ' + d.details })
      .then(function (r) {
        if (r.ok) { showStatus($('#webStatus'), 'ok', 'Inquiry sent. We will contact you shortly.'); $('#webForm').reset(); setTimeout(function () { webDialog.close(); }, 1600); }
        else showStatus($('#webStatus'), 'err', 'Could not send. Try WhatsApp instead.');
      }).catch(function () { showStatus($('#webStatus'), 'err', 'Network error. Try WhatsApp instead.'); })
      .then(function () { btn.disabled = false; });
  });

  // ---------- Misc ----------
  $('#year').textContent = new Date().getFullYear();
  setupReveal();

  // ---------- Service worker ----------
  if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
    addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
  }
})();
