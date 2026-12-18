(() => {
  'use strict';
  const rk = w => (Number.isFinite(w.rank) ? w.rank : 1e9);
  // ジャンル（works.json の group）。並び順と見出し・説明はここで決める
  const GENRES = [
    ['training', '社内教育・業務マニュアル', '新人研修や日々の作業手順など、社内で繰り返す説明を1本にまとめる動画です。'],
    ['customer', 'お客様へのご案内', '来店・入居・受付・チェックインなど、お客様ごとに繰り返すご案内を伝える動画です。'],
    ['product', '商品の使い方・組み立て', '購入後の初期設定や操作、組み立て手順を、画面や図で順に見せる動画です。'],
    ['sales', '営業・サービス説明', '商談前の共通説明や事業の概要を、相手が変わっても同じ内容で伝える動画です。'],
    ['promo', '告知・広告PV', 'イベント告知や新商品の紹介を、音楽と映像の勢いで印象づける短い映像です（ナレーションなし）。'],
  ];
  const gi = w => { const i = GENRES.findIndex(g => g[0] === w.group); return i < 0 ? GENRES.length : i; };
  const works = (window.WORKS || []).slice().sort((a, b) => gi(a) - gi(b) || rk(a) - rk(b) || String(a.number).localeCompare(String(b.number)));
  const $ = id => document.getElementById(id);
  const grid = $('grid'), dlg = $('player'), video = $('pl-video');
  const native = typeof dlg.showModal === 'function';
  let cur = -1, opener = null, scrollY = 0;

  // 言語（日本語／英語）。英語の文言は portfolio-v7-en.js。無い項目は日本語のまま出す
  const EN = window.EN || { ui: {}, js: {}, genres: {}, map: {}, works: {} };
  const store = { get: () => { try { return localStorage.getItem('lang'); } catch (_) { return null; } }, set: v => { try { localStorage.setItem('lang', v); } catch (_) {} } };
  let lang = (new URLSearchParams(location.search).get('lang') || store.get()) === 'en' ? 'en' : 'ja';
  const en = () => lang === 'en';
  const T = (w, k) => (en() && EN.works[w.number] && EN.works[w.number][k]) || w[k];   // 作品の文言
  const M = v => (en() && EN.map[v]) || v;                                             // 表現・声などの決まった語
  const JA = { title: document.title, description: document.querySelector('meta[name=description]').content, ui: {}, aria: {} };
  document.querySelectorAll('[data-i]').forEach(e => { JA.ui[e.dataset.i] = JA.ui[e.dataset.i] || e.innerHTML; });
  document.querySelectorAll('[data-ia]').forEach(e => { JA.aria[e.dataset.ia] = e.getAttribute('aria-label'); });
  const S = {
    works: n => en() ? EN.js.works(n) : `${n}作品`, play: l => en() ? EN.js.play(l) : `${l} を再生`, copyOf: l => en() ? EN.js.copyOf(l) : `${l} をコピー`,
    copied: t => en() ? EN.js.copied(t) : `コピーしました：${t}`, length: () => en() ? EN.js.length : '尺', other: () => en() ? EN.js.other : 'その他',
    copy: () => en() ? EN.ui.copy : JA.ui.copy,
  };

  // 尺：秒を四捨五入してから分秒に分ける（00:60 にならない）
  const fmt = s => { const t = Math.round(s); return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`; };
  const longTime = s => { const t = Math.round(s); return en() ? EN.js.time(t) : `${Math.floor(t / 60)}分${String(t % 60).padStart(2, '0')}秒`; };
  const label = w => `No.${w.number}${en() ? EN.js.sep : '｜'}${T(w, 'title')}`;
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

  // 作品一覧を今の言語で作る（言語を切り替えたら作り直す）
  const jump = $('genre-nav');
  function render() {
  const lists = {}; grid.textContent = ''; jump.textContent = '';
  $('spec-count').textContent = works.length;
  $('works-count').textContent = works.length;

  // ジャンルの見出し・説明・一覧と、上の「ジャンルへ移動」を作る
  [...GENRES, ['other', S.other(), '']].forEach(([key, name, desc]) => {
    if (en() && EN.genres[key]) [name, desc] = EN.genres[key];
    const n = works.filter(w => (GENRES[gi(w)] || ['other'])[0] === key).length;
    if (!n) return;
    const sec = el('section', 'genre'); sec.id = `genre-${key}`; sec.setAttribute('aria-labelledby', `genre-${key}-h`);
    const h3 = el('h3', 'genre-h', name); h3.id = `genre-${key}-h`;
    h3.append(el('span', 'count', S.works(n)));
    sec.append(h3);
    if (desc) sec.append(el('p', 'genre-d', desc));
    lists[key] = el('ul', 'grid'); sec.append(lists[key]); grid.append(sec);
    const a = el('a', null, name); a.href = `#genre-${key}`; a.append(el('span', 'num', String(n)));
    jump.append(a);
  });

  works.forEach((w, i) => {
    const li = el('li'); li.id = w.anchor || `work-${w.number}`;
    const card = el('article', 'card');
    const bar = el('div', 'bar');
    bar.append(el('span', 'no', `No.${w.number}`));
    const time = el('span', 'time', fmt(w.seconds)); time.setAttribute('aria-label', `${S.length()} ${longTime(w.seconds)}`);
    bar.append(time);
    const thumb = el('div', 'thumb');
    const img = el('img');
    img.src = w.poster; img.alt = ''; img.width = 540; img.height = 960; img.decoding = 'async';
    img.loading = i < 4 ? 'eager' : 'lazy';
    if (i < 4) img.fetchPriority = 'high';
    thumb.append(img, el('span', 'play'));
    const body = el('div', 'body');
    const h3 = el('h4');
    const open = el('button', 'open', T(w, 'title')); open.type = 'button';
    open.setAttribute('aria-label', S.play(label(w)));
    open.addEventListener('click', () => show(i, open));
    h3.append(open);
    const meta = el('p', 'meta');
    meta.append(el('b', null, M(w.style)), w.gender === 'BGMのみ' ? `・${M(w.voice)}` : en() ? `・${EN.js.aiVoice(M(w.gender))}` : `・${w.gender}AI音声`);
    const copy = el('button', 'copy', S.copy()); copy.type = 'button';
    copy.setAttribute('aria-label', S.copyOf(label(w)));
    copy.addEventListener('click', () => copyText(label(w)));
    body.append(el('span', 'use', T(w, 'use_label')), h3, el('p', 'scene', T(w, 'card_benefit') || T(w, 'when')), meta, copy);
    card.append(bar, thumb, body);
    li.append(card); lists[(GENRES[gi(w)] || ['other'])[0]].append(li);
  });
  }

  // ページの固定の文言と題名を今の言語にして、一覧を作り直す
  function apply() {
    document.documentElement.lang = lang;
    document.title = en() ? EN.title : JA.title;
    document.querySelector('meta[name=description]').content = en() ? EN.description : JA.description;
    document.querySelectorAll('[data-i]').forEach(e => { e.innerHTML = (en() && EN.ui[e.dataset.i]) || JA.ui[e.dataset.i]; });
    document.querySelectorAll('[data-ia]').forEach(e => e.setAttribute('aria-label', (en() && EN.ui[e.dataset.ia]) || JA.aria[e.dataset.ia]));
    document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    render();
    if (dlg.open && cur >= 0) fill(works[cur]);
  }
  document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => { lang = b.dataset.lang; store.set(lang); apply(); }));

  function fill(w) {
    $('pl-no').textContent = `No.${w.number}`;
    $('pl-use').textContent = T(w, 'use_label');
    $('pl-title').textContent = T(w, 'title');
    $('pl-audience').textContent = T(w, 'audience');
    $('pl-when').textContent = T(w, 'when');
    $('pl-desc').textContent = T(w, 'desc');
    $('pl-benefit').textContent = T(w, 'benefit');
    $('pl-style').textContent = M(w.style) + (w.gender === 'BGMのみ' ? (en() ? EN.js.noNarr : '（ナレーションなし）') : (en() ? EN.js.subs : '（字幕つき）'));
    $('pl-voice').textContent = w.gender === 'BGMのみ' ? (en() ? M(w.voice) + EN.js.demo(w.bpm) : `${w.voice}（自作の合成デモ曲・${w.bpm} BPM）`) : en() ? `${EN.js.aiVoice(M(w.gender))} (VOICEVOX:${M(w.voice)})` : `${w.gender}AI音声（VOICEVOX:${w.voice}）`;
    $('pl-time').textContent = longTime(w.seconds);
    $('pl-prev').disabled = cur === 0;
    $('pl-next').disabled = cur === works.length - 1;
  }
  function load(w) {
    $('pl-error').hidden = true;
    video.pause();
    video.poster = w.poster;
    video.src = w.video;
    video.load();
    const p = video.play(); if (p && p.catch) p.catch(() => {});
  }
  function unload() { video.pause(); video.removeAttribute('src'); video.load(); }

  function show(i, from) {
    cur = i;
    if (!dlg.open) {
      opener = from || null; scrollY = window.scrollY;
      document.body.classList.add('modal-open');
      if (native) dlg.showModal(); else { dlg.classList.add('inline'); dlg.setAttribute('open', ''); }
      $('pl-close').focus();
    }
    fill(works[i]); load(works[i]);
  }
  function close() {
    unload();
    if (native) { if (dlg.open) dlg.close(); } else { dlg.removeAttribute('open'); dlg.classList.remove('inline'); afterClose(); }
  }
  function afterClose() {
    document.body.classList.remove('modal-open');
    hideFallback();
    // 前後移動したときは、最後に見た作品のボタンへ戻る。位置はフォーカスの後で戻す（標準のフォーカス復帰で画面が動くため）
    const target = grid.querySelectorAll('.open')[cur] || opener;
    if (target) target.focus({ preventScroll: true });
    window.scrollTo(0, scrollY);
    requestAnimationFrame(() => window.scrollTo(0, scrollY));
  }
  dlg.addEventListener('close', () => { unload(); afterClose(); });
  dlg.addEventListener('click', e => { if (e.target === dlg) close(); });
  document.addEventListener('keydown', e => { if (!native && dlg.open && e.key === 'Escape') close(); });
  $('pl-close').addEventListener('click', close);
  $('pl-prev').addEventListener('click', () => cur > 0 && show(cur - 1));
  $('pl-next').addEventListener('click', () => cur < works.length - 1 && show(cur + 1));
  $('pl-retry').addEventListener('click', () => load(works[cur]));
  $('pl-copy').addEventListener('click', () => copyText(label(works[cur])));
  video.addEventListener('error', () => { if (video.getAttribute('src')) $('pl-error').hidden = false; });

  // コピー（失敗時は選択済みの入力欄で手動コピー）
  const toast = $('toast'); let toastTimer;
  function notify(msg) { (dlg.open ? dlg : document.body).append(toast); toast.textContent = msg; toast.classList.add('on'); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('on'), 2200); }
  async function copyText(text) {
    try {
      if (!navigator.clipboard || !window.isSecureContext) throw new Error('no clipboard');
      await navigator.clipboard.writeText(text);
      notify(S.copied(text));
    } catch (_) { showFallback(text); }
  }
  const fb = $('copy-fallback'), fbText = $('copy-text');
  function showFallback(text) {
    (dlg.open ? dlg : document.body).append(fb); // モーダル中は再生画面の中に出す
    fbText.value = text; fb.hidden = false; fbText.focus(); fbText.select();
  }
  function hideFallback() { fb.hidden = true; document.body.append(fb, toast); }
  $('copy-close').addEventListener('click', hideFallback);
  apply();
})();
