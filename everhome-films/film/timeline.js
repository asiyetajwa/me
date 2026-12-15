// Everhome language films: one timeline, timed by each language's recorded clips.
// LANG=en|es|so VO_DIR=... node timeline.js out.json
// A cue time is seconds into the item, ['f', fraction of the clip], or ['c', sentence index, fraction into it].
const path = require('path');
const { execFileSync } = require('child_process');
const FPS = 30;
const LANG = process.env.LANG_FILM || 'en';
const VO = process.env.VO_DIR;
const cfg = require(process.env.FILMS_JSON || '/home/user/Dribble/demos/everhome/films.json').films[LANG];
const text = Object.fromEntries(cfg.clips.map((c) => [c.id, c.text]));
const dur = (id) => Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path.join(VO, `${LANG}-${id}.mp3`)]).toString());

// Subtitle chunks: sentences, long ones split at a comma; timed by length.
function chunks(t) {
  const out = [];
  t.match(/[^.?!]*[.?!]+|\S[^.?!]*$/g).map((x) => x.trim()).filter(Boolean).forEach((s, si) => {
    if (s.length <= 84) { out.push([s, si]); return; }
    const i = s.lastIndexOf(',', Math.ceil(s.length * 0.62));
    if (i > 20) out.push([s.slice(0, i + 1), si], [s.slice(i + 1).trim(), si]); else out.push([s, si]);
  });
  const total = out.reduce((a, [s]) => a + s.length + 6, 0);
  let acc = 0;
  return out.map(([s, si]) => { const at = acc / total; acc += s.length + 6; return [at, s, si]; });
}

const eva = (sel, on) => `ST.cls('${sel}', 'talk', ${on})`;
const SCENES = [
  { id: 'door', items: [{ gap: 0.5, vo: 'n1', sub: true, cues: [[0.3, "ST.step('req')"]] }, { pause: 0.5 }] },
  { id: 'call', items: [
    { pause: 0.5, cues: [[0.1, "ST.step('call')"]] },
    { vo: 'e1', eva: '#eva-h', cues: [[['f', 0.45], "ST.step('q')"]] },
    { gap: 0.25, vo: 'r1', cues: [[0, "ST.step('a')"]] },
    { gap: 0.4, vo: 'n2', sub: true, cues: [[0, "ST.cls('.call', 'on', false); ST.step('route')"]] },
    { pause: 0.8 }] },
  { id: 'scan', items: [
    { gap: 0.3, vo: 'n3', sub: true, cues: [[0, "ST.scan(); ST.step('k')"], [['f', 0.6], "ST.cls('#tape', 'on')"]] },
    { gap: 0.3, vo: 'e2', cues: [[0, "ST.step('mh'); ST.step('m1')"], [['f', 0.52], "ST.step('m2')"]] },
    { pause: 1.0 }] },
  { id: 'plan', items: [
    { gap: 0.2, vo: 'n4', sub: true, cues: [[0, "ST.cls('#ba-garage', 'on')"], [['c', 1], "ST.cls('#ba-garage', 'wipe')"],
      [['c', 2], "ST.cls('#ba-garage', 'on', false); ST.cls('#ba-bath', 'on')"], [['c', 2, 0.6], "ST.cls('#ba-bath', 'wipe')"],
      [['c', 3], "ST.cls('#ba-bath', 'on', false); ST.cls('#ba-hall', 'on')"], [['c', 3, 0.4], "ST.cls('#ba-hall', 'wipe')"], [['c', 4], "ST.cls('#note', 'on')"]] },
    { pause: 2.6 }] },
  { id: 'follow', items: [
    { pause: 0.9, cues: [[0.1, "ST.step('f')"]] },
    { vo: 'e3', eva: '#eva-f', cues: [[0, "ST.step('q')"]] },
    { gap: 0.3, vo: 'r2', cues: [[0, "ST.step('a')"]] },
    { gap: 0.4, vo: 'n5', sub: true, cues: [[0, "ST.step('jo')"], [['f', 0.5], "ST.step('jo2')"]] },
    { pause: 1.0 }] },
  { id: 'close', items: [{ gap: 0.4, vo: 'n6', sub: true }, { pause: 1.0 }] },
  { id: 'end', items: [{ pause: 4.2 }] },
];

function build() {
  let t = 0;
  const out = [];
  for (const sc of SCENES) {
    const s = { id: sc.id, start: t, cues: [[0, `ST.go('${sc.id}'); ST.sub('')`]], clips: [] };
    let local = 0.3;
    for (const it of sc.items) {
      local += it.gap ?? 0;
      const len = it.vo ? dur(it.vo) : it.pause;
      const ch = it.vo ? chunks(text[it.vo]) : [];
      if (it.vo) s.clips.push({ id: it.vo, at: t + local });
      if (it.eva) s.cues.push([local, eva(it.eva, true)], [local + len, eva(it.eva, false)]);
      if (it.sub) { ch.forEach(([f, str]) => s.cues.push([local + f * len, `ST.sub(${JSON.stringify(str)})`])); s.cues.push([local + len + 0.15, "ST.sub('')"]); }
      for (const [when, code] of it.cues ?? []) {
        let at = when;
        if (Array.isArray(when) && when[0] === 'f') at = when[1] * len;
        if (Array.isArray(when) && when[0] === 'c') { const k = ch.findIndex((x) => x[2] === when[1]); const nx = ch.find((x) => x[2] > when[1]); at = (ch[k][0] + (when[2] ?? 0) * ((nx ? nx[0] : 1) - ch[k][0])) * len; }
        s.cues.push([local + at, code]);
      }
      local += len + (it.vo ? 0.3 : 0);
    }
    s.dur = local + 0.5;
    s.cues.sort((a, b) => a[0] - b[0]);
    t += s.dur;
    out.push(s);
  }
  return { lang: LANG, scenes: out, total: t, FPS };
}
module.exports = { build, FPS, chunks };
if (require.main === module) {
  const tl = build();
  tl.scenes.forEach((s) => console.log(s.id, s.start.toFixed(1), s.dur.toFixed(1)));
  console.log('total', tl.total.toFixed(1));
  require('fs').writeFileSync(process.argv[2] ?? 'timeline.json', JSON.stringify(tl, null, 1));
}
