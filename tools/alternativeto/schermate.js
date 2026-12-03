// Schermate in inglese per la scheda di AlternativeTo.
// Uso, dalla cartella del repository: CHROMIUM_PATH=… node tools/alternativeto/schermate.js <cartella di uscita>
// Pezzi costruiti nel codice (flangia a 8 fori, piastra quotata, albero, molla): niente file esterni.
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const OUT = path.resolve(process.argv[2] || 'schermate-en'); fs.mkdirSync(OUT, { recursive: true });
const URL = 'file://' + path.resolve(__dirname, '../../index.html') + '?lang=en';

// documenti (eseguiti nella pagina)
function pezzi() {
  const mkSk = () => { const s = Sketch.newSketch(); const pt = (x, y) => { const id = 'p' + (s.next++); s.ents.push({ id, t: 'pt', x, y }); return id; };
    const api = { s, pt,
      line(a, b, extra = {}) { const id = 'l' + (s.next++); s.ents.push({ id, t: 'ln', a, b, ...extra }); return id; },
      poly(P) { const ids = P.map(([x, y]) => pt(x, y)); const L = ids.map((a, i) => api.line(a, ids[(i + 1) % ids.length])); return { ids, L }; },
      circle(x, y, r) { const c = pt(x, y); const id = 'c' + (s.next++); s.ents.push({ id, t: 'ci', c, r }); return { c, id }; },
      center(x0, y0, x1, y1) { return api.line(pt(x0, y0), pt(x1, y1), { cons: true, center: true }); } };
    return api; };
  const doc = name => { const d = Model.newDoc(); d.name = name; d.add = f => { f.id = Model.uid(d, 'F'); f.name = Model.defaultName(d, f.type); d.features.push(f); return f.id; }; return d; };
  const clean = d => { delete d.add; return d; };
  const STD = id => ({ kind: 'std', id });
  // flangia: rivoluzione del mezzo profilo, foro Ø10 e serie circolare di 8
  const flangia = () => { const d = doc('8-Hole Flange'); d.material = 's235';
    const b = mkSk(); b.center(0, -100, 0, 100); b.poly([[15, 0], [60, 0], [60, 15], [30, 15], [30, 40], [15, 40]]);
    const s1 = d.add({ type: 'sketch', plane: STD('front'), sk: b.s }); d.add({ type: 'revolve', sketch: s1, angle: 360 });
    const h = mkSk(); h.circle(45, 0, 5); const s2 = d.add({ type: 'sketch', plane: STD('top'), sk: h.s });
    const cut = d.add({ type: 'cut', sketch: s2, end: 'mid', depth: 200 });
    d.add({ type: 'cpattern', feats: [cut], axis: { kind: 'axis', id: 'y' }, n: 8, angle: 360, equal: true });
    return clean(d); };
  // piastra con lo schizzo completamente definito
  const piastra = () => { const d = doc('Plate'); const b = mkSk(); const { ids, L } = b.poly([[0, 0], [80, 0], [80, 50], [0, 50]]);
    const c = b.circle(40, 25, 10);
    b.s.cons.push({ t: 'coincident', e: [ids[0], 'O'] }, { t: 'horizontal', e: [L[0]] }, { t: 'vertical', e: [L[1]] }, { t: 'horizontal', e: [L[2]] }, { t: 'vertical', e: [L[3]] },
      { t: 'len', e: [L[0]], v: 80 }, { t: 'len', e: [L[1]], v: 50 }, { t: 'hdist', e: [ids[0], c.c], v: 40 }, { t: 'vdist', e: [ids[0], c.c], v: 25 }, { t: 'diameter', e: [c.id], v: 20 });
    const s = d.add({ type: 'sketch', plane: STD('front'), sk: b.s }); d.add({ type: 'extrude', sketch: s, end: 'blind', depth: 10 }); return clean(d); };
  const albero = () => { const d = doc('Shaft'); d.material = 'c40'; const b = mkSk(); b.circle(0, 0, 15);
    const s = d.add({ type: 'sketch', plane: STD('top'), sk: b.s }); d.add({ type: 'extrude', sketch: s, end: 'blind', depth: 90 }); return clean(d); };
  const molla = () => { const d = Model.newDoc(); d.name = 'Spring'; const s = Sketch.newSketch(); s.ents.push({ id: 'c', t: 'pt', x: 0, y: 0 }, { id: 'k', t: 'ci', c: 'c', r: 20 }); s.next = 50;
    const q = Sketch.newSketch(); q.ents.push({ id: 'c', t: 'pt', x: 20, y: 0 }, { id: 'k', t: 'ci', c: 'c', r: 2.5 }); q.next = 50;
    d.features.push({ id: 'F1', name: 'Schizzo1', type: 'sketch', plane: STD('top'), sk: s }, { id: 'F2', name: 'Elica/Spirale1', type: 'curve', sketch: 'F1', def: 'pr', pitch: 12, revs: 6 },
      { id: 'F3', name: 'Schizzo2', type: 'sketch', plane: STD('front'), sk: q }, { id: 'F4', name: 'Estrusione con percorso1', type: 'sweep', sketch: 'F3', curve: 'F2' }); d.next = 5; return d; };
  window.__P = { flangia, piastra, albero, molla };
}

