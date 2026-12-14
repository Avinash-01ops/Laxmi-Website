var WHATSAPP = "919426869274";
var CONTACTS = [
  { name: 'Rahul Panchal', role: 'Owner & Partner', phone: '94268 69274', wa: '919426869274' },
  { name: 'Ashish Mishra', role: 'Marketing Advisor & Partner', phone: '91575 60273', wa: '919157560273' },
  { name: 'Hardeep Patel', role: 'Business Partner', phone: '9157564530', wa: '919157564530' }
];

function photoSet(folder, prefix, count) {
  var out = [];
  for (var i = 1; i <= count; i++) out.push('images/collections/' + folder + '/' + prefix + (i < 10 ? '0' : '') + i + '.webp');
  return out;
}

/* Pull chosen photos to the front, then append the rest. `last` is deferred to the end. */
function arrange(set, first, last) {
  var out = [];
  var used = {};
  (first || []).concat(last || []).forEach(function (n) {
    if (set[n - 1] && !used[n]) {
      out.push(set[n - 1]);
      used[n] = 1;
    }
  });
  set.forEach(function (src, i) {
    if (!used[i + 1]) out.push(src);
  });
  return out;
}

/* The five current veneer collections. Cover images are used on the product cards.
   The first eight photos of each gallery are curated for a varied, premium preview. */
var COLLECTIONS = {
  natural: { t: 'Natural grains', cover: 'images/collections/natural-grains/natural-grains-cover.webp', imgs: arrange(photoSet('natural-grains', 'natural-grains-', 31), [1, 12, 30, 15, 29, 23, 4, 31]) },
  fusion: { t: 'Fusion Grain', cover: 'images/collections/fusion-grain/fusion-grain-cover.webp', imgs: arrange(photoSet('fusion-grain', 'fusion-grain-', 27), [1, 5, 13, 10, 17, 24, 14, 21], [2, 26]) },
  embossx: { t: 'EmbossX', cover: 'images/collections/embossx/embossx-cover.webp', imgs: arrange(photoSet('embossx', 'embossx-', 43), [1, 18, 8, 9, 23, 14, 31, 36]) },
  cncora: { t: 'Cncora', cover: 'images/collections/cncora/cncora-cover.webp', imgs: photoSet('cncora', 'cncora-', 33) },
  uv: { t: 'Uv Luxe', cover: 'images/collections/uv-luxe/uv-luxe-cover.webp', imgs: photoSet('uv-luxe', 'uv-luxe-', 62) }
};

var PSETS = {
  'p-natural': { key: 'natural', t: 'Natural grains' },
  'p-fusion': { key: 'fusion', t: 'Fusion Grain' },
  'p-embossx': { key: 'embossx', t: 'EmbossX' },
  'p-cncora': { key: 'cncora', t: 'Cncora' },
  'p-uv-luxe': { key: 'uv', t: 'Uv Luxe' }
};

var COLS = {};
var de = document.documentElement;
var rm = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---- navigation ---- */
var b = document.getElementById('burger');
var mn = document.getElementById('menu');
if (b && mn) {
  b.onclick = function () {
    var o = mn.classList.toggle('open');
    b.setAttribute('aria-expanded', o);
  };
  mn.onclick = function (e) {
    if (e.target.closest('a')) {
      mn.classList.remove('open');
      b.setAttribute('aria-expanded', false);
    }
  };
}

/* ---- product cards: cover, photo strip and viewer data ---- */
Object.keys(PSETS).forEach(function (id) {
  var ps = PSETS[id];
  var spec = COLLECTIONS[ps.key];
  var card = document.getElementById(id);
  if (!spec || !card) return;

  COLS[id] = [{ s: spec.cover, t: ps.t }].concat(spec.imgs.map(function (s) { return { s: s, t: ps.t }; }));

  var main = card.querySelector('.im img');
  if (main) {
    main.src = spec.cover;
    main.alt = ps.t + ' veneer collection';
    main.dataset.set = id;
    main.dataset.i = '0';
  }

  var strip = card.querySelector('.pstrip');
  if (!strip) return;
  spec.imgs.slice(0, 8).forEach(function (src, j) {
    var im = new Image();
    im.src = src;
    im.alt = ps.t + ' photo ' + (j + 1);
    im.loading = 'lazy';
    im.decoding = 'async';
    im.className = 'zoom';
    im.dataset.set = id;
    im.dataset.i = String(j + 1);
    strip.appendChild(im);
  });
});

