(function () {
  'use strict';
  const T = window.TRIP;
  const SLOT = 30;          // 30분 단위
  const SLOT_PX = 32;       // 30분 칸 높이(px)
  const TYPE = {
    airport: { label: '공항', color: 'var(--flight)', hex: '#4a78c2' },
    stay: { label: '숙소', color: 'var(--stay)', hex: '#8a63c9' },
    sight: { label: '관광지', color: 'var(--sight)', hex: '#3f9a6e' },
    food: { label: '식당', color: 'var(--meal)', hex: '#d98a2b' },
    move: { label: '교통', color: 'var(--move)', hex: '#8a8f98' }
  };
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const minute = s => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };
  const clock = n => `${String(Math.floor(n / 60)).padStart(2, '0')}:${String(n % 60).padStart(2, '0')}`;
  const placeById = Object.fromEntries(T.places.map(p => [p.id, p]));
  const mapsUrl = p => p.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.query || p.name)}`;

  /* ---------- 히어로 날짜 ---------- */
  $('#hero-days').innerHTML = T.days.map(d => {
    const items = T.schedule.filter(e => e.date === d.date && e.kind !== 'meal').map(e => e.title.replace(/\s*\(.*?\)/g, ''));
    const summary = [...new Set(items)].slice(0, 2).join(' · ') || '일정 미정';
    return `<div class="hero-day"><strong>${d.label}<small>${d.weekday}</small></strong><span>${esc(d.subtitle)} — ${esc(summary)}</span></div>`;
  }).join('');

  /* ---------- 세부 일정 카드 ---------- */
  let filter = 'all';
  function renderPlaces() {
    const list = T.places.filter(p => filter === 'all' || p.type === filter);
    $('#place-grid').innerHTML = list.length ? list.map(p => {
      const t = TYPE[p.type] || TYPE.move;
      return `<article class="place-card" data-place="${esc(p.id)}">
        <span class="place-type" style="color:${t.color}">${t.label}</span>
        <h3>${esc(p.name)}${p.tbd ? '<span class="tbd">미정</span>' : ''}</h3>
        ${p.note ? `<p>${esc(p.note)}</p>` : ''}
        <div class="place-actions"><button type="button" data-go="${esc(p.id)}">지도에서 보기 ↓</button><a href="${esc(mapsUrl(p))}" target="_blank" rel="noopener">구글 지도 ↗</a></div>
      </article>`;
    }).join('') : '<div class="empty">아직 등록된 장소가 없어요. data.js의 places에 추가해 주세요.</div>';
  }
  document.querySelectorAll('.place-filters button').forEach(b => b.addEventListener('click', () => {
    filter = b.dataset.type;
    document.querySelectorAll('.place-filters button').forEach(x => { x.classList.toggle('active', x === b); x.setAttribute('aria-pressed', x === b); });
    renderPlaces();
  }));
  renderPlaces();

  /* ---------- 타임테이블 ---------- */
  const start = minute(T.dayStart), end = minute(T.dayEnd);
  const slots = (end - start) / SLOT;
  const bodyH = slots * SLOT_PX;
  const cal = $('#calendar');
  cal.style.setProperty('--slot', SLOT_PX + 'px');
  let html = `<div class="time-column"><div class="day-head"></div><div class="day-body" style="height:${bodyH}px;border-left:0;background:none">`;
  for (let i = 0; i <= slots; i++) {
    const t = start + i * SLOT;
    if (i === 0) continue;
    html += `<span class="time-label${t % 60 ? ' half' : ''}" style="top:${i * SLOT_PX}px">${clock(t)}</span>`;
  }
  html += '</div></div>';
  T.days.forEach((d, idx) => {
    html += `<div class="day-column${idx === 0 ? ' selected' : ''}" data-date="${d.date}"><div class="day-head"><strong>${d.label} (${d.weekday})</strong>${esc(d.subtitle)}</div><div class="day-body" style="height:${bodyH}px">`;
    T.schedule.filter(e => e.date === d.date).forEach(e => {
      const from = Math.max(minute(e.start), start), to = Math.min(minute(e.end), end);
      if (to <= from) return;
      const top = (from - start) / SLOT * SLOT_PX, h = (to - from) / SLOT * SLOT_PX - 3;
      const place = e.place && placeById[e.place];
      const short = to - from <= SLOT;
      html += `<button type="button" class="event ${esc(e.kind || 'free')}${place ? ' has-place' : ''}${short ? ' short' : ''}" style="top:${top + 1}px;height:${h}px" ${place ? `data-go="${esc(place.id)}" title="${esc(place.name)} — 지도에서 보기"` : 'tabindex="-1"'}>`
        + `${place ? '<span class="pin">📍</span>' : ''}<small>${e.start}–${e.end}</small><strong>${esc(e.title)}</strong></button>`;
    });
    html += '</div></div>';
  });
  cal.innerHTML = html;
  $('#day-tabs').innerHTML = T.days.map((d, i) => `<button type="button" data-day="${d.date}" class="${i === 0 ? 'active' : ''}" aria-pressed="${i === 0}">${d.label}</button>`).join('');
  $('#day-tabs').addEventListener('click', ev => {
    const b = ev.target.closest('button'); if (!b) return;
    document.querySelectorAll('#day-tabs button').forEach(x => { x.classList.toggle('active', x === b); x.setAttribute('aria-pressed', x === b); });
    document.querySelectorAll('.day-column').forEach(c => c.classList.toggle('selected', c.dataset.date === b.dataset.day));
  });

  /* ---------- 지도 ---------- */
  $('#map-list').innerHTML = T.places.map(p => {
    const t = TYPE[p.type] || TYPE.move;
    return `<button type="button" class="map-item" data-go="${esc(p.id)}"><i style="background:${t.hex}"></i><span>${esc(p.name)}${p.tbd ? '<span class="tbd">미정</span>' : ''}<small>${t.label}${p.note ? ' · ' + esc(p.note) : ''}</small></span></button>`;
  }).join('');

  let map = null;
  const markers = {};
  function initMap() {
    if (!window.L) { $('#map').innerHTML = '<p style="padding:30px;color:#6b6b70">지도를 불러오지 못했어요. 새로고침해 주세요.</p>'; return; }
    map = L.map('map', { scrollWheelZoom: false, zoomControl: true });
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      maxZoom: 19, subdomains: 'abcd',
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
    }).addTo(map);
    const pts = [];
    T.places.forEach(p => {
      if (typeof p.lat !== 'number' || typeof p.lng !== 'number') return;
      const t = TYPE[p.type] || TYPE.move;
      const icon = L.divIcon({ className: '', html: `<div class="marker-dot${p.tbd ? ' dashed' : ''}" style="background:${t.hex}"></div>`, iconSize: [18, 18], iconAnchor: [9, 9], popupAnchor: [0, -10] });
      const m = L.marker([p.lat, p.lng], { icon, title: p.name }).addTo(map)
        .bindPopup(`<strong>${esc(p.name)}</strong>${p.tbd ? ' <span class="tbd">미정</span>' : ''}<br>${esc(t.label)}${p.note ? ' · ' + esc(p.note) : ''}<br><a href="${esc(mapsUrl(p))}" target="_blank" rel="noopener">구글 지도에서 열기 ↗</a>`);
      m.on('click', () => highlight(p.id));
      markers[p.id] = m;
      pts.push([p.lat, p.lng]);
    });
    if (pts.length) map.fitBounds(pts, { padding: [40, 40] });
    else map.setView([34.85, 135.6], 9);
    map.on('click', () => map.scrollWheelZoom.enable());
  }

  function highlight(id) {
    document.querySelectorAll('[data-place],.map-item').forEach(el => el.classList.toggle('active', (el.dataset.place || el.dataset.go) === id));
    const p = placeById[id];
    if (p) $('#gmaps-open').href = mapsUrl(p);
  }

  function goTo(id) {
    const p = placeById[id];
    if (!p || !map || !markers[id]) return;
    highlight(id);
    const sec = $('#map-section');
    const rect = $('#map').getBoundingClientRect();
    const visible = rect.top >= 0 && rect.bottom <= window.innerHeight;
    if (!visible) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setTimeout(() => {
      map.invalidateSize();
      const zoom = p.type === 'airport' ? 12 : 15;
      if (reduce) map.setView([p.lat, p.lng], zoom);
      else map.flyTo([p.lat, p.lng], zoom, { duration: 1.6 });
      map.once('moveend', () => markers[id].openPopup());
    }, visible ? 0 : 450);
  }

  document.addEventListener('click', ev => {
    const el = ev.target.closest('[data-go]');
    if (el) goTo(el.dataset.go);
  });

  if (document.readyState === 'complete') initMap(); else window.addEventListener('load', initMap);
})();
