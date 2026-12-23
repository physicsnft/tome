/**
 * `tome regions <image>` — draw hotspot regions on an image and get the YAML.
 *
 * Percentage coordinates are fine to write by hand for a diagram you drew yourself, and miserable for a
 * photograph. This opens a one-page local editor: click to place circles, drag for rects, click-click-…-Enter
 * for polygons. The YAML updates live and can be copied straight into a `:::widget type="hotspot"` block.
 */
import { createServer } from 'node:http';
import { readFileSync, existsSync } from 'node:fs';
import { basename, extname, resolve } from 'node:path';

const MIME: Record<string, string> = { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml' };

export function regionsCommand(imagePath: string, assetPath: string | undefined, port = 4380) {
  const file = resolve(imagePath);
  if (!existsSync(file)) { console.error(`No such image: ${file}`); process.exit(1); }
  const mime = MIME[extname(file).toLowerCase()];
  if (!mime) { console.error(`Not an image Tome supports: ${basename(file)}`); process.exit(1); }
  // The path the course will use; guessed from the file location unless given.
  const asset = assetPath ?? (file.includes('/assets/') ? 'assets/' + file.split('/assets/')[1] : `assets/images/${basename(file)}`);

  const server = createServer((req, res) => {
    if (req.url === '/image') { res.writeHead(200, { 'content-type': mime }); return res.end(readFileSync(file)); }
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
    res.end(page(asset));
  });
  server.listen(port, '127.0.0.1', () => {
    console.log(`Region editor: http://127.0.0.1:${port}`);
    console.log(`Image: ${basename(file)}   asset path: ${asset}`);
    console.log('Ctrl-C when you are done.');
  });
}

const page = (asset: string) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Tome — regions</title>
<style>
 :root { color-scheme: light; --paper:#f7f8fa; --panel:#fff; --ink:#1b2030; --muted:#525b70; --rule:#828ba0; --primary:#2b4acb; --on-primary:#fff; }
 @media (prefers-color-scheme: dark) {
   :root { color-scheme:dark; --paper:#12151d; --panel:#1a1e29; --ink:#e6e8ef; --muted:#b9bfcd; --rule:#707e98; --primary:#8fa6ff; --on-primary:#0f1320; }
 }
 * { box-sizing:border-box; }
 body { margin:0; font:16px/1.5 system-ui,sans-serif; color:var(--ink); background:var(--paper); }
 header, .actions, .tools { display:flex; gap:.45rem; align-items:center; flex-wrap:wrap; }
 header { padding:.7rem 1rem; background:var(--panel); justify-content:space-between; }
 button, input, textarea { font:inherit; color:inherit; border:1px solid var(--rule); background:var(--panel); border-radius:7px; }
 button { padding:.3rem .7rem; cursor:pointer; min-height:2.6rem; font-weight:550; }
 button.on, #copy { background:var(--primary); color:var(--on-primary); border-color:var(--primary); }
 button:disabled { opacity:.65; cursor:default; }
 :focus-visible { outline:2px solid var(--primary); outline-offset:2px; }
 main { display:grid; grid-template-columns:minmax(0,1fr) minmax(22rem,26rem); gap:1.2rem; padding:1rem; align-items:start; }
 main > section { min-width:0; }
 .stage { position:relative; background:#fff; border-radius:8px; overflow:hidden; }
 .stage img { width:100%; display:block; }
 svg { position:absolute; inset:0; width:100%; height:100%; cursor:crosshair; touch-action:none; }
 .shape { fill:rgba(43,74,203,.18); stroke:#1638ba; stroke-width:2; vector-effect:non-scaling-stroke; }
 .shape.sel { fill:rgba(194,65,12,.22); stroke:#af380c; }
 textarea { display:block; width:100%; height:clamp(16rem,50vh,32rem); font:14px/1.5 ui-monospace,monospace; padding:.6rem; resize:vertical; }
 ul { list-style:none; padding:0; margin:.4rem 0 1rem; }
 li { display:flex; gap:.4rem; align-items:center; padding:.2rem 0; }
 li input { flex:1; min-width:0; padding:.3rem .4rem; }
 li button { min-width:2.6rem; }
 .hint { color:var(--muted); font-size:.9rem; margin:.55rem 0; }
 #hint { min-height:1.5em; }
 label, h2 { display:block; font-size:1rem; font-weight:650; margin:0 0 .4rem; }
 @media (max-width: 760px) {
   header, main { padding:.7rem; }
   main { grid-template-columns:minmax(0,1fr); }
   button { padding:.3rem .55rem; font-size:.93rem; }
   textarea { font-size:16px; height:18rem; }
 }
</style></head><body>
<header>
  <strong>Regions</strong>
  <div class="actions"><button id="undo">Undo</button><button id="copy">Copy YAML</button></div>
</header>
<main>
  <section>
    <div class="tools" role="group" aria-label="Region shape">
      <button id="t-circle" class="on" aria-pressed="true">Circle</button><button id="t-rect" aria-pressed="false">Rect</button><button id="t-polygon" aria-pressed="false">Polygon</button>
    </div>
    <p class="hint" id="hint">Drag from the centre to size a circle.</p>
    <div class="stage"><img src="/image" alt="Image to annotate"><svg id="ov" viewBox="0 0 100 100" preserveAspectRatio="none"></svg></div>
    <button id="finish" hidden>Finish polygon</button>
  </section>
  <section>
    <h2>Region IDs and labels</h2>
    <ul id="list"></ul>
    <label for="yaml">Hotspot YAML</label>
    <textarea id="yaml" readonly></textarea>
    <p class="hint">Coordinates are percentages of the image box, so they survive any resize.</p>
  </section>
</main>
<script>
const asset = ${JSON.stringify(asset).replaceAll('<', '\\u003c')};
let tool = 'circle', regions = [], draft = null, origin = null, sel = -1;
const ov = document.getElementById('ov'), list = document.getElementById('list'), yaml = document.getElementById('yaml');
const finish = document.getElementById('finish'), undo = document.getElementById('undo'), copy = document.getElementById('copy');
const hints = { circle:'Drag from the centre to size a circle.', rect:'Drag between opposite corners.', polygon:'Tap at least three corners, then finish the polygon.' };
for (const t of ['circle','rect','polygon']) document.getElementById('t-'+t).onclick = () => {
  tool = t; draft = null;
  for (const x of ['circle','rect','polygon']) {
    const button = document.getElementById('t-'+x);
    button.classList.toggle('on', x===t);
    button.setAttribute('aria-pressed', String(x===t));
  }
  document.getElementById('hint').textContent = hints[t]; render();
};
const round = (n) => +n.toFixed(1);
const percent = (n) => Math.min(100, Math.max(0, round(100*n)));
const pos = (e) => {
  const r = ov.getBoundingClientRect();
  return [percent((e.clientX-r.left)/r.width), percent((e.clientY-r.top)/r.height)];
};
ov.addEventListener('pointerdown', (e) => {
  if (!e.isPrimary || e.button !== 0) return;
  const [x,y] = pos(e);
  if (tool === 'polygon') {
    draft = draft ?? { shape:'polygon', at:[] };
    const a = draft.at;
    if (a.at(-2) !== x || a.at(-1) !== y) a.push(x,y);
    render(); return;
  }
  origin = [x,y];
  draft = tool === 'circle' ? { shape:'circle', at:[x,y,1] } : { shape:'rect', at:[x,y,0,0] };
  ov.setPointerCapture(e.pointerId); render();
});
ov.addEventListener('pointermove', (e) => {
  if (!e.isPrimary || !draft || tool === 'polygon') return;
  const [x,y] = pos(e), [x0,y0] = origin;
  if (draft.shape === 'circle') draft.at[2] = Math.max(.1, round(Math.hypot(x-x0, y-y0)));
  else draft.at = [Math.min(x,x0), Math.min(y,y0), round(Math.abs(x-x0)), round(Math.abs(y-y0))];
  drawOverlay();
});
ov.addEventListener('pointerup', (e) => {
  if (!e.isPrimary || !draft || tool === 'polygon') return;
  if (draft.shape === 'rect' && (!draft.at[2] || !draft.at[3])) { draft = null; render(); return; }
  commit();
});
ov.addEventListener('pointercancel', (e) => { if (e.isPrimary) { draft = null; render(); } });
function finishPolygon() { if (tool === 'polygon' && draft && draft.at.length >= 6) commit(); }
ov.addEventListener('dblclick', finishPolygon);
finish.onclick = finishPolygon;
addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && e.target === document.body) finishPolygon();
  if (e.key === 'Escape') { draft = null; render(); }
});
undo.onclick = () => { draft ? draft = null : regions.pop(); render(); };
copy.onclick = async () => {
  try { await navigator.clipboard.writeText(yaml.value); copy.textContent = 'Copied'; }
  catch { yaml.select(); copy.textContent = 'Select and copy'; }
};
function commit() {
  let n = regions.length + 1;
  while (regions.some(r => r.id === 'region-'+n)) n++;
  regions.push({ id:'region-'+n, label:'Region '+n, ...draft });
  draft = null; render();
}
function shapeEl(r, i) {
  const cls = 'shape' + (i === sel ? ' sel' : '');
  if (r.shape === 'circle') return \`<circle class="\${cls}" cx="\${r.at[0]}" cy="\${r.at[1]}" r="\${r.at[2]}"/>\`;
  if (r.shape === 'rect') return \`<rect class="\${cls}" x="\${r.at[0]}" y="\${r.at[1]}" width="\${r.at[2]}" height="\${r.at[3]}"/>\`;
  const pts = r.at.reduce((a,v,j) => j%2 ? (a[a.length-1] += ','+v, a) : (a.push(''+v), a), []);
  return \`<polygon class="\${cls}" points="\${pts.join(' ')}"/>\`;
}
// Overlay and list are redrawn separately: rebuilding the list while a name field has focus would
// destroy the input the author is typing into.
function drawOverlay() {
  ov.innerHTML = regions.map(shapeEl).join('') + (draft ? shapeEl(draft, -2) : '');
  if (draft?.shape === 'polygon') {
    for (let i=0; i<draft.at.length; i+=2) {
      const marker = document.createElementNS(ov.namespaceURI, 'circle');
      marker.setAttribute('cx', draft.at[i]);
      marker.setAttribute('cy', draft.at[i+1]);
      marker.setAttribute('r', '.75');
      marker.setAttribute('class', 'shape sel');
      ov.appendChild(marker);
    }
  }
}
function render() {
  drawOverlay();
  finish.hidden = tool !== 'polygon';
  finish.disabled = !draft || draft.at.length < 6;
  undo.disabled = !regions.length && !draft;
  copy.disabled = !regions.length || !!draft;
  list.replaceChildren();
  if (!regions.length) {
    const empty = document.createElement('li');
    empty.className = 'hint';
    empty.textContent = 'Draw a region on the image to add a label.';
    list.append(empty);
  }
  regions.forEach((r, i) => {
    const li = document.createElement('li');
    li.textContent = r.shape[0].toUpperCase();
    for (const key of ['id','label']) {
      const input = document.createElement('input');
      input.dataset.i = i;
      input.dataset.k = key;
      input.value = r[key];
      input.setAttribute('aria-label', 'Region '+(i+1)+' '+key);
      input.oninput = () => { r[key] = input.value; writeYaml(); };
      input.onfocus = () => { sel = i; drawOverlay(); };
      input.onblur = () => { sel = -1; drawOverlay(); };
      li.append(input);
    }
    const del = document.createElement('button');
    del.dataset.del = i;
    del.textContent = '✕';
    del.setAttribute('aria-label','Delete region '+(i+1));
    del.onclick = () => { regions.splice(i,1); render(); };
    li.append(del); list.append(li);
  });
  writeYaml();
}
function writeYaml() {
  copy.textContent = 'Copy YAML';
  const lines = ['image: ' + JSON.stringify(asset), 'alt: DESCRIBE THE WHOLE IMAGE HERE', 'prompt: |', '  Your question here.', 'regions:'];
  for (const r of regions) {
    lines.push('  - id: ' + JSON.stringify(r.id), '    label: ' + JSON.stringify(r.label), '    shape: ' + r.shape, '    at: [' + r.at.join(', ') + ']');
  }
  lines.push('answer:', '  kind: click', '  accept: [' + JSON.stringify(regions[0]?.id ?? 'region-1') + ']');
  yaml.value = lines.join('\\n');
}
render();
</script></body></html>`;