/* ---- gallery: build every tile, show the first eight ---- */
document.querySelectorAll('.bento[data-g]').forEach(function (bn) {
  var spec = COLLECTIONS[bn.dataset.g];
  if (!spec) return;

  COLS[bn.dataset.g] = spec.imgs.map(function (s) { return { s: s, t: spec.t }; });
  bn.innerHTML = '';

  spec.imgs.forEach(function (src, j) {
    var f = document.createElement('figure');
    f.className = 'tile' + (j >= 8 ? ' x' : '');

    var im = new Image();
    im.src = src;
    im.alt = spec.t + ' veneer photo ' + (j + 1);
    im.loading = 'lazy';
    im.decoding = 'async';
    im.className = 'zoom';
    im.dataset.set = bn.dataset.g;
    im.dataset.i = String(j);
    f.appendChild(im);

    var cap = document.createElement('figcaption');
    cap.textContent = spec.t + ' \u2014 ' + (j + 1);
    f.appendChild(cap);
    bn.appendChild(f);
  });
});

/* ---- reviews ---- */
var REVIEWS = [
  { q: "Took Natural grains for a full apartment project. Every sheet was shown before billing, and the shade matched what we finalised.", n: "Nirav Patel, interior designer" },
  { q: "Ordered EmbossX for a TV unit. The texture looks rich in person and the material was ready on the promised date.", n: "Harsh Mehta" },
  { q: "Bought 12 flush doors for our office. Solid quality, fair price and delivery came on time.", n: "Kiran Desai" },
  { q: "The Uv Luxe we picked for our bedroom wardrobe looks really rich. They patiently showed many options before we decided.", n: "Sneha Joshi" },
  { q: "Fusion Grain sheets were flat and easy for our carpenters to handle. Very little wastage. Ordering again for the next site.", n: "Vipul Panchal, contractor" },
  { q: "Good laminate range at reasonable rates. Small shop, but the stock is genuine and the guidance is honest.", n: "Mehul Trivedi" },
  { q: "We do turnkey interiors and Laxmi is reliable. Whatever they confirm on WhatsApp is what we receive.", n: "Ankit Shah, furniture manufacturer" },
  { q: "Used Natural grains for the living room panelling and it came out beautiful. Guests always ask about it.", n: "Pooja Shah" },
  { q: "They told me Fusion Grain would suit my work better than natural, and it did. Honest advice that saved me money too.", n: "Dharmesh Solanki" }
];

function fill(id, arr, fn) {
  var s = document.getElementById(id);
  if (!s || !arr.length) return;
  var target = s.querySelector('.fill');
  if (!target) return;
  arr.forEach(function (x) { target.appendChild(fn(x)); });
  s.hidden = false;
}

fill('reviews', REVIEWS, function (x) {
  var d = document.createElement('blockquote');
  d.className = 'rev';
  var stars = document.createElement('div');
  stars.className = 'stars';
  stars.setAttribute('role', 'img');
  stars.setAttribute('aria-label', 'Rated 5 out of 5');
  stars.innerHTML = '<svg class="ic f" aria-hidden="true"><use href="#i-star"/></svg>'.repeat(5);
  var q = document.createElement('p');
  q.textContent = x.q;
  var n = document.createElement('div');
  n.className = 'by';
  n.textContent = x.n;
  d.append(stars, q, n);
  return d;
});

/* ---- reveal on scroll ---- */
if (!rm && 'IntersectionObserver' in window) {
  de.classList.add('js');
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });

  document.querySelectorAll('.hero .wrap>*,.sec-head,.pcard,.phelp,.pnote,.acard,.fgrid>*,.gh,.tile,.why-list li,.about>*,.aud span,.chips span,details,.contact-hub>*,.contact-grid>*,.stat,.rev,.ws,.covmap,.coverage-promise,.serve-steps li,.india-legend').forEach(function (el) {
    el.classList.add('rv');
    el.style.setProperty('--d', ([].indexOf.call(el.parentNode.children, el) % 4) * 0.09 + 's');
    io.observe(el);
  });
}

