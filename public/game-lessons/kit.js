/* Murly lesson kit для ігрових уроків.
   - плашки Murly (верхня смужка, мітка на кожному завданні, підвал);
   - відповіді й нотатки бачить тільки вчитель (вхід у Murly), нотатки українською або російською;
   - пульт учителя в окремому вікні: учень бачить лише вкладку з уроком під час демонстрації екрана;
   - «Зупинилися тут» для конкретного учня (зберігається в його матеріалах);
   - «Задати домашкою» будь-яке завдання з уроку або всю домашку уроку.
   Налаштування уроку: window.MURLY_LESSON = { id, title, hw: { sectionId: [{ type, instruction, text }] }, homework: [sectionId, ...] } */
(function () {
  'use strict';
  const C = window.MURLY_LESSON || {};
  const ID = C.id || (location.pathname.split('/').pop() || 'lesson').replace(/\.html$/, '');
  const TITLE = C.title || ((document.querySelector('h1') || {}).textContent || 'Murly lesson').trim();
  const HW = C.hw || {};
  const HOME = C.homework || [];
  const host = location.hostname;
  const ON_SITE = /(^|\.)murly\.com\.ua$/.test(host) || /\.vercel\.app$/.test(host);
  const qs = new URLSearchParams(location.search);
  const PULT = qs.has('pult');
  const ch = 'BroadcastChannel' in window ? new BroadcastChannel('murly-lk-' + ID) : null;
  const ls = { get: (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* */ } } };
  const cookieLang = (document.cookie.match(/(?:^|; )murly_lang=(\w+)/) || [])[1];
  // урок може задати мову перекладів за замовчуванням (window.MURLY_LANG), напр. уроки Міші російською
  let LANG = window.MURLY_LANG === 'ru' || window.MURLY_LANG === 'uk' ? window.MURLY_LANG : (cookieLang === 'ru' || cookieLang === 'uk' ? cookieLang : (ls.get('murly:tlang') || 'uk'));
  const T = (uk, ru) => (LANG === 'ru' ? ru : uk);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const uid = () => (crypto.randomUUID ? crypto.randomUUID() : 'x' + Date.now() + Math.random().toString(16).slice(2));
  const LOGO = '<img class="mk-logo" src="/favicon.svg" alt="" onerror="this.style.display=\'none\'">';
  const IC = {
    flag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5"/></svg>',
    hw: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/></svg>',
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
    screen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="1"/><path d="M8 20h8M12 16v4"/></svg>',
  };

  // ---------- розділи уроку ----------
  const SECS = [...document.querySelectorAll('.wrap > section[id]')].filter((s) => !s.classList.contains('sm-end'));
  const secTitle = (s) => { const h = s.querySelector('h2'); if (!h) return s.id; const c = h.cloneNode(true); c.querySelectorAll('.tag,.lk-mode,.lk-n,.mk-tools,.mk-mark').forEach((x) => x.remove()); return c.textContent.replace(/\s+/g, ' ').trim(); };
  const secNum = (s, i) => { const n = s.querySelector('.lk-n'); return n ? n.textContent.trim() : String(i + 1); };
  const INFO = SECS.map((s, i) => ({ id: s.id, n: secNum(s, i), title: secTitle(s), min: +(s.dataset.min || 0), el: s }));
  const info = (id) => INFO.find((x) => x.id === id);

  // Відповіді для пульта: нотатки «Відповіді: …» стають блоком відповідей (кнопка «Показати відповіді учню» теж працює);
  // якщо в розділі є завдання, а відповідей немає, збираємо їх із самих завдань (data-a)
  (function answerKeys() {
    const isAns = (t) => /^(Відповіді|Відповідь|Ответы|Ответ|Answers?|Key)\s*:/i.test(t);
    INFO.forEach((sx) => {
      sx.el.querySelectorAll('p.lk-tnote').forEach((p) => {
        const t = p.textContent.replace(/\s+/g, ' ').trim(); if (!isAns(t)) return;
        p.className = 'lk-ans'; p.removeAttribute('data-ru'); p.textContent = 'Answers: ' + t.replace(/^[^:]*:\s*/, '');
      });
      if (sx.el.querySelector('.lk-ans')) return;
      const vals = [...sx.el.querySelectorAll('.ch[data-a], .ty[data-a], [data-a]')].filter((el, i, a) => a.indexOf(el) === i && !el.closest('.lk-ans, .mk-tools'))
        .map((el) => String(el.dataset.a || '').split('|')[0].replace(/[\[\]{}]/g, '').trim()).filter((v) => v && v.length < 160);
      if (!vals.length) return;
      const p = document.createElement('p'); p.className = 'lk-ans mk-auto';
      p.textContent = 'Answers: ' + vals.map((v, i) => `${i + 1}) ${v}`).join(' · ');
      sx.el.appendChild(p);
    });
  })();

  // Домашка з уроку = ВСІ вправи розділу, зібрані прямо зі сторінки (а не лише кілька прикладів з налаштувань)
  (function autoHW() {
    const txt = (el) => { if (!el) return ''; const c = el.cloneNode(true); c.querySelectorAll('[data-tr-uk]').forEach((x) => { x.textContent = x.getAttribute(LANG === 'ru' ? 'data-tr-ru' : 'data-tr-uk') || x.textContent; }); return c.textContent.replace(/\s+/g, ' ').trim(); };
    const clean = (x) => String(x).replace(/[\[\]{}]/g, '').trim();
    INFO.forEach((sx) => {
      const out = []; let cur = null; let head = '';
      const push = (type, line) => { if (!cur || cur.type !== type || cur.head !== head) { cur = { type, head, lines: [] }; out.push(cur); } cur.lines.push(line); };
      sx.el.querySelectorAll('h3.lk-sub, .ty, .ch, textarea, [data-mt]').forEach((el) => {
        if (el.matches('h3.lk-sub')) { head = txt(el).replace(/\(\d+\)\s*$/, '').trim(); return; }
        if (el.matches('[data-mt]')) {
          let pairs = []; try { pairs = JSON.parse(el.dataset.pairs || el.getAttribute('data-pairs-' + LANG) || el.getAttribute('data-pairs-uk') || '[]'); } catch (e) { pairs = []; }
          pairs.filter((p) => p && p[0] && p[1]).forEach((p) => push('match', `${clean(p[0])} = ${clean(p[1])}`));
          return;
        }
        if (el.matches('.ty')) {
          const alts = String(el.dataset.a || '').split('|').map(clean).filter((x) => x && !x.startsWith("'") && !x.includes('/'));
          if (!alts.length) return;
          const sp = [...el.children].find((c) => c.tagName === 'SPAN' && !c.classList.contains('n'));
          const pr = txt(sp); const n = (pr.match(/_{3,}/g) || []).length;
          push('gap', n === 1 ? pr.replace(/_{3,}/, '[' + alts.join('/') + ']') : `${pr.replace(/_{3,}/g, '( )')} → [${alts.join('/')}]`);
          return;
        }
        if (el.matches('.ch')) {
          const right = clean(el.dataset.a || ''); const opts = [...el.querySelectorAll('.o button')].map((b) => clean(b.textContent)).filter(Boolean);
          if (!right || !opts.includes(right)) return;
          const all = [right, ...opts.filter((o) => o !== right)].join('|'); const st = txt(el.querySelector('.s'));
          if ((st.match(/_{3,}/g) || []).length === 2 && right.includes(' / ')) { const ord = [right, ...opts.filter((o) => o !== right)].map((o) => o.split(' / ')); push('choice', st.replace(/_{3,}/, '{' + ord.map((o) => o[0]).join('|') + '}').replace(/_{3,}/, '{' + ord.map((o) => o[1] || '').join('|') + '}')); return; }
          push('choice', /_{3,}/.test(st) ? st.replace(/_{3,}/, '{' + all + '}').replace(/_{3,}/g, '( )') : `${st} {${all}}`);
          return;
        }
        if (el.matches('textarea')) {
          const box = el.closest('.hwc') || el.parentElement; const h = box && box.querySelector('h3'); const pEl = box && box.querySelector('p');
          out.push({ type: 'open', head: [h && txt(h), pEl && txt(pEl)].filter(Boolean).join('. '), lines: ['Write your answer here.'] }); cur = null;
        }
      });
      if (!out.length) return;
      const auto = out.map((b) => ({ type: b.type, instruction: b.head || (b.type === 'choice' ? 'Choose the correct option.' : b.type === 'open' ? 'Write your answer.' : b.type === 'match' ? 'Match the pairs.' : 'Fill in the gaps.'), text: b.lines.join('\n') }));
      const autoN = auto.reduce((n, b) => n + b.text.split('\n').length, 0);
      const cfg = HW[sx.id] || []; const cfgN = cfg.reduce((n, b) => n + String(b.text || '').split('\n').filter((x) => x.trim()).length, 0);
      if (autoN >= cfgN) HW[sx.id] = auto.concat(cfg.filter((b) => b.type !== 'gap' && b.type !== 'choice' && !auto.some((a) => a.type === b.type)));
    });
  })();
  const lessonUrl = (id) => `${location.origin}/game-lessons/${ID}.html${id ? '#' + id : ''}`;

  // ---------- нотатки українською / російською ----------
  function applyLang() {
    document.querySelectorAll('.lk-tnote[data-ru], details.teacher [data-ru]').forEach((p) => { if (!p.dataset.uk) p.dataset.uk = p.innerHTML; p.innerHTML = LANG === 'ru' ? p.dataset.ru : p.dataset.uk; });
    // переклади слів у самому уроці (картки, таблиці, match): <span data-tr-ru="...">укр</span>
    document.querySelectorAll('[data-tr-ru]').forEach((p) => { if (p.dataset.trUk === undefined) p.dataset.trUk = p.innerHTML; p.innerHTML = LANG === 'ru' ? p.dataset.trRu : p.dataset.trUk; });
    document.querySelectorAll('[data-mk-lang]').forEach((b) => b.classList.toggle('on', b.dataset.mkLang === LANG));
  }
  // підказки, які є лише українською: у російській версії перекладаємо через DeepL (лише вчителю на сайті), кешуємо в браузері
  let trBusy = false;
  async function autoRu() {
    if (LANG !== 'ru' || !ON_SITE || trBusy) return; trBusy = true;
    const list = [...document.querySelectorAll('.lk-tnote[data-ru]')].filter((p) => p.dataset.ru === p.dataset.uk || p.getAttribute('data-ru') === (p.dataset.uk || ''));
    for (const p of list) {
      const src = p.dataset.uk || p.innerHTML;
      // нотатка вже російською (є ы/э/ъ/ё і немає і/ї/є/ґ): не перекладаємо, інакше довгий текст обрізався
      const txt = src.replace(/<[^>]+>/g, '');
      if (/[ыэъё]/i.test(txt) && !/[іїєґ]/i.test(txt)) continue;
      const key = 'murly:ru2:' + src.length + ':' + src.slice(0, 60);
      let ru = ls.get(key);
      if (!ru) {
        const plain = src.replace(/<br\s*\/?>/g, '\n').replace(/<(\/?)(b|i|strong|em)>/g, '[[$1$2]]').replace(/<[^>]+>/g, '');
        // довгий текст перекладаємо частинами по реченнях (до 1400 символів), щоб нічого не загубилося
        const parts = []; let cur = '';
        for (const sn of plain.split(/(?<=[.!?…])\s+/)) { if (cur && (cur + ' ' + sn).length > 1400) { parts.push(cur); cur = sn; } else cur = cur ? cur + ' ' + sn : sn; }
        if (cur) parts.push(cur);
        const out = []; let fail = false;
        for (const part of parts) {
          try { const r = await fetch('/api/translate?src=uk&to=ru&q=' + encodeURIComponent(part.slice(0, 1500)), { credentials: 'same-origin' }); if (!r.ok) { fail = true; break; } const j = await r.json(); if (!j.text) { fail = true; break; } out.push(j.text); } catch (e) { fail = true; break; }
        }
        if (fail) break;
        ru = out.join(' ').replace(/\[\[(\/?)(b|i|strong|em)\]\]/g, '<$1$2>').replace(/\n/g, '<br>'); ls.set(key, ru);
      }
      if (ru) { p.dataset.ru = ru; if (LANG === 'ru') p.innerHTML = ru; }
    }
    trBusy = false;
  }
  function setLang(l, fromCh) { LANG = l; ls.set('murly:tlang', l); try { document.cookie = 'murly_lang=' + l + '; path=/; max-age=31536000; samesite=lax'; } catch (e) { /* */ } applyLang(); if (PULT) autoRu().then(() => renderPult()); else autoRu(); if (!fromCh && ch) ch.postMessage({ t: 'lang', l }); if (PULT) renderPult(); else renderBanner(); }
  const langSw = () => `<span class="mk-lang"><button type="button" data-mk-lang="uk">УКР</button><button type="button" data-mk-lang="ru">РУС</button></span>`;
  const bindLang = (root) => root.querySelectorAll('[data-mk-lang]').forEach((b) => (b.onclick = () => setLang(b.dataset.mkLang)));


  // Sentry: помилки в уроках-іграх (без персональних даних)
  try { if (!window.Sentry && !document.querySelector('script[data-sentry]')) { window.sentryOnLoad = function () { Sentry.init({ environment: location.hostname === 'murly.com.ua' ? 'production' : 'preview', tracesSampleRate: 0, sendDefaultPii: false, ignoreErrors: ['ResizeObserver loop', 'NotAllowedError', 'AbortError', 'Failed to fetch'] }); }; const sc = document.createElement('script'); sc.src = 'https://js-de.sentry-cdn.com/ab16a8689135769db5b55f83469560fd.min.js'; sc.crossOrigin = 'anonymous'; sc.async = true; sc.dataset.sentry = '1'; document.head.appendChild(sc); } } catch (e) { /* */ }
  // ---------- звук: можна вимкнути озвучку й ефекти ----------
  let MUTED = ls.get('murly:mute') === '1';
  let LIVE = false;
  const ttsLink = (t) => '/api/tts?q=2&v=narrator&t=' + encodeURIComponent(String(t).slice(0, 1500));
  // Учитель відкрив урок: заздалегідь готуємо озвучку всіх фраз, щоб учні чули живий голос одразу
  function warmVoices() {
    try {
      const key = 'murly:warm:' + location.pathname; if (ls.get(key) === '3') return;
      const set = new Set();
      document.querySelectorAll('[data-say]').forEach((e) => e.dataset.say && set.add(e.dataset.say));
      document.querySelectorAll('[data-script]').forEach((e) => e.textContent.trim() && set.add(e.textContent.trim()));
      const list = [...set].filter((t) => t.length < 1500).slice(0, 150);
      let i = 0; const next = () => { if (i >= list.length) { ls.set(key, '3'); return; } const t = list[i++]; fetch(ttsLink(t)).then((r) => { try { r.body && r.body.cancel(); } catch (e) { /* */ } }).catch(() => {}).finally(() => setTimeout(next, 250)); };
      setTimeout(next, 3000);
    } catch (e) { /* */ }
  }
  (function patchSound() {
    try {
      const ss = window.speechSynthesis;
      if (ss && !PULT) {
        // Живий голос Murly (MP3 з кешу /api/tts) замість голосу браузера; якщо його немає, говорить браузер
        const orig = ss.speak.bind(ss), origCancel = ss.cancel.bind(ss);
        let cur = null;
        fetch('/api/tts?check=1').then((r) => r.json()).then((j) => { LIVE = !!j.ok; }).catch(() => { LIVE = false; });
        ss.cancel = function () { if (cur) { cur.onended = null; cur.onerror = null; cur.pause(); cur = null; } return origCancel(); };
        ss.speak = function (u) {
          if (MUTED) return;
          const text = (u && u.text) || '';
          if (!LIVE || !text || text.length > 1500 || (u.lang && !/^en/i.test(u.lang))) return orig(u);
          if (cur) { cur.onended = null; cur.onerror = null; cur.pause(); }
          const a = new Audio(ttsLink(text)); a.playbackRate = u.rate && u.rate < 0.85 ? 0.8 : 1; cur = a;
          let fell = false;
          const fb = () => { if (fell) return; fell = true; if (cur === a) cur = null; orig(u); };
          a.onended = () => { if (cur === a) cur = null; try { u.onend && u.onend(new Event('end')); } catch (e) { /* */ } };
          a.onerror = fb;
          const p = a.play(); if (p && p.catch) p.catch(fb);
        };
      }
      ['OscillatorNode', 'AudioBufferSourceNode'].forEach((n) => { const P = window[n] && window[n].prototype; if (P && P.start) { const o = P.start; P.start = function () { if (MUTED) return; return o.apply(this, arguments); }; } });
      const mp = HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play = function () { if (MUTED && !(this instanceof HTMLVideoElement)) return Promise.resolve(); return mp.apply(this, arguments); };
    } catch (e) { /* */ }
  })();
  const SND_ON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg>';
  const SND_OFF = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M17 9l5 6M22 9l-5 6"/></svg>';
  function soundBtn() {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'mk-snd';
    const paint = () => { b.innerHTML = (MUTED ? SND_OFF : SND_ON) + ' ' + (MUTED ? T('Звук вимкнено', 'Звук выключен') : T('Звук увімкнено', 'Звук включён')); b.classList.toggle('off', MUTED); };
    b.onclick = () => { MUTED = !MUTED; ls.set('murly:mute', MUTED ? '1' : '0'); if (MUTED) { try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch (e) { /* */ } document.querySelectorAll('audio').forEach((a) => a.pause()); } paint(); };
    paint(); return b;
  }

  // ---------- слово у словник: виділи слово або фразу на сторінці ----------
  let addBtn = null;
  function wordPicker() {
    addBtn = document.createElement('button'); addBtn.type = 'button'; addBtn.className = 'mk-addword'; addBtn.hidden = true;
    addBtn.textContent = T('+ У словник', '+ В словарь');
    document.body.appendChild(addBtn);
    let picked = '';
    document.addEventListener('selectionchange', () => {
      const sel = window.getSelection(); const txt = sel ? String(sel).trim().replace(/\s+/g, ' ') : '';
      if (!txt || txt.length > 60 || !/[a-z]/i.test(txt) || !sel.rangeCount) { setTimeout(() => { if (!String(window.getSelection() || '').trim()) addBtn.hidden = true; }, 150); return; }
      picked = txt; const r = sel.getRangeAt(0).getBoundingClientRect();
      addBtn.textContent = T('+ У словник', '+ В словарь'); addBtn.style.top = (window.scrollY + r.bottom + 6) + 'px'; addBtn.style.left = (window.scrollX + r.left) + 'px'; addBtn.hidden = false;
    });
    addBtn.addEventListener('mousedown', (e) => e.preventDefault());
    addBtn.onclick = async () => {
      const en = picked; if (!en) return;
      const uk = prompt(T(`Переклад для «${en}»:`, `Перевод для «${en}»:`), '');
      if (uk === null) return;
      if (!uk.trim()) { toastMk(T('Додайте переклад, щоб зберегти слово.', 'Добавьте перевод, чтобы сохранить слово.')); return; }
      let ok = false;
      try {
        if (document.body.classList.contains('mk-teacher')) {
          const st = student();
          if (!st || SID === 'local') { toastMk(T('Спочатку оберіть учня вгорі.', 'Сначала выберите ученика вверху.')); return; }
          ok = await api('addWord', { id: uid(), studentId: st.id, en, uk: uk.trim(), example: null, at: new Date().toISOString() });
          if (ok) toastMk(T(`«${en}» додано у словник: ${esc(st.name)}`, `«${en}» добавлено в словарь: ${esc(st.name)}`));
        } else {
          const r = await fetch('/api/student', { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ op: 'addWord', en, uk: uk.trim() }) });
          ok = r.ok;
          if (r.status === 401) { toastMk(T('Увійдіть у кабінет учня, щоб зберігати слова.', 'Войдите в кабинет ученика, чтобы сохранять слова.')); return; }
          if (ok) toastMk(T(`«${en}» додано у твій словник`, `«${en}» добавлено в твой словарь`));
        }
      } catch (e) { ok = false; }
      if (!ok) toastMk(T('Не вийшло зберегти, спробуйте ще раз.', 'Не получилось сохранить, попробуйте ещё раз.'));
      addBtn.hidden = true; try { window.getSelection().removeAllRanges(); } catch (e) { /* */ }
    };
  }

  // ---------- картки слів: кнопка «+ у словник» (учитель обирає учня, учень додає собі) ----------
  // варіанти в «обери слово»: правильний не завжди першим (True / False не чіпаємо)
  function mixChoices() {
    document.querySelectorAll('.ch .o').forEach((o, k) => {
      const bs = [...o.querySelectorAll('button')];
      if (bs.length < 3 && bs.every((b) => /^(true|false)$/i.test(b.textContent.trim()))) return;
      if (o.dataset.mixed) return; o.dataset.mixed = '1';
      const r = (k * 2 + 1) % bs.length;
      bs.slice(r).concat(bs.slice(0, r)).forEach((b) => o.appendChild(b));
    });
  }
  try { mixChoices(); } catch (e) { /* */ }

  function vocabAdd() {
    const cards = [...document.querySelectorAll('.voc > div, .idi > div, [data-word]')].filter((c) => c.querySelector('b'));
    if (!cards.length) return;
    const teacher = document.body.classList.contains('mk-teacher');
    let pop = null;
    const close = () => { if (pop) { pop.remove(); pop = null; } };
    document.addEventListener('click', (e) => { if (pop && !pop.contains(e.target) && !e.target.closest('.mk-vadd') && !e.target.closest('.mk-vall')) close(); });
    const save = async (c, sid, btn, quiet) => {
      const en = c.querySelector('b').textContent.trim(); const tr = (c.querySelector('span') || {}).textContent || ''; const ex = (c.querySelector('em') || {}).textContent || '';
      if (!tr.trim()) { toastMk(T('У картки немає перекладу.', 'У карточки нет перевода.')); return; }
      let ok = false;
      try {
        if (teacher) ok = await api('addWord', { id: uid(), studentId: sid, en, uk: tr.trim(), example: ex.trim() || null, at: new Date().toISOString() });
        else { const r = await fetch('/api/student', { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ op: 'addWord', en, uk: tr.trim(), example: ex.trim() || undefined }) });
          if (r.status === 401) { toastMk(T('Увійдіть у кабінет учня, щоб зберігати слова.', 'Войдите в кабинет ученика, чтобы сохранять слова.')); return; } ok = r.ok; }
      } catch (e) { ok = false; }
      if (quiet) { if (ok && btn) { btn.classList.add('done'); btn.innerHTML = '&#10003;'; } return ok; }
      if (ok) { btn.classList.add('done'); btn.innerHTML = '&#10003;'; const st = teacher && D && D.students.find((x) => x.id === sid);
        toastMk(teacher ? T(`«${en}» додано у словник: ${esc(st ? st.name : '')}`, `«${en}» добавлено в словарь: ${esc(st ? st.name : '')}`) : T(`«${en}» додано у твій словник`, `«${en}» добавлено в твой словарь`)); }
      else toastMk(T('Не вийшло зберегти, спробуйте ще раз.', 'Не получилось сохранить, попробуйте ещё раз.'));
    };
    cards.forEach((c) => {
      if (c.querySelector('.mk-vadd')) return;
      c.style.position = c.style.position || 'relative';
      const b = document.createElement('button'); b.type = 'button'; b.className = 'mk-vadd'; b.innerHTML = '+';
      b.title = T('Додати у словник', 'Добавить в словарь'); b.setAttribute('aria-label', b.title);
      b.onclick = (e) => {
        e.stopPropagation(); close();
        if (!teacher) { save(c, null, b); return; }
        const list = (D && D.students) || [];
        if (!list.length || SID === 'local') { toastMk(T('Додайте учнів у кабінеті, щоб зберігати їм слова.', 'Добавьте учеников в кабинете, чтобы сохранять им слова.')); return; }
        const cur = student();
        pop = document.createElement('div'); pop.className = 'mk-vpop';
        pop.innerHTML = `<b>${T('Додати у словник', 'Добавить в словарь')}</b><select>${list.map((x) => `<option value="${esc(x.id)}"${cur && cur.id === x.id ? ' selected' : ''}>${esc(x.name)}</option>`).join('')}</select><button type="button">${T('Додати', 'Добавить')}</button>`;
        pop.addEventListener('click', (ev) => ev.stopPropagation());
        pop.querySelector('button').onclick = () => { const sid = pop.querySelector('select').value; close(); save(c, sid, b); };
        c.appendChild(pop);
      };
      c.appendChild(b);
    });
    // кнопка «усі слова в словник» над кожним блоком слів
    document.querySelectorAll('.voc, .idi').forEach((v) => {
      if (v.previousElementSibling && v.previousElementSibling.classList.contains('mk-vall')) return;
      const own = [...v.children].filter((c) => c.querySelector('b'));
      if (own.length < 2) return;
      const wrap = document.createElement('div'); wrap.className = 'mk-vall';
      const btn = document.createElement('button'); btn.type = 'button';
      btn.textContent = T(`+ Усі слова в словник (${own.length})`, `+ Все слова в словарь (${own.length})`);
      const run = async (sid) => {
        btn.disabled = true; let n = 0;
        for (const c of own) { const b1 = c.querySelector('.mk-vadd'); if (await save(c, sid, b1, true)) n++; }
        btn.disabled = false;
        const st = teacher && D && D.students.find((x) => x.id === sid);
        toastMk(n ? (teacher ? T(`Додано ${n} слів у словник: ${esc(st ? st.name : '')}`, `Добавлено ${n} слов в словарь: ${esc(st ? st.name : '')}`) : T(`Додано ${n} слів у твій словник`, `Добавлено ${n} слов в твой словарь`)) : T('Не вийшло зберегти, спробуйте ще раз.', 'Не получилось сохранить, попробуйте ещё раз.'));
      };
      btn.onclick = (e) => {
        e.stopPropagation(); close();
        if (!teacher) { run(null); return; }
        const list = (D && D.students) || [];
        if (!list.length || SID === 'local') { toastMk(T('Додайте учнів у кабінеті, щоб зберігати їм слова.', 'Добавьте учеников в кабинете, чтобы сохранять им слова.')); return; }
        const cur = student();
        pop = document.createElement('div'); pop.className = 'mk-vpop';
        pop.innerHTML = `<b>${T('Усі слова в словник', 'Все слова в словарь')}</b><select>${list.map((x) => `<option value="${esc(x.id)}"${cur && cur.id === x.id ? ' selected' : ''}>${esc(x.name)}</option>`).join('')}</select><button type="button">${T('Додати', 'Добавить')}</button>`;
        pop.addEventListener('click', (ev) => ev.stopPropagation());
        pop.querySelector('button').onclick = () => { const sid = pop.querySelector('select').value; close(); run(sid); };
        wrap.appendChild(pop);
      };
      wrap.appendChild(btn); v.before(wrap);
    });
  }

  // ---------- плашки Murly ----------
  function brand() {
    const bar = document.createElement('div'); bar.className = 'mk-bar';
    bar.innerHTML = `<a href="${ON_SITE ? '/game-lessons' : 'https://murly.com.ua/game-lessons'}">${LOGO}Murly <small>Game lessons</small></a><small>murly.com.ua</small>`;
    bar.appendChild(soundBtn());
    document.body.prepend(bar);
    const foot = document.createElement('div'); foot.className = 'mk-foot';
    foot.innerHTML = `<a href="https://murly.com.ua">${LOGO}Murly · English lessons for kids, teens and adults · murly.com.ua</a>`;
    (document.querySelector('.wrap') || document.body).after(foot);
  }

  // ---------- дані вчителя ----------
  let D = null; // { students, notes }
  function refreshSession() {
    return new Promise((res) => {
      const f = document.createElement('iframe'); f.style.cssText = 'position:absolute;width:1px;height:1px;opacity:0;pointer-events:none;border:0';
      const done = () => { clearTimeout(tm); setTimeout(() => { f.remove(); res(); }, 2500); };
      const tm = setTimeout(done, 8000);
      f.onload = done; f.src = '/about?mk-refresh=1'; document.body.appendChild(f);
    });
  }
  async function load() {
    if (!ON_SITE) return { students: [], notes: [], local: true };
    try {
      let r = await fetch('/api/teacher', { credentials: 'same-origin' });
      // сесія Clerk живе хвилину і оновлюється лише на сторінках сайту: якщо вчитель увійшов, оновлюємо її в прихованому вікні і пробуємо ще раз
      if (r.status === 401 && /(?:^|; )__client_uat=[1-9]/.test(document.cookie)) { await refreshSession(); r = await fetch('/api/teacher', { credentials: 'same-origin' }); }
      if (!r.ok) return null;
      const d = await r.json();
      const students = (d.students || []).filter((s) => !s.archived);
      if (!students.length && !d.teacher) return null; // учень або гість
      return { students, notes: d.notes || [] };
    } catch (e) { return null; }
  }
  const api = (op, p) => fetch('/api/teacher', { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ op, p }) }).then((r) => r.ok);
  let SID = ls.get('murly:lk-student') || '';
  const student = () => (D && D.students.find((s) => s.id === SID)) || null;
  const setStudent = (id, fromCh) => { SID = id; ls.set('murly:lk-student', id); if (!fromCh && ch) ch.postMessage({ t: 'student', id }); if (PULT) renderPult(); else { renderBanner(); markSection(); } };
  const studentSelect = (cls) => D && D.students.length ? `<select class="${cls || ''}" data-mk-student aria-label="${T('Учень', 'Ученик')}"><option value="">${T('Оберіть учня', 'Выберите ученика')}</option>${D.students.map((s) => `<option value="${s.id}"${s.id === SID ? ' selected' : ''}>${esc(s.name)}</option>`).join('')}</select>` : '';

  // ---------- закладка «Зупинилися тут» ----------
  const isMarkNote = (n) => n && Array.isArray(n.files) && n.files.some((f) => f && typeof f.url === 'string' && f.url.indexOf(`/game-lessons/${ID}.html`) >= 0);
  function getMark(sid) {
    if (!sid) return null;
    const n = D && D.notes ? D.notes.filter((x) => x.studentId === sid && isMarkNote(x)).sort((a, b) => (a.at < b.at ? 1 : -1))[0] : null;
    if (n) { const f = n.files.find((x) => x.url.indexOf(`/game-lessons/${ID}.html`) >= 0); const sec = (f.url.split('#')[1] || '').trim(); return { sec, at: n.at, noteId: n.id }; }
    try { return JSON.parse(ls.get(`murly:mark:${ID}:${sid}`) || 'null'); } catch (e) { return null; }
  }
  async function saveMark(sid, secId) {
    const s = info(secId); if (!s) return false;
    const at = new Date().toISOString();
    ls.set(`murly:mark:${ID}:${sid}`, JSON.stringify({ sec: secId, at }));
    if (!ON_SITE || !D || D.local) return true;
    const text = T(`${TITLE}: зупинилися на завданні ${s.n} «${s.title}». Наступного разу продовжимо звідси.`, `${TITLE}: остановились на задании ${s.n} «${s.title}». В следующий раз продолжим отсюда.`);
    const files = [{ url: lessonUrl(secId), name: `${TITLE} · ${s.n}. ${s.title}` }];
    const old = getMark(sid);
    let ok;
    if (old && old.noteId) {
      ok = await api('updateNote', { id: old.noteId, patch: { text, files, at } });
      if (ok) { const n = D.notes.find((x) => x.id === old.noteId); if (n) Object.assign(n, { text, files, at }); }
    } else {
      const id = uid();
      ok = await api('addNote', { id, studentId: sid, text, at, files });
      if (ok) D.notes.unshift({ id, studentId: sid, text, at, files });
    }
    if (ch) ch.postMessage({ t: 'mark', sid });
    return ok;
  }
  const fmtDate = (iso) => { try { return new Date(iso).toLocaleDateString(LANG === 'ru' ? 'ru-RU' : 'uk-UA', { day: 'numeric', month: 'long' }); } catch (e) { return ''; } };

  // ---------- модальні вікна ----------
  function modal(html, bind) {
    const m = document.createElement('div'); m.className = 'mk-modal';
    m.innerHTML = `<div class="mk-modal__box" role="dialog" aria-modal="true">${html}</div>`;
    m.onclick = (e) => { if (e.target === m) m.remove(); };
    document.body.appendChild(m);
    m.querySelectorAll('[data-close]').forEach((b) => (b.onclick = () => m.remove()));
    const onKey = (e) => { if (e.key === 'Escape') { m.remove(); document.removeEventListener('keydown', onKey); } };
    document.addEventListener('keydown', onKey);
    bind(m);
    return m;
  }
  function markModal(secId) {
    const s = info(secId);
    if (!D || (!D.students.length && !D.local)) return;
    if (D.local) { ls.set(`murly:mark:${ID}:local`, JSON.stringify({ sec: secId, at: new Date().toISOString() })); toastMk(T('Закладку збережено на цьому комп’ютері', 'Закладка сохранена на этом компьютере')); return; }
    modal(`<h3>${IC.flag}${T('Зупинилися тут', 'Остановились здесь')}</h3>
      <p>${T('Завдання', 'Задание')} ${esc(s.n)} «${esc(s.title)}»</p>
      <label>${T('З ким займалися', 'С кем занимались')}</label>${studentSelect()}
      <small>${T('Закладка з’явиться в матеріалах учня, а наступного разу урок покаже, звідки продовжити.', 'Закладка появится в материалах ученика, а в следующий раз урок покажет, откуда продолжить.')}</small>
      <div class="mk-msg" role="status"></div>
      <div class="mk-row"><button type="button" data-close>${T('Скасувати', 'Отмена')}</button><button type="button" class="go">${T('Зберегти', 'Сохранить')}</button></div>`, (m) => {
      const sel = m.querySelector('[data-mk-student]'); const msg = m.querySelector('.mk-msg');
      m.querySelector('.go').onclick = async () => {
        const sid = sel.value; if (!sid) { msg.className = 'mk-msg bad'; msg.textContent = T('Оберіть учня', 'Выберите ученика'); return; }
        if (sid !== SID) setStudent(sid);
        const ok = await saveMark(sid, secId);
        msg.className = 'mk-msg ' + (ok ? 'ok' : 'bad');
        msg.textContent = ok ? T('Збережено. Закладка вже в матеріалах учня.', 'Сохранено. Закладка уже в материалах ученика.') : T('Не вийшло зберегти, спробуйте ще раз.', 'Не получилось сохранить, попробуйте ещё раз.');
        if (ok) { if (!PULT) { renderBanner(); markSection(); } else renderPult(); setTimeout(() => m.remove(), 1100); }
      };
    });
  }
  const dueDefault = (n = 3) => { const d = new Date(); d.setDate(d.getDate() + n); d.setHours(20, 0, 0, 0); const p = (x) => String(x).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`; };
  const hwCount = (id) => (HW[id] || []).reduce((n, b) => n + String(b.text || '').split('\n').filter((x) => x.trim()).length, 0);
  function hwModal(preset) {
    if (!D || D.local) { toastMk(T('Задати домашку можна на murly.com.ua, коли ви увійшли як учитель.', 'Задать домашку можно на murly.com.ua, когда вы вошли как учитель.')); return; }
    const ids = INFO.map((x) => x.id).filter((k) => HW[k] && HW[k].length);
    const pre = new Set(preset === 'all' ? HOME : [preset]);
    modal(`<h3>${IC.hw}${T('Задати домашкою', 'Задать домашкой')}</h3>
      ${D.students.length ? `<label>${T('Учень', 'Ученик')}</label>${studentSelect()}` : ''}
      <label>${T('Що задати', 'Что задать')}</label>
      ${ids.map((k) => { const s = info(k); return `<label class="mk-ch"><input type="checkbox" value="${k}"${pre.has(k) ? ' checked' : ''}><span>${esc(s.n)}. ${esc(s.title)} <small>· ${hwCount(k)} ${T('завд.', 'зад.')}</small></span></label>`; }).join('')}
      <label>${T('Здати до', 'Сдать до')}</label>
      <div class="mk-due">${[[1, T('Завтра', 'Завтра')], [3, T('Через 3 дні', 'Через 3 дня')], [7, T('Через тиждень', 'Через неделю')]].map(([d, l]) => `<button type="button" data-due="${d}"${d === 3 ? ' class="on"' : ''}>${l}</button>`).join('')}<button type="button" data-due="x">${T('Інша дата', 'Другая дата')}</button></div>
      <input type="datetime-local" value="${dueDefault(3)}" hidden>
      <label class="mk-ch"><input type="checkbox" data-parent><span>${T('Повідомити батьків у Telegram', 'Сообщить родителям в Telegram')}</span></label>
      <small>${T('Учень отримає завдання в кабінеті з автоперевіркою, а в описі буде посилання на урок.', 'Ученик получит задания в кабинете с автопроверкой, а в описании будет ссылка на урок.')}</small>
      <div class="mk-msg" role="status"></div>
      <div class="mk-row"><button type="button" data-close>${T('Скасувати', 'Отмена')}</button><button type="button" data-link>${T('Посилання без реєстрації', 'Ссылка без регистрации')}</button>${D.students.length ? `<button type="button" class="go">${T('Задати', 'Задать')}</button>` : ''}</div>`, (m) => {
      const msg = m.querySelector('.mk-msg');
      const dueIn = m.querySelector('input[type=datetime-local]');
      m.querySelectorAll('[data-due]').forEach((b) => { b.onclick = () => {
        m.querySelectorAll('[data-due]').forEach((x) => x.classList.toggle('on', x === b));
        if (b.dataset.due === 'x') { dueIn.hidden = false; dueIn.focus(); } else { dueIn.hidden = true; dueIn.value = dueDefault(Number(b.dataset.due)); }
      }; });
      // домашка за посиланням: учень виконує без реєстрації, результат у «Перевірка» → «За посиланням»
      const lk = m.querySelector('[data-link]');
      lk.onclick = async () => {
        const pick = [...m.querySelectorAll('input[type=checkbox][value]')].filter((x) => x.checked).map((x) => x.value);
        if (!pick.length) { msg.className = 'mk-msg bad'; msg.textContent = T('Позначте хоча б одне завдання', 'Отметьте хотя бы одно задание'); return; }
        const ordered = INFO.filter((x) => pick.includes(x.id));
        const itemsText = ordered.flatMap((x) => HW[x.id]).map((b) => ({ type: b.type, instruction: b.instruction, text: b.text }));
        lk.disabled = true;
        const j = await fetch('/api/hw-links', { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ op: 'create', p: { title: TITLE, itemsText } }) }).then((r) => r.json()).catch(() => ({}));
        lk.disabled = false;
        if (!j.url) { msg.className = 'mk-msg bad'; msg.textContent = j.error === 'empty' ? T('Для посилання оберіть завдання, де відповідь можна написати або вибрати.', 'Для ссылки выберите задания, где ответ можно написать или выбрать.') : T('Не вийшло, спробуйте ще раз.', 'Не получилось, попробуйте ещё раз.'); return; }
        let copied = false; try { await navigator.clipboard.writeText(j.url); copied = true; } catch (e) { /* покажемо поле */ }
        msg.className = 'mk-msg ok';
        msg.innerHTML = `${copied ? T('Посилання скопійовано, надішліть його учню.', 'Ссылка скопирована, отправьте её ученику.') : T('Скопіюйте посилання й надішліть учню.', 'Скопируйте ссылку и отправьте ученику.')}<input class="mk-url" readonly value="${esc(j.url)}"><a href="/teacher/review?view=links" target="_blank">${T('Тут будуть результати', 'Здесь будут результаты')}</a>`;
        msg.querySelector('input').onfocus = (e) => e.target.select();
      };
      if (m.querySelector('.go')) m.querySelector('.go').onclick = async () => {
        const sid = m.querySelector('[data-mk-student]').value;
        const pick = [...m.querySelectorAll('input[type=checkbox][value]')].filter((x) => x.checked).map((x) => x.value);
        const dueV = m.querySelector('input[type=datetime-local]').value;
        if (!sid) { msg.className = 'mk-msg bad'; msg.textContent = T('Оберіть учня', 'Выберите ученика'); return; }
        if (!pick.length) { msg.className = 'mk-msg bad'; msg.textContent = T('Позначте хоча б одне завдання', 'Отметьте хотя бы одно задание'); return; }
        if (sid !== SID) setStudent(sid);
        const ordered = INFO.filter((x) => pick.includes(x.id));
        const itemsText = ordered.flatMap((x) => HW[x.id]).map((b) => ({ type: b.type, instruction: b.instruction, text: b.text }));
        const whole = preset === 'all' && pick.length === HOME.length && HOME.every((k) => pick.includes(k));
        const title = (whole ? `${TITLE}: ${T('домашка до уроку', 'домашка к уроку')}` : `${TITLE}: ${ordered.map((x) => x.title).join(', ')}`).slice(0, 120);
        const instructions = T(`Завдання з уроку «${TITLE}». Якщо щось забулося, урок тут: ${lessonUrl(ordered[0].id)}`, `Задания из урока «${TITLE}». Если что-то забылось, урок здесь: ${lessonUrl(ordered[0].id)}`);
        const go = m.querySelector('.go'); go.disabled = true;
        const ok = await api('addHomework', { id: uid(), studentId: sid, title, instructions, kind: 'exercise', itemsText, due: dueV ? new Date(dueV).toISOString() : null, status: 'assigned', createdAt: new Date().toISOString(), toParent: m.querySelector('[data-parent]').checked });
        go.disabled = false;
        msg.className = 'mk-msg ' + (ok ? 'ok' : 'bad');
        msg.textContent = ok ? T('Готово! Домашка вже в кабінеті учня, йому прийде повідомлення.', 'Готово! Домашка уже в кабинете ученика, ему придёт уведомление.') : T('Не вийшло задати, спробуйте ще раз.', 'Не получилось задать, попробуйте ещё раз.');
        if (ok) setTimeout(() => m.remove(), 1500);
      };
    });
  }
  function toastMk(text) { const t = document.createElement('div'); t.className = 'mk-modal'; t.innerHTML = `<div class="mk-modal__box"><p>${esc(text)}</p><div class="mk-row"><button type="button" class="go" data-close>OK</button></div></div>`; document.body.appendChild(t); t.querySelector('[data-close]').onclick = () => t.remove(); }

  // ---------- вкладка уроку: інструменти вчителя ----------
  let cur = INFO[0] ? INFO[0].id : '';
  function tools() {
    INFO.forEach((s) => {
      const box = document.createElement('div'); box.className = 'mk-tools';
      box.innerHTML = `<button type="button" data-a="mark" title="${T('Зупинилися тут', 'Остановились здесь')}">${IC.flag}<span>${T('Зупинилися тут', 'Остановились здесь')}</span></button>${HW[s.id] ? `<button type="button" data-a="hw">${IC.hw}<span>${T('Задати домашкою', 'Задать домашкой')}</span></button>` : ''}`;
      box.querySelector('[data-a=mark]').onclick = () => markModal(s.id);
      const hb = box.querySelector('[data-a=hw]'); if (hb) hb.onclick = () => hwModal(s.id);
      s.el.prepend(box);
      const flag = document.createElement('span'); flag.className = 'mk-mark'; s.el.prepend(flag);
    });
  }
  function markSection() {
    INFO.forEach((s) => s.el.classList.remove('mk-here'));
    const mk = getMark(SID);
    if (!mk || !info(mk.sec)) return;
    const s = info(mk.sec); s.el.classList.add('mk-here');
    const st = student(); s.el.querySelector('.mk-mark').textContent = T(`Тут зупинилися${st ? ' з ' + st.name : ''} · ${fmtDate(mk.at)}`, `Здесь остановились${st ? ' с ' + st.name : ''} · ${fmtDate(mk.at)}`);
  }
  let banner = null;
  function renderBanner() {
    if (!document.body.classList.contains('mk-teacher')) return;
    if (!banner) { banner = document.createElement('div'); banner.className = 'mk-banner'; const w = document.querySelector('.wrap'); (w || document.body).before(banner); }
    const st = student(); const mk = getMark(SID);
    const s = mk && info(mk.sec);
    banner.innerHTML = `<span>${D && D.students.length ? studentSelect() : ''}</span><span>${s ? T(`Минулого разу${st ? ' з ' + esc(st.name) : ''} зупинилися на завданні ${esc(s.n)} «${esc(s.title)}» (${fmtDate(mk.at)}).`, `В прошлый раз${st ? ' с ' + esc(st.name) : ''} остановились на задании ${esc(s.n)} «${esc(s.title)}» (${fmtDate(mk.at)}).`) : T('Оберіть учня, і урок запам’ятає, де ви зупинилися.', 'Выберите ученика, и урок запомнит, где вы остановились.')}</span>${s ? `<button type="button">${T('Продовжити звідси', 'Продолжить отсюда')}</button>` : ''}${HOME.length ? `<button type="button" data-home style="background:#ffd23f">${T('Задати домашку уроку', 'Задать домашку урока')}</button>` : ''}<button type="button" data-give style="background:#AFC3F0">${T('Додати урок у кабінет учня', 'Добавить урок в кабинет ученика')}</button>`;
    const sel = banner.querySelector('[data-mk-student]'); if (sel) sel.onchange = () => setStudent(sel.value);
    const go = banner.querySelector('button:not([data-home]):not([data-give])'); if (go && s) go.onclick = () => goTo(s.id);
    const hb = banner.querySelector('[data-home]'); if (hb) hb.onclick = () => hwModal('all');
    const gb = banner.querySelector('[data-give]'); if (gb) gb.onclick = async () => {
      const st2 = student();
      if (!st2 || SID === 'local') { toastMk(T('Спочатку оберіть учня зліва.', 'Сначала выберите ученика слева.')); return; }
      const ok = await api('addNote', { id: uid(), studentId: st2.id, text: T('Урок: ', 'Урок: ') + TITLE, at: new Date().toISOString(), files: [{ url: lessonUrl(''), name: TITLE }] });
      toastMk(ok ? T(`Готово: урок «${TITLE}» у кабінеті ${st2.name} (Матеріали з уроків) і в історії уроків.`, `Готово: урок «${TITLE}» в кабинете ${st2.name} (Материалы с уроков) и в истории уроков.`) : T('Не вийшло, спробуйте ще раз.', 'Не получилось, попробуйте ещё раз.'));
    };
  }
  function goTo(id) { const s = info(id); if (!s) return; s.el.scrollIntoView({ behavior: 'smooth', block: 'start' }); s.el.classList.remove('mk-flash'); void s.el.offsetWidth; s.el.classList.add('mk-flash'); }
  let dock = null;
  function renderDock() {
    if (!dock) { dock = document.createElement('div'); dock.className = 'mk-dock'; document.body.appendChild(dock); }
    const share = document.body.classList.contains('mk-share');
    dock.classList.toggle('min', share);
    dock.innerHTML = `<button type="button" class="mk-home" title="${share ? T('Показати панель учителя', 'Показать панель учителя') : 'Murly'}">${LOGO}</button>
      <button type="button" class="mk-b" data-a="pult">${IC.screen} ${T('Пульт для демонстрації', 'Пульт для демонстрации')}</button>
${langSw()}`;
    dock.querySelector('.mk-home').onclick = () => { if (document.body.classList.contains('mk-share')) { if (confirm(T('Вийти з режиму демонстрації? Учень знову побачить кнопки вчителя, якщо ви показуєте екран.', 'Выйти из режима демонстрации? Ученик снова увидит кнопки учителя, если вы показываете экран.'))) setShare(false); } else location.href = ON_SITE ? '/teacher' : 'https://murly.com.ua'; };
    dock.querySelector('[data-a=pult]').onclick = openPult;
    bindLang(dock); applyLang();
  }
  function setShare(on) { document.body.classList.toggle('mk-share', on); if (on) document.body.classList.remove('teacher'); else INFO.forEach((s) => s.el.classList.remove('mk-reveal')); renderDock(); if (ch) ch.postMessage({ t: 'share', on }); }
  function openPult() {
    const w = window.open(`${location.pathname}?pult=1`, 'murly-pult-' + ID, 'width=460,height=820');
    if (!w) { toastMk(T('Браузер заблокував нове вікно. Дозвольте спливаючі вікна для murly.com.ua і натисніть ще раз.', 'Браузер заблокировал новое окно. Разрешите всплывающие окна для murly.com.ua и нажмите ещё раз.')); return; }
    setShare(true);
  }
  function watchScroll() {
    let raf = 0;
    const calc = () => { raf = 0; const y = window.innerHeight * 0.35; let best = INFO[0]; INFO.forEach((s) => { if (s.el.getBoundingClientRect().top <= y) best = s; }); if (best && best.id !== cur) { cur = best.id; if (ch) ch.postMessage({ t: 'cur', id: cur }); } };
    window.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(calc); }, { passive: true });
    calc();
  }

  // ---------- пульт ----------
  let trQ = ''; let trOut = ''; let pultRoot = null; let t0 = 0; let tRun = false; let tAcc = 0; let shareOn = true;
  const secNotes = (s) => [...s.el.querySelectorAll('.lk-tnote')].map((p) => (LANG === 'ru' && p.dataset.ru ? p.dataset.ru : (p.dataset.uk || p.innerHTML)));
  const secAns = (s) => [...s.el.querySelectorAll('.lk-ans')].map((p) => esc(p.textContent.trim())).filter(Boolean);
  function renderPult() {
    if (!pultRoot) return;
    const s = info(cur) || INFO[0];
    const mk = getMark(SID);
    const plan = document.querySelector('details.teacher');
    const revealed = s && s.el.classList.contains('mk-reveal');
    pultRoot.innerHTML = `<header>${LOGO}<b>${T('Пульт учителя', 'Пульт учителя')}</b>${langSw()}</header>
      <div class="tip">${T('Показуйте учню тільки вкладку з уроком: «Поділитися екраном» → «Вкладка». Це вікно учень не бачить. Відповіді на вкладці уроку сховані.', 'Показывайте ученику только вкладку с уроком: «Поделиться экраном» → «Вкладка». Это окно ученик не видит. Ответы на вкладке урока скрыты.')}</div>
      <div class="box"><div class="row">${studentSelect() || `<span class="muted">${T('Учнів поки немає', 'Учеников пока нет')}</span>`}<span class="timer" id="mkT">0:00</span><button type="button" class="btn2" data-a="timer">${tRun ? T('Пауза', 'Пауза') : T('Старт', 'Старт')}</button></div>
        ${mk && info(mk.sec) ? `<p class="muted" style="margin:8px 0 0">${T('Минулого разу зупинилися', 'В прошлый раз остановились')}: <b>${esc(info(mk.sec).n)}. ${esc(info(mk.sec).title)}</b> · ${fmtDate(mk.at)} <button type="button" class="btn2" data-go="${mk.sec}">${T('Перейти', 'Перейти')}</button></p>` : ''}</div>
      ${s ? `<div class="box"><b>${esc(s.n)}. ${esc(s.title)}</b>${s.min ? ` <span class="muted">· ${s.min} ${T('хв', 'мин')}</span>` : ''}
        ${secNotes(s).map((n) => `<div class="note">${n}</div>`).join('') || `<p class="muted">${T('До цього завдання нотаток немає.', 'К этому заданию заметок нет.')}</p>`}
        ${secAns(s).map((a) => `<div class="ans">${a}</div>`).join('')}
        <div class="row" style="margin-top:10px">
          <button type="button" class="btn2" data-a="mark">${IC.flag}${T('Зупинилися тут', 'Остановились здесь')}</button>
          ${HW[s.id] ? `<button type="button" class="btn2" data-a="hw">${IC.hw}${T('Задати домашкою', 'Задать домашкой')}</button>` : ''}
          ${secAns(s).length ? `<button type="button" class="btn2${revealed ? ' on' : ''}" data-a="reveal">${IC.eye}${revealed ? T('Сховати відповіді', 'Скрыть ответы') : T('Показати відповіді учню', 'Показать ответы ученику')}</button>` : ''}
        </div></div>` : ''}
      <div class="box"><b>${T('Хід уроку', 'Ход урока')}</b> <span class="muted">${T('натисніть, щоб прокрутити урок учню', 'нажмите, чтобы прокрутить урок ученику')}</span>
        <ol>${INFO.map((x) => `<li class="${x.id === (s && s.id) ? 'cur' : ''}${mk && mk.sec === x.id ? ' mark' : ''}"><button type="button" data-go="${x.id}"><i>${esc(x.n)}</i><span data-mk="${T('тут зупинилися', 'тут остановились')}">${esc(x.title)}</span><small>${x.min ? x.min + ' ' + T('хв', 'мин') : ''}</small></button></li>`).join('')}</ol></div>
      <div class="box row">${HOME.length ? `<button type="button" class="btn2 go" data-a="home">${IC.hw}${T('Задати всю домашку уроку', 'Задать всю домашку урока')}</button>` : ''}<button type="button" class="btn2${shareOn ? ' on' : ''}" data-a="share">${IC.screen}${shareOn ? T('Демонстрація: увімкнена', 'Демонстрация: включена') : T('Демонстрація: вимкнена', 'Демонстрация: выключена')}</button></div>
      <div class="box mk-tr"><b>${T('Перекладач', 'Переводчик')}</b> <span class="muted">${T('учень цього не бачить', 'ученик этого не видит')}</span>
        <form class="row" style="margin-top:8px"><input name="q" autocomplete="off" placeholder="${T('Слово або фраза', 'Слово или фраза')}" value="${esc(trQ)}"><button type="submit" class="btn2">${T('Перекласти', 'Перевести')}</button></form>
        <div class="mk-tr-out">${trOut}</div></div>
      ${plan ? `<details class="box"><summary>${T('План уроку', 'План урока')}</summary>${plan.innerHTML.replace(/<summary[\s\S]*?<\/summary>/, '')}</details>` : ''}`;
    bindLang(pultRoot); applyLang();
    const sel = pultRoot.querySelector('[data-mk-student]'); if (sel) sel.onchange = () => setStudent(sel.value);
    pultRoot.querySelectorAll('[data-go]').forEach((b) => (b.onclick = () => { cur = b.dataset.go; if (ch) ch.postMessage({ t: 'go', id: b.dataset.go }); renderPult(); }));
    const q = (a) => pultRoot.querySelector(`[data-a=${a}]`);
    if (q('mark')) q('mark').onclick = () => markModal(s.id);
    if (q('hw')) q('hw').onclick = () => hwModal(s.id);
    if (q('home')) q('home').onclick = () => hwModal('all');
    if (q('reveal')) q('reveal').onclick = () => { const on = !s.el.classList.contains('mk-reveal'); s.el.classList.toggle('mk-reveal', on); if (ch) ch.postMessage({ t: 'reveal', id: s.id, on }); renderPult(); };
    const trf = pultRoot.querySelector('.mk-tr form');
    trf.onsubmit = async (e) => {
      e.preventDefault(); trQ = trf.q.value.trim(); if (!trQ) return;
      const out = pultRoot.querySelector('.mk-tr-out'); out.innerHTML = `<p class="muted">${T('Перекладаю…', 'Перевожу…')}</p>`;
      const dl = `<a class="muted" target="_blank" rel="noopener" href="https://www.deepl.com/translator#${/[А-Яа-яІіЇїЄєҐґЁё]/.test(trQ) ? (LANG === 'ru' ? 'ru' : 'uk') + '/en' : 'en/' + (LANG === 'ru' ? 'ru' : 'uk')}/${encodeURIComponent(trQ)}">${T('Відкрити в DeepL', 'Открыть в DeepL')}</a>`;
      try {
        const r = await fetch(`/api/translate?q=${encodeURIComponent(trQ)}&to=${LANG === 'ru' ? 'ru' : 'uk'}`, { credentials: 'same-origin' });
        const j = r.ok ? await r.json() : {};
        trOut = j.text ? `<div class="ans" style="font-size:17px">${esc(j.text)}</div>${(j.alt || []).length ? `<p class="muted" style="margin:6px 0 0">${T('Ще', 'Ещё')}: ${j.alt.map(esc).join(' · ')}</p>` : ''}<p style="margin:6px 0 0">${dl}</p>` : `<p class="muted">${T('Не вдалося перекласти.', 'Не получилось перевести.')} ${dl}</p>`;
      } catch (err) { trOut = `<p class="muted">${dl}</p>`; }
      out.innerHTML = trOut;
    };
    q('share').onclick = () => { shareOn = !shareOn; if (ch) ch.postMessage({ t: 'setshare', on: shareOn }); renderPult(); };
    q('timer').onclick = () => { if (tRun) { tAcc += Date.now() - t0; tRun = false; } else { t0 = Date.now(); tRun = true; } renderPult(); };
    tick();
  }
  function tick() { const el = document.getElementById('mkT'); if (!el) return; const ms = tAcc + (tRun ? Date.now() - t0 : 0); const sec = Math.floor(ms / 1000); el.textContent = `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`; }

  // ---------- запуск ----------
  function onMsg(m) {
    if (!m || !m.t) return;
    if (m.t === 'lang') setLang(m.l, true);
    if (m.t === 'student') setStudent(m.id, true);
    if (m.t === 'mark' && !PULT) { load().then((d) => { if (d) { D = d; renderBanner(); markSection(); } }); }
    if (PULT) {
      if (m.t === 'cur') { cur = m.id; renderPult(); }
      if (m.t === 'share') { shareOn = m.on; renderPult(); }
    } else {
      if (m.t === 'go') goTo(m.id);
      if (m.t === 'reveal') { const s = info(m.id); if (s) s.el.classList.toggle('mk-reveal', m.on); }
      if (m.t === 'setshare') setShare(m.on);
      if (m.t === 'hello') { ch.postMessage({ t: 'cur', id: cur }); ch.postMessage({ t: 'share', on: document.body.classList.contains('mk-share') }); }
    }
  }
  if (ch) ch.onmessage = (e) => onMsg(e.data);

  async function start() {
    if (PULT) {
      document.body.classList.add('mk-pult', 'teacher');
      pultRoot = document.createElement('div'); pultRoot.id = 'mk-pult'; pultRoot.className = 'mk-p'; document.body.appendChild(pultRoot);
      document.title = `${T('Пульт', 'Пульт')} · ${TITLE}`;
      try { window.speechSynthesis && (window.speechSynthesis.speak = function () {}); } catch (e) { /* */ }
      D = await load();
      if (!D) { pultRoot.innerHTML = `<header>${LOGO}<b>Murly</b></header><p class="tip">${T('Увійдіть у Murly як учитель, щоб користуватися пультом.', 'Войдите в Murly как учитель, чтобы пользоваться пультом.')}</p>`; return; }
      renderPult(); if (ch) ch.postMessage({ t: 'hello' });
      // підказки, яких ще немає російською, перекладаємо і в пульті
      if (LANG === 'ru') setTimeout(async () => { await autoRu(); renderPult(); }, 600);
      setInterval(tick, 1000);
      return;
    }
    brand();
    if (ON_SITE) wordPicker();
    document.body.classList.add('mk-student');
    D = await load();
    if (!D) { if (ON_SITE) vocabAdd(); return; }
    document.body.classList.remove('mk-student'); document.body.classList.add('mk-teacher');
    if (ON_SITE && !D.local) vocabAdd();
    if (!D.students.length && D.local) SID = 'local';
    tools(); renderDock(); renderBanner(); markSection(); watchScroll(); applyLang(); setTimeout(autoRu, 1500);
    if (!D.local) setTimeout(() => { if (LIVE) warmVoices(); }, 1500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

// Word bank: слово можна перетягнути в пропуск або натиснути слово, потім пропуск (працює і на телефоні)
(function () {
  const BANKS = '.bank, .fm-bank, [data-bank]';
  const css = document.createElement('style');
  css.textContent = `${BANKS.split(',').map((s) => s.trim() + ' .chip').join(',')}{cursor:grab;user-select:none;touch-action:none;transition:transform .15s,opacity .2s,box-shadow .15s}
.chip.wb-sel{background:#c9b8ff;transform:translateY(-2px);box-shadow:0 3px 0 #1d1d35}
.chip.wb-used{opacity:.35;text-decoration:line-through}
.wb-ghost{position:fixed;z-index:9999;pointer-events:none;transform:translate(-50%,-60%) rotate(-3deg);box-shadow:0 6px 14px rgba(0,0,0,.25);cursor:grabbing}
input.wb-over{outline:3px dashed #7b6cf6;outline-offset:2px;background:#efeaff!important}
input.wb-fill{animation:wbpop .25s}
@keyframes wbpop{50%{transform:scale(1.08)}}`;
  document.head.appendChild(css);
  const hint = () => document.querySelectorAll(BANKS).forEach((b) => {
    if (b.previousElementSibling && b.previousElementSibling.classList.contains('wb-hint')) return;
    const h = document.createElement('p'); h.className = 'wb-hint'; h.style.cssText = 'margin:4px 0 0;font-size:13px;opacity:.7';
    h.textContent = 'Drag a word into the gap, or tap a word and then tap the gap.'; b.before(h);
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', hint); else hint();
  const isGap = (el) => el && el.tagName === 'INPUT' && (!el.type || el.type === 'text');
  // пропуски, до яких належить банк: наступні сусідні блоки, інакше вся секція
  function gapsOf(bank) {
    let out = [];
    for (let n = bank.nextElementSibling; n && !n.matches(BANKS); n = n.nextElementSibling) {
      out = out.concat([...n.querySelectorAll('input')].filter(isGap));
      if (out.length) break;
    }
    if (!out.length) out = [...(bank.closest('section') || bank.parentElement).querySelectorAll('input')].filter(isGap);
    return out;
  }
  const bankOf = (inp) => [...document.querySelectorAll(BANKS)].find((b) => gapsOf(b).includes(inp));
  function refresh(bank) {
    if (!bank) return;
    const used = gapsOf(bank).map((i) => i.value.trim().toLowerCase()).filter(Boolean);
    bank.querySelectorAll('.chip').forEach((c) => {
      const w = c.textContent.trim().toLowerCase(); const k = used.indexOf(w);
      c.classList.toggle('wb-used', k >= 0); if (k >= 0) used.splice(k, 1);
    });
  }
  function put(inp, chip) {
    inp.value = chip.textContent.trim();
    inp.classList.remove('ok', 'bad', 'wb-over'); inp.classList.remove('wb-fill'); void inp.offsetWidth; inp.classList.add('wb-fill');
    inp.dispatchEvent(new Event('input', { bubbles: true }));
    refresh(bankOf(inp));
  }
  let sel = null, lastGap = null, drag = null;
  const unsel = () => { if (sel) sel.classList.remove('wb-sel'); sel = null; };
  document.addEventListener('focusin', (e) => { if (isGap(e.target)) lastGap = e.target; });
  document.addEventListener('input', (e) => { if (isGap(e.target)) refresh(bankOf(e.target)); });
  document.addEventListener('pointerdown', (e) => {
    const chip = e.target.closest && e.target.closest('.chip');
    if (!chip || !chip.closest(BANKS)) return;
    e.preventDefault();
    drag = { chip, x: e.clientX, y: e.clientY, ghost: null, over: null };
  });
  document.addEventListener('pointermove', (e) => {
    if (!drag) return;
    if (!drag.ghost && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 6) {
      drag.ghost = drag.chip.cloneNode(true); drag.ghost.classList.add('wb-ghost'); drag.ghost.classList.remove('wb-sel', 'wb-used');
      document.body.appendChild(drag.ghost); unsel();
    }
    if (!drag.ghost) return;
    drag.ghost.style.left = e.clientX + 'px'; drag.ghost.style.top = e.clientY + 'px';
    const t = document.elementFromPoint(e.clientX, e.clientY);
    const inp = isGap(t) && gapsOf(drag.chip.closest(BANKS)).includes(t) ? t : null;
    if (drag.over !== inp) { if (drag.over) drag.over.classList.remove('wb-over'); if (inp) inp.classList.add('wb-over'); drag.over = inp; }
  });
  const end = () => {
    if (!drag) return;
    const d = drag; drag = null;
    if (d.ghost) { d.ghost.remove(); if (d.over) put(d.over, d.chip); return; }
    // натискання: якщо курсор стоїть у порожньому пропуску цього банку, ставимо туди; інакше вибираємо слово
    const gaps = gapsOf(d.chip.closest(BANKS));
    if (lastGap && gaps.includes(lastGap) && document.activeElement === lastGap) { put(lastGap, d.chip); return; }
    if (sel === d.chip) { unsel(); return; }
    unsel(); sel = d.chip; sel.classList.add('wb-sel');
  };
  document.addEventListener('pointerup', end);
  document.addEventListener('pointercancel', () => { if (drag && drag.ghost) drag.ghost.remove(); drag = null; });
  // вибране слово + клік по пропуску
  document.addEventListener('click', (e) => {
    if (!sel || !isGap(e.target)) return;
    if (gapsOf(sel.closest(BANKS)).includes(e.target)) { put(e.target, sel); unsel(); }
  });
})();