(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH, args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
  const ctx = await b.newContext({ viewport: { width: 1440, height: 860 }, deviceScaleFactor: 1.5, colorScheme: 'light' });
  const page = await ctx.newPage(); const errs = [];
  page.on('pageerror', e => { errs.push(e.message); console.log('ERR', e.message); });
  const start = async () => { await page.goto(URL); await page.waitForFunction(() => window.App && App.r); await page.waitForTimeout(800); await page.evaluate(pezzi); };
  const shot = async n => { await page.addStyleTag({ content: '.toast,#toast{display:none!important}' }).catch(() => {}); await page.mouse.move(2, 500); await page.waitForTimeout(400); await page.screenshot({ path: path.join(OUT, n + '.png') }); console.log('shot', n); };
  const load = async (k, tab = 'features') => { await page.evaluate(([k, tab]) => { App.change(() => { App.doc = __P[k](); App.sel = []; }); App.drawingState = null; App.setCmdTab(tab); App.r.setView(GLView.Renderer.viewQ('iso')); }, [k, tab]); await page.waitForTimeout(800); await page.evaluate(() => { App.r.fit(); document.querySelector('#docName').value = App.doc.name; }); await page.waitForTimeout(700);
    const e = await page.evaluate(() => ({ err: [...App.st.errors.values()], n: App.st.body.length })); if (e.err.length || !e.n) throw new Error(k + ': ' + JSON.stringify(e)); };
  const T = async (n, f) => { try { await f(); } catch (e) { console.log('FALLITO', n, e.message.split('\n')[0]); process.exitCode = 1; await page.evaluate(() => { try { App.closeModal && App.closeModal(); if (App.pm) App.closePM(false); if (App.mode === 'sketch') Sketcher.exit(false); } catch (x) {} }); } };

  await start();
  await T('1 modello', async () => { await load('flangia'); await shot('1-part-modeling'); });
  await T('2 schizzo', async () => { await load('piastra'); await page.evaluate(() => { App.setCmdTab('sketch'); Sketcher.edit(App.doc.features[0]); }); await page.waitForFunction(() => App.mode === 'sketch'); await page.waitForTimeout(1300);
    const st = await page.evaluate(() => Sketch.analyze(Sketcher.session().sk).status); if (st !== 'full') throw new Error('schizzo non completamente definito: ' + st);
    await page.mouse.move(700, 500); await page.keyboard.press('f'); await page.waitForTimeout(800); await page.evaluate(() => { App.r.cam.target = [40, 25, 0]; App.r.cam.scale = 95; App.redraw(); }); await page.waitForTimeout(500); await shot('2-sketch');
    await page.evaluate(() => Sketcher.exit(false)); await page.waitForTimeout(300); });
  await T('3 tavola', async () => { await load('flangia'); await page.evaluate(() => App.setCmdTab('drawing')); await page.waitForTimeout(1200); await page.click('#cmdBar [data-cmd="dAuto"]'); await page.waitForTimeout(800); await shot('3-drawing'); await page.evaluate(() => App.setCmdTab('features')); });
  await T('4 molla', async () => { await load('molla'); await shot('4-helix-sweep'); });
  await T('5 guida', async () => { await load('flangia'); await page.evaluate(() => Guide.open('primo')); await page.waitForTimeout(500); await shot('5-guide');
    await page.evaluate(() => document.querySelectorAll('.guide-close,#guideClose').forEach(x => x.click())); });
  // assieme: flangia e albero, vista esplosa
  await T('6 assieme', async () => {
    await start();
    await page.evaluate(() => { const a = __P.flangia(), s = __P.albero(); App.setProject({ doc: a, drawing: null, project: { active: 'p1', next: 3, assembly: null, parts: [{ id: 'p1' }, { id: 'p2', doc: s, drawing: null }] } }); App.regen(); App.asm.refreshPartSel(); });
    await page.click('[data-ct="assembly"]'); await page.waitForTimeout(200);
    for (const id of ['p1', 'p2']) { await page.click('[data-cmd="insertPart"]'); await page.click(`#asmParts [data-part="${id}"]`); await page.waitForTimeout(300); }
    await page.evaluate(() => { App.change(() => { const a = App.project.assembly; const [f, s] = a.insts; f.pose = { p: [0, 0, 0], q: [1, 0, 0, 0] }; s.pose = { p: [0, -25, 0], q: [1, 0, 0, 0] };
      a.name = 'Flange and Shaft'; const tag = id => App.asm.infos.get(id).st.tags.list.find(t => t.kind === 'rev' && t.prof && Math.abs(t.prof.r0 - 15) < 1e-6 && Math.abs(t.prof.r1 - 15) < 1e-6);
      a.mates.push({ id: 'M1', name: 'Concentrico1', type: 'concentric', a: { inst: f.id, k: 'face', name: tag('p1').name }, b: { inst: s.id, k: 'face', name: tag('p2').name }, s: 1, side: 1, value: 0 });
      a.explode = { on: true, steps: [{ id: 'E1', insts: [s.id], dir: [0, 1, 0], dist: 110 }] }; }); App.regen(); App.r.setView(GLView.Renderer.viewQ('iso')); document.querySelector('#docName').value = App.project.assembly.name; });
    await page.waitForTimeout(700); await page.evaluate(() => App.r.fit()); await page.waitForTimeout(800); const r = await page.evaluate(() => ({ ok: App.asm.last.ok, mates: App.project.assembly.mates.length, bad: document.querySelectorAll('.tmate .badge.err').length })); console.log('assieme', JSON.stringify(r)); if (!r.ok || r.bad) throw new Error('accoppiamento non risolto');
    await shot('6-assembly-exploded'); });
  await b.close();
  if (errs.length) { console.log('errori nella pagina:', errs.length); process.exitCode = 1; }
})().catch(e => { console.error(e); process.exit(1); });