/* ---- product / FAQ expanders ---- */
document.querySelectorAll('.vm').forEach(function (btn) {
  btn.onclick = function () {
    var m = document.getElementById(btn.getAttribute('aria-controls'));
    if (!m) return;
    var open = btn.getAttribute('aria-expanded') === 'true';
    m.hidden = open;
    btn.setAttribute('aria-expanded', !open);
    var label = btn.querySelector('span');
    if (label) label.textContent = open ? 'View more' : 'View less';
  };
});

/* ---- view all buttons ---- */
document.querySelectorAll('.gmore').forEach(function (d) {
  if (d.hasAttribute('data-rev')) return;
  var wrap = d.closest('.wrap');
  var bn = wrap ? wrap.querySelector('.bento') : null;
  if (!bn) return;
  var total = bn.querySelectorAll('.tile').length;
  if (total <= 8) return;

  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'gvm';
  btn.setAttribute('aria-expanded', 'false');
  btn.innerHTML = '<span>View all ' + total + ' photos</span><svg class="ic" aria-hidden="true"><use href="#i-chev"/></svg>';
  btn.onclick = function () {
    var open = !bn.classList.contains('open');
    bn.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open);
    btn.querySelector('span').textContent = open ? 'Show fewer photos' : 'View all ' + total + ' photos';
    if (!open) bn.scrollIntoView({ block: 'nearest' });
  };
  d.appendChild(btn);
});

document.querySelectorAll('.gmore[data-rev]').forEach(function (d) {
  var wrap = d.closest('.wrap');
  var g = wrap ? wrap.querySelector('.grid.g3') : null;
  if (!g) return;
  var items = g.children;
  var n = items.length;
  var mobile = window.matchMedia('(max-width: 640px)').matches;
  var hideStart = mobile ? 3 : 6;
  if (n <= hideStart) return;
  for (var i = hideStart; i < n; i++) items[i].classList.add('x');

  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'gvm';
  btn.setAttribute('aria-expanded', 'false');
  btn.innerHTML = '<span>View more reviews</span><svg class="ic" aria-hidden="true"><use href="#i-chev"/></svg>';
  btn.onclick = function () {
    var open = !g.classList.contains('open');
    g.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open);
    btn.querySelector('span').textContent = open ? 'View less' : 'View more reviews';
    if (!open) g.scrollIntoView({ block: 'nearest' });
  };
  d.appendChild(btn);
});

/* ---- contact picker for generic call / WhatsApp buttons ---- */
function getContactPhoneDigits(value) { return String(value || '').replace(/\D/g, ''); }

function openContactPicker(action) {
  var picker = document.getElementById('contact-picker');
  var list = document.getElementById('contact-picker-list');
  if (!picker || !list) return;
  list.innerHTML = '';

  CONTACTS.forEach(function (contact) {
    var item = document.createElement('button');
    item.type = 'button';
    item.className = 'contact-picker__option';
    item.innerHTML = '<strong>' + contact.name + '</strong><span>' + contact.role + '</span><em>' + contact.phone + '</em>';
    item.addEventListener('click', function () {
      if (action === 'call') {
        window.location.href = 'tel:+91' + getContactPhoneDigits(contact.phone);
      } else {
        var pre = 'Hello ' + contact.name + ', I would like to enquire about veneer. Please help me with the details.';
        window.open('https://wa.me/' + contact.wa + '?text=' + encodeURIComponent(pre), '_blank', 'noopener');
      }
      picker.hidden = true;
    });
    list.appendChild(item);
  });

  picker.hidden = false;
  var close = picker.querySelector('.contact-picker__close');
  if (close) close.onclick = function () { picker.hidden = true; };
  picker.onclick = function (e) { if (e.target === picker) picker.hidden = true; };
}

document.querySelectorAll('.contact-choice').forEach(function (link) {
  link.addEventListener('click', function (e) {
    e.preventDefault();
    openContactPicker(link.dataset.contactAction || 'call');
  });
});

/* ---- inspiration marquee ---- */
var inspo = [];
var inspoIndex = {};
document.querySelectorAll('.portrait-marquee img').forEach(function (img) {
  var src = img.getAttribute('src');
  var idx = inspoIndex[src];
  if (idx === undefined) {
    idx = inspo.push({ s: src, t: img.getAttribute('alt') || 'Interior inspiration' }) - 1;
    inspoIndex[src] = idx;
  }
  img.classList.add('zoom');
  img.dataset.set = 'inspo';
  img.dataset.i = String(idx);
});
COLS.inspo = inspo;

