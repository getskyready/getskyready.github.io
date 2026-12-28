/* GetSkyReady: draws the branded interview report on canvas pages and packs them into one PDF.
   Canvas text keeps the Montserrat look and still shows Hindi words correctly on any device. */
window.reportPdf = async function (d) {
  const W = 1240, H = 1754, M = 100, CW = W - 2 * M, END = H - 130;
  const C = { navy: '#0b1a4a', blue: '#1f49e0', coral: '#ff5a3c', mute: '#4a5a86', line: '#dbe5f8', pale: '#eaf1ff' };
  const F = (w, s) => `${w} ${s}px Mont, system-ui, sans-serif`;
  const img = src => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; });
  const logo = (a, b, c) => img('data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1322" height="241" viewBox="231 134 8813 1604">' + document.getElementById('lg').innerHTML.replace(/var\(--l1\)/g, a).replace(/var\(--l2\)/g, b).replace(/var\(--l3\)/g, c) + '</svg>'));
  const [lite, dark, sky] = await Promise.all([logo('#ff8268', '#9cc0ff', '#ffffff'), logo(C.coral, C.blue, C.navy), img('blue-sky.webp'), document.fonts.load(F(800, 40)), document.fonts.load(F(500, 24))]);
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const x = cv.getContext('2d');
  const pages = []; let y = 0, no = 0;
  const box = (l, t, w, h, r, f) => { x.fillStyle = f; x.beginPath(); x.roundRect ? x.roundRect(l, t, w, h, r) : x.rect(l, t, w, h); x.fill(); };
  const close = async () => {
    x.fillStyle = C.line; x.fillRect(M, H - 92, CW, 2);
    if (dark) x.drawImage(dark, M, H - 70, 176, 32);
    x.font = F(500, 19); x.fillStyle = C.mute; x.textAlign = 'right'; x.fillText('getskyready.com    ' + no, W - M, H - 46); x.textAlign = 'left';
    pages.push(new Uint8Array(await (await new Promise(r => cv.toBlob(r, 'image/jpeg', .88))).arrayBuffer()));
  };
  const open = () => { no++; x.fillStyle = '#fff'; x.fillRect(0, 0, W, H); y = 100; };
  const room = async h => { if (y + h > END) { await close(); open(); } };
  const wrap = (t, w) => {
    const out = [];
    for (const para of String(t ?? '').split('\n')) {
      let l = '';
      for (let word of para.split(/\s+/).filter(Boolean)) {
        while (x.measureText(word).width > w) { let n = word.length - 1; while (n > 1 && x.measureText(word.slice(0, n)).width > w) n--; if (l) { out.push(l); l = ''; } out.push(word.slice(0, n)); word = word.slice(n); }
        const k = l ? l + ' ' + word : word;
        if (x.measureText(k).width > w) { out.push(l); l = word; } else l = k;
      }
      out.push(l);
    }
    return out;
  };
  const text = async (t, { s = 24, w = 500, c = C.navy, l = M, cw = CW, lh = 1.5, gap = 0 } = {}) => {
    x.font = F(w, s); const L = wrap(t, cw);
    for (const line of L) { await room(s * lh); x.font = F(w, s); x.fillStyle = c; x.fillText(line, l, y + s); y += s * lh; }
    y += gap;
  };
  const h2 = async (t, keep = 150) => { y += 44; await room(keep); await text(t, { s: 34, w: 800, lh: 1.3, gap: 14 }); };
  const n10 = v => Math.max(1, Math.min(10, Math.round(v) || 1)), r = d.report;

  /* cover */
  open();
  x.font = F(700, 38); const head = wrap(r ? r.headline : d.why, r ? CW - 330 : CW).slice(0, 7), hh = Math.max(610, 420 + head.length * 50);
  const g = x.createLinearGradient(0, 0, W, hh); g.addColorStop(0, '#2a59f0'); g.addColorStop(1, '#0b1f6b'); x.fillStyle = g; x.fillRect(0, 0, W, hh);
  if (sky) { const k = Math.max(W / sky.width, hh / sky.height); x.save(); x.beginPath(); x.rect(0, 0, W, hh); x.clip(); x.globalAlpha = .75; x.drawImage(sky, 0, hh - sky.height * k, sky.width * k, sky.height * k); x.restore(); const v = x.createLinearGradient(0, 0, 0, hh); v.addColorStop(0, '#12309ec0'); v.addColorStop(1, '#0b1f6b80'); x.fillStyle = v; x.fillRect(0, 0, W, hh); }
  if (lite) x.drawImage(lite, M, 76, 330, 60);
  x.fillStyle = '#d5e2ff'; x.font = F(600, 24); x.textAlign = 'right'; x.fillText('Interview report', W - M, 116); x.textAlign = 'left';
  x.fillStyle = '#fff'; x.font = F(800, 62); x.fillText(wrap(d.name, CW)[0], M - 3, 252);
  x.fillStyle = '#d5e2ff'; x.font = F(500, 23);
  x.fillText(d.date, M, 298); x.fillText('Interviewer: GetSkyReady AI interviewer', M, 332); x.fillText(wrap(d.status, CW)[0], M, 366);
  let hx = M;
  if (r) { x.fillStyle = '#fff'; x.font = F(800, 170); const sc = String(n10(r.score)); x.fillText(sc, M - 8, 556); const sw = x.measureText(sc).width; x.fillStyle = '#c3d5ff'; x.font = F(600, 38); x.fillText('/ 10', M + sw + 4, 556); hx = M + 330; }
  x.fillStyle = '#fff'; x.font = F(700, 38); head.forEach((t, i) => x.fillText(t, hx, 446 + i * 50));
  y = hh + 12;

  if (r) {
    await h2('The impression you left'); await text(r.impression, { s: 26 });
    await h2('What your answers showed');
    for (const k of r.skills || []) {
      x.font = F(500, 21); const note = k.assessed ? k.note : 'Not covered this time.'; await room(70 + wrap(note, CW).length * 31);
      x.font = F(700, 25); x.fillStyle = C.navy; x.fillText(k.name, M, y + 25);
      box(M + 420, y + 9, 500, 14, 7, C.line); if (k.assessed) box(M + 420, y + 9, 50 * n10(k.score), 14, 7, C.blue);
      x.fillStyle = k.assessed ? C.blue : C.mute; x.textAlign = 'right'; x.fillText(k.assessed ? n10(k.score) + '/10' : '–', W - M, y + 25); x.fillStyle = C.navy; x.textAlign = 'left';
      y += 38; await text(note, { s: 21, c: C.mute, gap: 20 });
    }
    for (const [t, a, c] of [['What worked', r.strengths, C.blue], ['What to improve', r.improvements, C.coral]]) {
      await h2(t); for (const i of a || []) { await room(40); box(M, y + 13, 12, 12, 6, c); await text(i, { l: M + 34, cw: CW - 34, gap: 10 }); }
    }
    await h2('Answer by answer', 320); await text('The stronger versions are examples. Always put in your own true details.', { s: 21, c: C.mute, gap: 18 });
    for (const a of r.answers || []) {
      const lines = (t, w, z, cw) => { x.font = F(w, z); return wrap(t, cw).length; };
      const tall = 24 + lines(a.question, 700, 27, CW - 200) * 36.5 + 14 + [a.checking, a.impression, a.feedback].reduce((n, t) => n + 38 + lines(t, 500, 23, CW) * 34.5, 0) + 116 + lines(a.better, 500, 23, CW - 60) * 35;
      await room(Math.min(tall, END - 110)); x.fillStyle = C.line; x.fillRect(M, y, CW, 2); y += 24;
      const v = { strong: ['Strong', C.blue], okay: ['Okay', '#4a5a86'], weak: ['Needs work', '#c93a20'] }[a.verdict] || ['', C.mute];
      x.font = F(700, 19); const vw = x.measureText(v[0]).width + 36; box(W - M - vw, y, vw, 38, 19, v[1]); x.fillStyle = '#fff'; x.fillText(v[0], W - M - vw + 18, y + 26);
      await text(a.question, { s: 27, w: 700, cw: CW - vw - 30, lh: 1.35, gap: 14 });
      for (const [t, q] of [['What they were checking', a.checking], ['How it came across', a.impression], ['What to change', a.feedback]]) { await room(80); await text(t, { s: 19, w: 700, c: C.blue, lh: 1.45 }); await text(q, { s: 23, gap: 10 }); }
      x.font = F(500, 23); const L = wrap(a.better, CW - 60), bh = 74 + L.length * 35; await room(bh + 30); y += 8;
      box(M, y, CW, bh, 18, C.pale); x.font = F(700, 19); x.fillStyle = C.blue; x.fillText('A stronger way to say it', M + 30, y + 38);
      x.font = F(500, 23); x.fillStyle = C.navy; L.forEach((t, i) => x.fillText(t, M + 30, y + 74 + i * 35)); y += bh + 34;
    }
    x.font = F(600, 26); const N = wrap(r.next, CW - 80), nh = 100 + N.length * 39; y += 20; await room(nh);
    box(M, y, CW, nh, 22, C.blue); x.fillStyle = '#fff'; x.font = F(800, 28); x.fillText('Practise this today', M + 40, y + 56); x.font = F(600, 26); N.forEach((t, i) => x.fillText(t, M + 40, y + 100 + i * 39)); y += nh;
  }
  await h2('Full conversation');
  for (const [who, t] of d.log) { await room(76); await text(who === 'u' ? d.name : 'Interviewer', { s: 19, w: 700, c: who === 'u' ? C.coral : C.blue, lh: 1.45 }); await text(t, { s: 22, gap: 12 }); }
  if (!d.log.length) await text('Nothing was said.', { c: C.mute });
  await close();

  /* minimal PDF: one JPEG per A4 page */
  const parts = [], at = []; let len = 0; const enc = new TextEncoder(), put = b => { b = typeof b === 'string' ? enc.encode(b) : b; parts.push(b); len += b.length; };
  const obj = (n, f) => { at[n] = len; put(n + ' 0 obj\n'); f(); put('\nendobj\n'); };
  put('%PDF-1.4\n'); obj(1, () => put('<</Type/Catalog/Pages 2 0 R>>'));
  obj(2, () => put(`<</Type/Pages/Count ${pages.length}/Kids[${pages.map((_, i) => 3 + i * 3 + ' 0 R').join(' ')}]>>`));
  pages.forEach((p, i) => {
    const n = 3 + i * 3, s = 'q 595 0 0 842 0 0 cm /I Do Q';
    obj(n, () => put(`<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources<</XObject<</I ${n + 2} 0 R>>>>/Contents ${n + 1} 0 R>>`));
    obj(n + 1, () => put(`<</Length ${s.length}>>\nstream\n${s}\nendstream`));
    obj(n + 2, () => { put(`<</Type/XObject/Subtype/Image/Width ${W}/Height ${H}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${p.length}>>\nstream\n`); put(p); put('\nendstream'); });
  });
  const xr = len, n = at.length; put(`xref\n0 ${n}\n0000000000 65535 f \n${at.slice(1).map(o => String(o).padStart(10, '0') + ' 00000 n \n').join('')}trailer\n<</Size ${n}/Root 1 0 R>>\nstartxref\n${xr}\n%%EOF`);
  return new Blob(parts, { type: 'application/pdf' });
};
