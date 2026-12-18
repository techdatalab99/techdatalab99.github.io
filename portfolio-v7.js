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

  // 尺：秒を四捨五入してから分秒に分ける（00:60 にならない）
  const fmt = s => { const t = Math.round(s); return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`; };
  const longTime = s => { const t = Math.round(s); return `${Math.floor(t / 60)}分${String(t % 60).padStart(2, '0')}秒`; };
  const label = w => `No.${w.number}｜${w.title}`;
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

  $('spec-count').textContent = works.length;
  $('works-count').textContent = works.length;

  // ジャンルの見出し・説明・一覧と、上の「ジャンルへ移動」を作る
  const jump = $('genre-nav'), lists = {};
  [...GENRES, ['other', 'その他', '']].forEach(([key, name, desc]) => {
    const n = works.filter(w => (GENRES[gi(w)] || ['other'])[0] === key).length;
    if (!n) return;
    const sec = el('section', 'genre'); sec.id = `genre-${key}`; sec.setAttribute('aria-labelledby', `genre-${key}-h`);
    const h3 = el('h3', 'genre-h', name); h3.id = `genre-${key}-h`;
    h3.append(el('span', 'count', `${n}作品`));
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
    const time = el('span', 'time', fmt(w.seconds)); time.setAttribute('aria-label', `尺 ${longTime(w.seconds)}`);
    bar.append(time);
    const thumb = el('div', 'thumb');
    const img = el('img');
    img.src = w.poster; img.alt = ''; img.width = 540; img.height = 960; img.decoding = 'async';
    img.loading = i < 4 ? 'eager' : 'lazy';
    if (i < 4) img.fetchPriority = 'high';
    thumb.append(img, el('span', 'play'));
    const body = el('div', 'body');
    const h3 = el('h4');
    const open = el('button', 'open', w.title); open.type = 'button';
    open.setAttribute('aria-label', `${label(w)} を再生`);
    open.addEventListener('click', () => show(i, open));
    h3.append(open);
    const meta = el('p', 'meta');
    meta.append(el('b', null, w.style), w.gender === 'BGMのみ' ? `・${w.voice}` : `・${w.gender}AI音声`);
    const copy = el('button', 'copy', '番号と題名をコピー'); copy.type = 'button';
    copy.setAttribute('aria-label', `${label(w)} をコピー`);
    copy.addEventListener('click', () => copyText(label(w)));
    body.append(el('span', 'use', w.use_label), h3, el('p', 'scene', w.card_benefit || w.when), meta, copy);
    card.append(bar, thumb, body);
    li.append(card); lists[(GENRES[gi(w)] || ['other'])[0]].append(li);
  });

  function fill(w) {
    $('pl-no').textContent = `No.${w.number}`;
    $('pl-use').textContent = w.use_label;
    $('pl-title').textContent = w.title;
    $('pl-audience').textContent = w.audience;
    $('pl-when').textContent = w.when;
    $('pl-desc').textContent = w.desc;
    $('pl-benefit').textContent = w.benefit;
    $('pl-style').textContent = w.gender === 'BGMのみ' ? `${w.style}（ナレーションなし）` : `${w.style}（字幕つき）`;
    $('pl-voice').textContent = w.gender === 'BGMのみ' ? `${w.voice}（自作の合成デモ曲・${w.bpm} BPM）` : `${w.gender}AI音声（VOICEVOX:${w.voice}）`;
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
      notify(`コピーしました：${text}`);
    } catch (_) { showFallback(text); }
  }
  const fb = $('copy-fallback'), fbText = $('copy-text');
  function showFallback(text) {
    (dlg.open ? dlg : document.body).append(fb); // モーダル中は再生画面の中に出す
    fbText.value = text; fb.hidden = false; fbText.focus(); fbText.select();
  }
  function hideFallback() { fb.hidden = true; document.body.append(fb, toast); }
  $('copy-close').addEventListener('click', hideFallback);
})();