document.querySelectorAll('.portrait-marquee').forEach(function (marquee) {
  marquee.addEventListener('pointerdown', function () {
    marquee.classList.add('is-paused');
    clearTimeout(marquee._resumeTimer);
    marquee._resumeTimer = setTimeout(function () { marquee.classList.remove('is-paused'); }, 1600);
  });
});

/* ---- our work slideshow ---- */
var WORK = [
  { s: 'https://images.weserv.nl/?url=https%3A%2F%2Fi.pinimg.com/1200x/74/26/d8/7426d82801b84e535c50ca7553d79d35.jpg', t: 'EmbossX TV wall', g: 'TV feature wall', d: 'A rich wood-toned feature wall with a focused, architectural TV backdrop and warm interior styling.' },
  { s: 'https://images.weserv.nl/?url=https%3A%2F%2Fi.pinimg.com/1200x/40/76/78/4076782050fa27168139ce80dc7f3258.jpg', t: 'Fusion Grain wardrobe', g: 'Wardrobes', d: 'Clean-lined wardrobe frontage with coordinated grain panels and an elegant modern palette.' },
  { s: 'https://images.weserv.nl/?url=https%3A%2F%2Fi.pinimg.com/1200x/ee/ad/bb/eeadbb37e171a4a2ea4784d06d3b4812.jpg', t: 'Natural grains living room', g: 'Living room', d: 'A contemporary living room wall finished in natural wood veneer for warmth and depth.' },
  { s: 'https://images.weserv.nl/?url=https%3A%2F%2Fi.pinimg.com/1200x/a3/7a/61/a37a611d85750c89188f51ce54a9e10a.jpg', t: 'Uv Luxe bedroom wardrobe', g: 'Bedrooms', d: 'A premium wardrobe and bedroom finish using printed veneer textures that feel calm and refined.' },
  { s: 'https://images.weserv.nl/?url=https%3A%2F%2Fi.pinimg.com/1200x/a7/5a/d1/a75ad1bfa1965fe78028e31f5bf02389.jpg', t: 'Cncora reception wall', g: 'Offices & showrooms', d: 'A polished reception wall detail using CNC-cut veneer to create a premium first impression.' },
  { s: 'https://images.weserv.nl/?url=https%3A%2F%2Fi.pinimg.com/1200x/d3/36/a1/d336a1b224c0d4852dd8df4b9bd09b74.jpg', t: 'EmbossX showroom panelling', g: 'Showrooms', d: 'Texture-rich panelling and a neutral palette designed to elevate a commercial interior.' },
  { s: 'https://images.weserv.nl/?url=https%3A%2F%2Fi.pinimg.com/1200x/ea/ac/b0/eaacb0d13c47b0b76ecbea80d217dfea.jpg', t: 'Natural grains feature wall', g: 'Feature wall', d: 'A warm veneer finish that adds depth and character to a modern interior narrative.' },
  { s: 'https://images.weserv.nl/?url=https%3A%2F%2Fi.pinimg.com/1200x/46/b8/18/46b81856b9fd58b0961fa6c55cd9bcd5.jpg', t: 'Fusion Grain bedroom wall', g: 'Bedroom interiors', d: 'Soft timber tones and layered lighting create a restful, considered bedroom environment.' },
  { s: 'https://images.weserv.nl/?url=https%3A%2F%2Fi.pinimg.com/1200x/02/9f/e0/029fe072379de6fb49ed81c1094ec0ce.jpg', t: 'Minimal veneer TV unit', g: 'TV unit', d: 'A clean TV wall with natural veneer tones and balanced architectural lines.' },
  { s: 'https://images.weserv.nl/?url=https%3A%2F%2Fi.pinimg.com/1200x/75/26/76/752676a6fa8a5fd92390eb44c39e5758.jpg', t: 'Natural grains living room', g: 'Living room', d: 'Warm wood veneer surfaces paired with contemporary furniture for a refined residential finish.' },
  { s: 'https://images.weserv.nl/?url=https%3A%2F%2Fi.pinimg.com/1200x/18/b7/fc/18b7fcdd65e0473498ece092a8aa141e.jpg', t: 'Uv Luxe wardrobe composition', g: 'Wardrobes', d: 'A curated wardrobe composition using printed veneer to keep the room visually rich and functional.' },
  { s: 'https://images.weserv.nl/?url=https%3A%2F%2Fi.pinimg.com/1200x/1e/c6/3d/1ec63d54866b0a776e13c7d46bf59b0d.jpg', t: 'Cncora office wall', g: 'Office interiors', d: 'A front office or meeting wall with CNC veneer detailing that communicates craftsmanship.' },
  { s: 'https://images.weserv.nl/?url=https%3A%2F%2Fi.pinimg.com/1200x/48/06/57/48065737027c1488890567f8a94cbb0d.jpg', t: 'EmbossX wall panel', g: 'Feature wall', d: 'A designer wall with subtle grain and layered materials for a premium apartment look.' },
  { s: 'https://images.weserv.nl/?url=https%3A%2F%2Fi.pinimg.com/1200x/1d/bd/13/1dbd139c9f57dc99cd23340a8deb8c6a.jpg', t: 'Statement apartment finish', g: 'Luxury interiors', d: 'A balanced, warm-toned interior using wood surfaces to set a premium mood.' },
  { s: 'https://images.weserv.nl/?url=https%3A%2F%2Fi.pinimg.com/1200x/ee/0b/e0/ee0be09693f56175e34cfb5fb2d8b043.jpg', t: 'Boutique interior detail', g: 'Showroom styling', d: 'A boutique wall treatment with natural veneer tones, elegant lighting and a refined look.' },
  { s: 'https://images.weserv.nl/?url=https%3A%2F%2Fi.pinimg.com/1200x/8d/21/9a/8d219ad4943f00e861f493f59e1d2fc3.jpg', t: 'Modern wood panel backdrop', g: 'Interior detail', d: 'A final warm wood backdrop that brings depth, softness and luxury to a modern room composition.' }
];

