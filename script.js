(function () {
  'use strict';
  var C = window.INVITE;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var coupleNames = C.groom.short + ' & ' + C.bride.short;
  var weddingDate = C.weddingDate ? new Date(C.weddingDate) : null;
  if (weddingDate && isNaN(weddingDate)) weddingDate = null;

  /* ---------- text fill ---------- */
  $('#spGroom').textContent = C.groom.short;
  $('#spBride').textContent = C.bride.short;
  $('#heroNames').innerHTML = esc(C.groom.short) + ' <span class="amp">&amp;</span> ' + esc(C.bride.short);
  $('#footNames').innerHTML = esc(C.groom.short) + ' &amp; ' + esc(C.bride.short);
  $('#hashtag').textContent = C.hashtag || '';
  if (C.dateLabel) { var hd = $('#heroDate'); hd.textContent = C.dateLabel; hd.hidden = false; }
  if (C.footerDate) { var fd = $('#footDate'); fd.textContent = C.footerDate; fd.hidden = false; }
  if (C.footerPhoto) $('#footerBg').style.backgroundImage = 'url(' + C.footerPhoto + ')';

  /* ---------- couple ---------- */
  var archSVG = '<svg viewBox="0 0 120 170" fill="none" aria-hidden="true"><path d="M8 168V62C8 30 30 6 60 6s52 24 52 56v106" stroke="#e1b660" stroke-width="2.4" stroke-linecap="round"/><circle cx="60" cy="6" r="4" fill="#e1b660"/><circle cx="8" cy="160" r="3.4" fill="#e1b660"/><circle cx="112" cy="160" r="3.4" fill="#e1b660"/></svg>';
  function person(p, label, rot) {
    var meta = '';
    if (p.address) meta += '<p><b>Residence</b>' + esc(p.address) + '</p>';
    return '<article class="person" style="--r:' + rot + 'deg">' +
      '<div class="arch"><img src="' + esc(p.photo) + '" alt="' + esc(p.full) + '" loading="lazy">' + archSVG + '</div>' +
      '<h3>' + esc(p.full) + '</h3><div class="lab">' + label + '</div>' +
      '<div class="par">' + esc(p.parents) + '</div>' +
      (meta ? '<div class="meta">' + meta + '</div>' : '') + '</article>';
  }
  $('#coupleGrid').innerHTML = person(C.groom, 'Son of', -6) + person(C.bride, 'Daughter of', 6);

  if (C.sharing && C.sharing.names && C.sharing.names.length) {
    $('#sharing').hidden = false;
    $('#shLabel').textContent = C.sharing.label || '';
    $('#shLead').textContent = C.sharing.lead || '';
    $('#shNames').textContent = C.sharing.names.join(' · ');
  }

  /* ---------- events ---------- */
  var icons = {
    ceremony: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c2 2.5 2 4.5 0 6-2-1.5-2-3.5 0-6z"/><path d="M6 21h12M8 21c0-3 1.5-5 4-5s4 2 4 5M9 15.5h6"/></svg>',
    reception: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 21V9l8-5 8 5v12M4 21h16M9 21v-7a3 3 0 016 0v7M2 9.5l10-6.2 10 6.2"/></svg>',
    celebration: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M7 10h10l-1 10H8L7 10zM9 10c0-2 1-3 3-3s3 1 3 3M12 4v3M9.5 5.5L12 7l2.5-1.5"/></svg>'
  };
  var evs = C.events || [];
  function dirLink(e) { return e.mapLink || (e.mapQuery ? 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(e.mapQuery) : ''); }
  var eg = $('#eventsGrid');
  function dateParts(iso) {
    var d = new Date(iso), tz = { timeZone: 'Asia/Kolkata' };
    return {
      day: d.toLocaleString('en-IN', Object.assign({ day: 'numeric' }, tz)),
      mon: d.toLocaleString('en-US', Object.assign({ month: 'long' }, tz)),
      yr: d.toLocaleString('en-US', Object.assign({ year: 'numeric' }, tz)),
      dow: d.toLocaleString('en-US', Object.assign({ weekday: 'long' }, tz))
    };
  }
  if (evs.length === 1 && evs[0].start) {
    var e0 = evs[0], dp = dateParts(e0.start), dl = dirLink(e0);
    $('#evEyebrow').textContent = 'Save the Date';
    $('#evTitle').textContent = e0.title;
    $('#evSub').textContent = 'We would be honoured by your presence as we begin our new journey together.';
    eg.className = 'events-grid solo';
    eg.innerHTML = '<article class="ev solo-card" style="--r:0deg">' +
      '<div class="solo-date"><span class="dow">' + esc(dp.dow) + '</span><b>' + esc(dp.day) + '</b><span class="mon">' + esc(dp.mon) + '</span><span class="yr">' + esc(dp.yr) + '</span></div>' +
      '<div class="solo-body">' +
        '<div class="ev-head"><div class="ev-ic">' + (icons[e0.type] || icons.celebration) + '</div><span>' + esc(e0.tag) + '</span></div>' +
        '<p class="d">' + esc(e0.desc) + '</p>' +
        '<dl class="facts">' +
          (e0.timeLabel ? '<div><dt>Time</dt><dd>' + esc(e0.timeLabel) + '</dd></div>' : '') +
          (e0.venueName ? '<div><dt>Venue</dt><dd>' + esc(e0.venueName) + '<small>' + esc(e0.venue || '') + '</small></dd></div>' : '') +
        '</dl>' +
        (dl ? '<a href="' + esc(dl) + '" target="_blank" rel="noopener">Get Directions →</a>' : '') +
      '</div></article>';
  } else {
    if (evs.length < 3) eg.classList.add('few');
    eg.innerHTML = evs.map(function (e, i) {
      var link = dirLink(e);
      var dir = link ? '<a href="' + esc(link) + '" target="_blank" rel="noopener">Get Directions →</a>' : '';
      return '<article class="ev" style="--r:' + (i % 2 ? -3 : 3) + 'deg;transition-delay:' + (i * .12) + 's">' +
        '<div class="ev-head"><div class="ev-ic">' + (icons[e.type] || icons.celebration) + '</div><span>' + esc(e.tag) + '</span></div>' +
        '<h3>' + esc(e.title) + '</h3><p class="d">' + esc(e.desc) + '</p>' +
        '<p class="w">' + esc(e.when || e.timeLabel || '') + '<br>' + esc(e.venueName || e.venue || '') + '</p>' + dir + '</article>';
    }).join('');
  }

  /* ---------- gallery ---------- */
  $('#galleryGrid').innerHTML = C.gallery.map(function (src, i) {
    var feat = (i === 0 || i === 5) ? ' feat' : '';
    return '<button type="button" class="' + feat.trim() + '" data-i="' + i + '" style="transition-delay:' + ((i % 5) * .08) + 's" aria-label="Open photo ' + (i + 1) + '"><img src="' + esc(src.replace('images/', 'images/thumbs/')) + '" alt="Harikrishnan and Niranjana — photo ' + (i + 1) + '" loading="lazy" decoding="async"></button>';
  }).join('');
  var lb = $('#lightbox'), lbImg = $('img', lb), cur = 0;
  function showLB(i) { cur = (i + C.gallery.length) % C.gallery.length; lbImg.src = C.gallery[cur]; lb.hidden = false; }
  $('#galleryGrid').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) showLB(+b.dataset.i); });
  $('.prev', lb).onclick = function (e) { e.stopPropagation(); showLB(cur - 1); };
  $('.next', lb).onclick = function (e) { e.stopPropagation(); showLB(cur + 1); };
  lb.onclick = function (e) { if (e.target === lb || e.target.classList.contains('lb-close')) lb.hidden = true; };
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') lb.hidden = true;
    if (e.key === 'ArrowLeft') showLB(cur - 1);
    if (e.key === 'ArrowRight') showLB(cur + 1);
  });

  /* ---------- video / live ---------- */
  function ytEmbed(u) {
    var m = String(u).match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
    return m ? 'https://www.youtube.com/embed/' + m[1] : u;
  }
  if (C.videoUrl) { $('#video').hidden = false; $('#videoFrame').src = ytEmbed(C.videoUrl); }
  if (C.liveUrl) { $('#live').hidden = false; $('#liveBtn').href = C.liveUrl; }

  /* ---------- venue ---------- */
  /* live Google map fades in over the designed card, only if the host allows the embed */
  var mapBlocked = false;
  document.addEventListener('securitypolicyviolation', function (e) {
    if (/frame|child/.test(e.violatedDirective)) { mapBlocked = true; $('#vMap').classList.remove('ok'); }
  });
  function loadMap(v) {
    var f = $('#vMap'), q = v.mapLatLng ? v.mapLatLng.join(',') : v.mapQuery;
    if (!q) return;
    f.classList.remove('ok');
    f.onload = function () { setTimeout(function () { if (!mapBlocked) f.classList.add('ok'); }, 250); };
    f.src = 'https://maps.google.com/maps?q=' + encodeURIComponent(q) + '&z=16&hl=en&output=embed';
  }
  var venues = evs.filter(function (e) { return e.mapQuery || e.mapLink; });
  if (venues.length) {
    $('#venue').hidden = false;
    var tabs = $('#venueTabs'), single = venues.length < 2;
    tabs.hidden = single;
    if (!single) tabs.innerHTML = venues.map(function (v, i) { return '<button type="button" data-i="' + i + '" class="' + (i ? '' : 'on') + '">' + esc(v.title) + '</button>'; }).join('');
    var setVenue = function (i) {
      var v = venues[i];
      $('#vName').textContent = single ? (v.venueName || v.title) : v.title + ' · ' + (v.venueName || '');
      $('#vAddr').textContent = v.venue || '';
      $('#mapCapName').textContent = v.venueName || v.title;
      var ll = v.mapLatLng;
      $('#mapCapSub').textContent = ll ? ll[0].toFixed(4) + '°N · ' + ll[1].toFixed(4) + '°E' : '';
      loadMap(v);
      $('#vDir').href = dirLink(v);
      if (!single) [].forEach.call(tabs.children, function (b, k) { b.classList.toggle('on', k === i); });
    };
    tabs.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) setVenue(+b.dataset.i); });
    setVenue(0);
    if (C.travelNotes && C.travelNotes.length) {
      $('#vNotes').hidden = false;
      $('#vNotesList').innerHTML = C.travelNotes.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('');
    }
  }

  /* ---------- countdown ---------- */
  if (weddingDate) {
    $('#countdown').hidden = false;
    var tick = function () {
      var d = Math.max(0, weddingDate - Date.now()), s = Math.floor(d / 1000);
      $('#cdD').textContent = Math.floor(s / 86400);
      $('#cdH').textContent = Math.floor(s % 86400 / 3600);
      $('#cdM').textContent = Math.floor(s % 3600 / 60);
      $('#cdS').textContent = s % 60;
    };
    tick(); setInterval(tick, 1000);
    $('#shCal').hidden = false;
  }

  /* ---------- share ---------- */
  var pageUrl = location.href.split('#')[0];
  function toast(t) { var el = $('#toast'); el.textContent = t; el.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(function () { el.classList.remove('show'); }, 2200); }
  function wa(text, to) { window.open('https://wa.me/' + (to || '') + '?text=' + encodeURIComponent(text), '_blank', 'noopener'); }
  var inviteText = 'You are warmly invited to the wedding of ' + coupleNames + '. ' + (C.dateLabel ? C.dateLabel + '. ' : '') + pageUrl;
  $('#shWA').onclick = function () { wa(inviteText); };
  $('#shCopy').onclick = function () {
    if (navigator.clipboard) navigator.clipboard.writeText(pageUrl).then(function () { toast('Link copied'); }, function () { toast(pageUrl); });
    else toast(pageUrl);
  };
  $('#shCal').onclick = function () {
    var f = function (d) { return d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z'; };
    var end = C.weddingEnd ? new Date(C.weddingEnd) : new Date(weddingDate.getTime() + 2 * 3600e3);
    var ev0 = evs[0] || {}, loc = [ev0.venueName, ev0.venue].filter(Boolean).join(', ').replace(/,/g, '\\,');
    var ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'BEGIN:VEVENT', 'DTSTART:' + f(weddingDate), 'DTEND:' + f(end),
      'SUMMARY:Wedding of ' + coupleNames, 'LOCATION:' + loc, 'DESCRIPTION:' + pageUrl, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
    a.download = 'wedding-invitation.ics'; a.click();
  };

  /* ---------- contact ---------- */
  var ct = C.contact || {};
  if (ct.phone) {
    $('#cName').textContent = ct.name || 'Enquiries';
    $('#cNum').textContent = ct.display || ct.phone;
    $('#cCall').href = 'tel:' + ct.phone;
    $('#cCall').setAttribute('aria-label', 'Call ' + (ct.name || ''));
    $('#cWa').href = 'https://wa.me/' + (ct.whatsapp || String(ct.phone).replace(/\D/g, ''));
    $('#cWa').setAttribute('aria-label', 'WhatsApp ' + (ct.name || ''));
  } else { $('#contact').hidden = true; }

  /* ---------- wishes & blessings ---------- */
  (function () {
    var endpoint = C.wishesEndpoint, SHOW = 6, all = [], expanded = false;
    var form = $('#wishForm'), nameEl = $('#wName'), msgEl = $('#wMsg'), btn = $('#wSend'),
        status = $('#wStatus'), list = $('#wList'), count = $('#wCount'), more = $('#wMore');
    function sGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
    function sSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
    nameEl.value = sGet('wish:name') || ''; msgEl.value = sGet('wish:draft') || '';
    nameEl.addEventListener('input', function () { sSet('wish:name', nameEl.value); });
    msgEl.addEventListener('input', function () { sSet('wish:draft', msgEl.value); });
    if (!endpoint) btn.textContent = 'Send Wishes via WhatsApp';

    function post(payload) {
      /* text/plain avoids a CORS preflight, which Apps Script does not answer */
      return fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload) })
        .then(function (r) { return r.json(); });
    }
    function fmt(t) { var d = new Date(t); return isNaN(d) ? '' : d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }); }
    /* built with textContent so a guest's text is never treated as HTML */
    function card(w) {
      var li = document.createElement('li'); li.className = 'wish';
      var n = document.createElement('p'); n.className = 'wish-name'; n.textContent = w.name;
      var m = document.createElement('p'); m.className = 'wish-msg'; m.textContent = w.message;
      var foot = document.createElement('div'); foot.className = 'wish-foot';
      var date = document.createElement('span'); date.textContent = fmt(w.time);
      var like = document.createElement('button'); like.type = 'button'; like.className = 'wish-like';
      var liked = sGet('liked:' + w.id) === '1', likes = Number(w.likes) || 0;
      function paint() {
        like.textContent = (liked ? '♥ ' : '♡ ') + likes;
        like.setAttribute('aria-pressed', liked ? 'true' : 'false');
        like.setAttribute('aria-label', (liked ? 'Liked' : 'Like') + ' this blessing, ' + likes + ' likes');
      }
      paint();
      like.addEventListener('click', function () {
        if (liked) return;
        liked = true; likes += 1; paint(); sSet('liked:' + w.id, '1');
        post({ action: 'like', id: w.id }).catch(function () {});
      });
      foot.appendChild(date); foot.appendChild(like);
      li.appendChild(n); li.appendChild(m); li.appendChild(foot);
      return li;
    }
    function draw() {
      list.textContent = '';
      (expanded ? all : all.slice(0, SHOW)).forEach(function (w) { list.appendChild(card(w)); });
      more.hidden = expanded || all.length <= SHOW;
      more.textContent = 'Show all ' + all.length + ' blessings';
    }
    more.addEventListener('click', function () { expanded = true; draw(); });
    function load() {
      if (!endpoint) return;
      fetch(endpoint).then(function (r) { return r.json(); }).then(function (data) {
        all = (data && data.wishes) || [];
        count.hidden = false;
        count.textContent = !all.length ? 'Be the first to send your wishes' : (all.length === 1 ? '✦ 1 blessing received' : '✦ ' + all.length + ' blessings received');
        draw();
      }).catch(function () { count.hidden = false; count.textContent = 'Wishes couldn’t load. Check your connection and refresh the page.'; });
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = nameEl.value.trim(), message = msgEl.value.trim();
      if (!name || !message) {
        status.textContent = !name ? 'Add your name to send your wishes.' : 'Write a few words before sending.';
        (!name ? nameEl : msgEl).focus(); return;
      }
      if (!endpoint) {
        wa('Wishes for ' + coupleNames + ' from ' + name + ':\n\n' + message, C.wishesWhatsapp || (C.contact && C.contact.whatsapp));
        status.textContent = 'WhatsApp opened with your wishes. Tap send there to deliver them.';
        return;
      }
      btn.disabled = true; status.textContent = 'Sending…';
      post({ name: name, message: message }).then(function (res) {
        if (!res || !res.ok) throw new Error();
        msgEl.value = ''; sSet('wish:draft', '');
        status.textContent = 'Thank you! Your wishes have been sent.';
        expanded = false; load();
      }).catch(function () { status.textContent = 'Your wishes didn’t send. Check your connection and try again.'; })
        .then(function () { btn.disabled = false; });
    });
    load();
  })();

  /* ---------- scroll reveal ---------- */
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: .15, rootMargin: '0px 0px -6% 0px' });
  document.querySelectorAll('.reveal,.person,.ev,.gallery button').forEach(function (el) { io.observe(el); });

  /* ---------- canvases ---------- */
  var mesh = $('#mesh'), mx = mesh.getContext('2d'), fx = $('#fx'), fc = fx.getContext('2d');
  var W, H, dpr = Math.min(window.devicePixelRatio || 1, innerWidth < 700 ? 1.5 : 2), nodes = [];
  function size() {
    W = innerWidth; H = innerHeight;
    [mesh, fx].forEach(function (c) { c.width = W * dpr; c.height = H * dpr; });
    mx.setTransform(dpr, 0, 0, dpr, 0, 0); fc.setTransform(dpr, 0, 0, dpr, 0, 0);
    nodes = [];
    var n = W < 700 ? 9 : 15;
    for (var i = 0; i < n; i++) nodes.push({ x: Math.random() * W, y: Math.random() * H, a: Math.random() * 6.28, s: .05 + Math.random() * .12 });
  }
  size(); addEventListener('resize', size);

  var parts = [];
  function petal(top) {
    return { t: 'p', x: Math.random() * W, y: top ? -10 : Math.random() * H, r: 2 + Math.random() * 4.5, vy: .25 + Math.random() * .5, ph: Math.random() * 6.28, sw: .3 + Math.random() * .6, al: .35 + Math.random() * .45 };
  }
  var petalN = W < 700 ? 14 : 24;
  for (var i = 0; i < petalN; i++) parts.push(petal(false));

  function burst() {
    var el = $('#splashMandala').getBoundingClientRect(), cx = el.left + el.width / 2, cy = el.top + el.height / 2;
    for (var i = 0; i < 150; i++) {
      var a = Math.random() * 6.28, v = 1.2 + Math.random() * 5;
      parts.push({ t: 'g', x: cx, y: cy, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 1, rot: Math.random() * 6.28, vr: (Math.random() - .5) * .3, l: 3 + Math.random() * 4, life: 1, d: .004 + Math.random() * .008 });
    }
  }

  function frame(ts) {
    mx.clearRect(0, 0, W, H);
    mx.lineWidth = 1;
    nodes.forEach(function (n) { n.a += n.s * .004; n.x += Math.cos(n.a) * .15; n.y += Math.sin(n.a) * .15; });
    for (var i = 0; i < nodes.length; i++) {
      var best = [];
      for (var j = 0; j < nodes.length; j++) if (i !== j) best.push({ j: j, d: Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y) });
      best.sort(function (a, b) { return a.d - b.d; });
      for (var k = 0; k < 2; k++) {
        var a = nodes[i], b = nodes[best[k].j], dx = b.x - a.x, dy = b.y - a.y;
        var g = mx.createLinearGradient(a.x - dx, a.y - dy, b.x + dx, b.y + dy);
        g.addColorStop(0, 'rgba(232,194,124,0)'); g.addColorStop(.5, 'rgba(232,194,124,.07)'); g.addColorStop(1, 'rgba(232,194,124,0)');
        mx.strokeStyle = g; mx.beginPath(); mx.moveTo(a.x - dx, a.y - dy); mx.lineTo(b.x + dx, b.y + dy); mx.stroke();
      }
    }
    fc.clearRect(0, 0, W, H);
    for (var q = parts.length - 1; q >= 0; q--) {
      var p = parts[q];
      if (p.t === 'p') {
        p.y += p.vy; p.ph += .012; p.x += Math.sin(p.ph) * p.sw;
        if (p.y > H + 12) { parts[q] = petal(true); continue; }
        fc.globalAlpha = p.al; fc.fillStyle = '#d8789f';
        fc.beginPath(); fc.ellipse(p.x, p.y, p.r, p.r * .85, 0, 0, 6.28); fc.fill();
      } else {
        p.x += p.vx; p.y += p.vy; p.vx *= .965; p.vy = p.vy * .965 + .05; p.rot += p.vr; p.life -= p.d;
        if (p.life <= 0) { parts.splice(q, 1); continue; }
        fc.save(); fc.translate(p.x, p.y); fc.rotate(p.rot); fc.globalAlpha = Math.min(1, p.life * 1.5) * .85; fc.fillStyle = '#d9a95c';
        fc.beginPath(); fc.ellipse(0, 0, p.l, p.l * .38, 0, 0, 6.28); fc.fill(); fc.restore();
      }
    }
    fc.globalAlpha = 1;
    if (!reduce) requestAnimationFrame(frame);
  }
  frame();

  /* ---------- open invitation ---------- */
  var audio = null, soundBtn = $('#soundBtn'), soundLabel = soundBtn.querySelector('span'), wantSound = true, fade = null, canFade = false;
  function setLabel(on) { soundLabel.textContent = on ? 'Sound on' : 'Sound off'; soundBtn.setAttribute('aria-pressed', String(on)); }
  function stopFade() { clearInterval(fade); fade = null; }
  /* iOS ignores audio.volume (it is always 1), so only fade where volume can really be set */
  function fadeTo(v, done) {
    stopFade();
    if (!canFade) { if (done) done(); return; }
    var guard = Date.now();
    fade = setInterval(function () {
      var d = v - audio.volume;
      if (Math.abs(d) < .05 || Date.now() - guard > 1500) { audio.volume = v; stopFade(); if (done) done(); }
      else audio.volume = Math.max(0, Math.min(1, audio.volume + (d > 0 ? .05 : -.05)));
    }, 60);
  }
  function playMusic() {
    stopFade();
    if (canFade) audio.volume = 0;
    var p = audio.play();
    if (p && p.then) p.then(function () { if (wantSound) fadeTo(.6); }).catch(function () { wantSound = false; setLabel(false); });
    else fadeTo(.6);
  }
  function stopMusic() {
    fadeTo(0, function () { if (!wantSound) audio.pause(); });
  }
  function toggleSound(e) {
    if (e) e.preventDefault();
    wantSound = !wantSound;
    setLabel(wantSound);
    if (wantSound) playMusic(); else stopMusic();
  }
  if (C.music) {
    audio = new Audio(C.music); audio.loop = true; audio.preload = 'auto'; audio.setAttribute('playsinline', '');
    try { audio.volume = .5; canFade = Math.abs(audio.volume - .5) < .01; } catch (err) { canFade = false; }
    soundBtn.addEventListener('click', toggleSound);
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) audio.pause();
      else if (wantSound && document.body.classList.contains('opened')) audio.play().catch(function () {});
    });
    /* keep the button in step if the OS pauses or resumes the audio (calls, headphones, lock screen) */
    audio.addEventListener('pause', function () { if (wantSound && !document.hidden && document.body.classList.contains('opened') && !audio.ended) { wantSound = false; setLabel(false); } });
    audio.addEventListener('play', function () { if (!wantSound && document.body.classList.contains('opened')) { wantSound = true; setLabel(true); } });
  }
  $('#openBtn').addEventListener('click', function () {
    var sp = $('#splash');
    if (sp.classList.contains('opening')) return;
    sp.classList.add('opening');
    if (!reduce) burst();
    if (audio) { soundBtn.hidden = false; wantSound = true; setLabel(true); playMusic(); }
    setTimeout(function () { document.body.classList.remove('locked'); document.body.classList.add('opened'); sp.classList.add('gone'); }, 900);
    setTimeout(function () { sp.style.display = 'none'; }, 2400);
  });
  if (location.hash === '#open') $('#openBtn').click();
})();