(function () {
  var ws = document.getElementById('ws');
  if (!ws) return;
  var img = document.getElementById('wimg');
  var tt = document.getElementById('wh');
  var dd = document.getElementById('wd');
  var gg = document.getElementById('wtg');
  var cc = document.getElementById('wc');
  var thb = document.getElementById('wthumbs');
  var i = 0;
  var sup = false;
  var timer = null;
  var rm2 = matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  COLS.work = WORK.map(function (x) { return { s: x.s, t: x.t }; });

  function show(n) {
    i = (n + WORK.length) % WORK.length;
    var x = WORK[i];
    if (img.getAttribute('src') !== x.s) {
      img.classList.add('fade');
      img.onload = function () { img.classList.remove('fade'); };
      img.src = x.s;
    }
    img.alt = x.t;
    tt.textContent = x.t;
    dd.textContent = x.d;
    gg.textContent = x.g;
    cc.textContent = (i + 1) + ' / ' + WORK.length;
    img.dataset.i = i;
    [].forEach.call(thb.children, function (btn, j) { btn.classList.toggle('on', j === i); });
    var ot = thb.children[i];
    if (ot) {
      var rt = ot.getBoundingClientRect();
      var st = thb.getBoundingClientRect();
      if (rt.left < st.left) thb.scrollLeft -= st.left - rt.left;
      else if (rt.right > st.right) thb.scrollLeft += rt.right - st.right;
    }
    var pre = new Image();
    pre.src = WORK[(i + 1) % WORK.length].s;
  }

  WORK.forEach(function (x, j) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'wth' + (j === 0 ? ' on' : '');
    btn.setAttribute('aria-label', 'Show project ' + (j + 1));
    var im = new Image();
    im.src = x.s;
    im.alt = '';
    im.loading = 'lazy';
    im.decoding = 'async';
    btn.appendChild(im);
    btn.addEventListener('click', function () { bump(); show(j); });
    thb.appendChild(btn);
  });

  function bump() {
    if (timer) {
      clearInterval(timer);
      timer = setInterval(tick, 7800);
    }
  }
  function tick() {
    if (document.hidden || document.body.classList.contains('lbo') || ws.contains(document.activeElement) || ws.matches(':hover')) return;
    show(i + 1);
  }

  document.getElementById('wpv').addEventListener('click', function () { bump(); show(i - 1); });
  document.getElementById('wnx').addEventListener('click', function () { bump(); show(i + 1); });

  ws.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { e.preventDefault(); bump(); show(i - 1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); bump(); show(i + 1); }
  });

  var sx = 0;
  ws.addEventListener('touchstart', function (e) {
    var t = e.changedTouches[0];
    sx = t.clientX;
  }, { passive: true });
  ws.addEventListener('touchend', function (e) {
    var t = e.changedTouches[0];
    var dx = t.clientX - sx;
    if (Math.abs(dx) > 40) {
      sup = true;
      setTimeout(function () { sup = false; }, 450);
      show(dx < 0 ? i + 1 : i - 1);
    }
  }, { passive: true });

  img.addEventListener('click', function (e) {
    if (sup) { e.preventDefault(); e.stopPropagation(); return; }
    lbOpen('work', i);
  }, true);

  show(0);
  if (!rm2) timer = setInterval(tick, 7800);
})();

/* ---- applications photos in the viewer ---- */
document.querySelectorAll('.acard .acimg').forEach(function (im, i) {
  im.dataset.set = 'apps';
  im.dataset.i = String(i);
  if (!COLS.apps) COLS.apps = [];
  COLS.apps[i] = { s: im.getAttribute('src'), t: im.alt || 'Application' };
});

/* ---- photo viewer ---- */
function lbAbs(u) {
  try {
    var a = new URL(u, location.href);
    return a.protocol === 'file:' ? u : a.href;
  } catch (e) { return u; }
}

var LBEL = document.getElementById('lb');
var LBI = document.getElementById('lbi');
var LBT = document.getElementById('lbt');
var LBC = document.getElementById('lbc');
var LBW = document.getElementById('lbw');
var LBR = document.getElementById('lbraw');
var LBL = [];
var LBP = 0;

function lbShow() {
  var it = LBL[LBP];
  if (!it) return;
  LBI.src = it.s;
  LBI.alt = it.t || '';
  LBT.textContent = it.t || '';
  LBC.textContent = (LBP + 1) + ' / ' + LBL.length;
  var dd = String(it.s || '').slice(0, 5) === 'data:';
  var u = dd ? '' : lbAbs(it.s);
  LBR.href = dd ? it.s : u;
  LBW.href = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent('Hello Laxmi Veneer & Timber, I would like to enquire about ' + (it.t || 'this item') + (u ? ' \u2014 here is the photo: ' + u : ''));
}

function lbMove(d) {
  if (LBEL.hidden || !LBL.length) return;
  LBP = (LBP + d + LBL.length) % LBL.length;
  lbShow();
}
function lbClose() {
  LBEL.hidden = true;
  document.body.classList.remove('lbo');
}
function lbOpen(k, i) {
  var c = COLS[k];
  if (!c || !c.length) return;
  LBL = c;
  LBP = Math.max(0, Math.min(i || 0, c.length - 1));
  LBEL.hidden = false;
  document.body.classList.add('lbo');
  lbShow();
  document.getElementById('lbx').focus();
}

if (LBEL) {
  document.getElementById('lbx').onclick = lbClose;
  document.getElementById('lbp').onclick = function () { lbMove(-1); };
  document.getElementById('lbn').onclick = function () { lbMove(1); };

  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    if (t.classList && t.classList.contains('zoom') && t.dataset.set) {
      var k = t.dataset.set;
      if (COLS[k]) lbOpen(k, parseInt(t.dataset.i || '0', 10));
      return;
    }
    if (!LBEL.hidden && (t === LBEL || t.classList.contains('lbstage'))) lbClose();
  });

  document.addEventListener('keydown', function (e) {
    if (LBEL.hidden) return;
    if (e.key === 'Escape') lbClose();
    else if (e.key === 'ArrowRight') lbMove(1);
    else if (e.key === 'ArrowLeft') lbMove(-1);
  });

  var swx = 0;
  var swy = 0;
  LBEL.addEventListener('touchstart', function (e) {
    var t = e.changedTouches[0];
    swx = t.clientX;
    swy = t.clientY;
  }, { passive: true });
  LBEL.addEventListener('touchend', function (e) {
    var t = e.changedTouches[0];
    var dx = t.clientX - swx;
    var dy = t.clientY - swy;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) lbMove(dx < 0 ? 1 : -1);
  }, { passive: true });
}

/* ---- quote modal ---- */
var quoteModal = document.getElementById('quote-modal');
var quoteForm = document.getElementById('quote-form');
var quoteStatus = document.getElementById('quote-status');

function setQuoteProduct(name) {
  var sel = document.getElementById('q-product');
  if (!sel || !name) return;
  var found = false;
  [].forEach.call(sel.options, function (o) {
    if (o.value === name || o.textContent === name) { sel.value = o.value; found = true; }
  });
  if (!found) sel.value = 'Not sure yet';
}

function openQuoteModal() {
  if (!quoteModal) return;
  quoteModal.hidden = false;
  document.body.classList.add('lbo');
  if (quoteStatus) quoteStatus.textContent = '';
  var first = document.getElementById('q-name');
  if (first) first.focus();
}
function closeQuoteModal() {
  if (!quoteModal) return;
  quoteModal.hidden = true;
  document.body.classList.remove('lbo');
}

function getQuotePayload() {
  if (!quoteForm) return null;
  var name = document.getElementById('q-name').value.trim();
  var contact = document.getElementById('q-contact').value.trim();
  var product = document.getElementById('q-product').value.trim();
  var location = document.getElementById('q-location').value.trim();
  var requirement = document.getElementById('q-requirement').value.trim();
  if (!name || !contact || !location || !requirement) {
    if (quoteStatus) quoteStatus.textContent = 'Please fill in Name, Contact, Location and Requirement.';
    return null;
  }
  return { name: name, contact: contact, product: product, location: location, requirement: requirement };
}

function sendQuoteByEmail() {
  var data = getQuotePayload();
  if (!data) return;
  var subject = encodeURIComponent('Quote Request - ' + data.product + ' - ' + data.name);
  var body = encodeURIComponent('Name: ' + data.name + '\nContact: ' + data.contact + '\nProduct: ' + data.product + '\nLocation: ' + data.location + '\nRequirement: ' + data.requirement + '\n\nThank you.');
  window.location.href = 'mailto:laxmi.vandal@gmail.com?subject=' + subject + '&body=' + body;
  if (quoteStatus) quoteStatus.textContent = 'Opening your email app with the quote details.';
}

function sendQuoteByWhatsApp() {
  var data = getQuotePayload();
  if (!data) return;
  var text = 'Hello Laxmi Veneer & Timber LLP,\n\nName: ' + data.name + '\nContact: ' + data.contact + '\nProduct: ' + data.product + '\nLocation: ' + data.location + '\nRequirement: ' + data.requirement + '\n\nPlease send me a quote and availability details.';
  window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
  if (quoteStatus) quoteStatus.textContent = 'Opening WhatsApp with your enquiry details.';
}

if (quoteModal) {
  var quoteClose = document.getElementById('quote-close');
  if (quoteClose) quoteClose.addEventListener('click', closeQuoteModal);
  quoteModal.addEventListener('click', function (e) { if (e.target === quoteModal) closeQuoteModal(); });
  document.addEventListener('keydown', function (e) { if (!quoteModal.hidden && e.key === 'Escape') closeQuoteModal(); });
  var qEmail = document.getElementById('quote-email-btn');
  var qWa = document.getElementById('quote-wa-btn');
  if (qEmail) qEmail.addEventListener('click', sendQuoteByEmail);
  if (qWa) qWa.addEventListener('click', sendQuoteByWhatsApp);
  if (quoteForm) quoteForm.addEventListener('submit', function (e) { e.preventDefault(); sendQuoteByWhatsApp(); });
  document.querySelectorAll('.quote-contact').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var phone = btn.dataset.partnerPhone || '';
      window.location.href = 'tel:+91' + phone.replace(/\D/g, '');
    });
  });
}

document.querySelectorAll('[data-p]').forEach(function (a) {
  a.addEventListener('click', function () { setQuoteProduct(a.dataset.p); });
});

document.querySelectorAll('a[href="#enquiry"]').forEach(function (link) {
  link.addEventListener('click', function (e) {
    e.preventDefault();
    openQuoteModal();
  });
});

/* ---- header shadow ---- */
var hd = document.querySelector('header');
var tk = false;
function onS() {
  if (hd) hd.classList.toggle('sc', scrollY > 8);
  tk = false;
}
addEventListener('scroll', function () {
  if (!tk) { tk = true; requestAnimationFrame(onS); }
}, { passive: true });
onS();

var w = document.getElementById('wa');
if (w) w.style.display = 'grid';
