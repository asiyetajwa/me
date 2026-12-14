// Everhome story film timeline. A scene is a list of items: a voice clip or a pause (for reading a
// caption). Cues run at a time inside an item: a number of seconds, or ['f', fraction of the clip].
const path = require('path');
const { execFileSync } = require('child_process');
const FPS = 30;
const VO = process.env.VO_DIR;
const dur = (id) => Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path.join(VO, `story-${id}.mp3`)]).toString());
const step = (n) => `ST.step('${n}')`;

const SCENES = [
  { id: 'intro', n: '01', t: 'Khadra and Amina', items: [{ gap: 0.6, vo: 'n01', cues: [[0, step('k')], [['f', 0.5], step('a')]] }] },
  { id: 'request', n: '02', t: 'The request', items: [
    { pause: 3.0, cues: [[0.3, step('ask')]] },
    { vo: 'e02', eva: 'English', cues: [[0, step('eva')], [['f', 0.82], step('photos')]] },
    { gap: 0.5, vo: 'n02', cues: [[0.2, step('look')]] }] },
  { id: 'call', n: '03', t: 'Ask her first', items: [
    { vo: 'n03' },
    { gap: 0.4, vo: 'e03a', eva: 'Soomaali', cues: [[0, step('q')]] },
    { pause: 4.2, cues: [[0.2, step('ans')]] },
    { vo: 'e03b', eva: 'Soomaali', cues: [[0, `ST.cls('.convo [data-step="q"], .convo [data-step="ans"]', 'gone'); ${step('q2')}`]] },
    { pause: 2.4, cues: [[0.2, step('ans2')]] },
    { pause: 3.6, cues: [[0, step('share')]] }] },
  { id: 'route', n: '04', t: 'The wrong door', items: [
    { gap: 0.4, vo: 'n04', cues: [[0, step('front')], [['f', 0.3], step('strike')], [['f', 0.52], `${step('route')}; ST.cls('#front-door', 'dim')`]] },
    { pause: 1.4 }] },
  { id: 'roles', n: '05', t: 'Eva and Everhome', items: [
    { vo: 'n05', cues: [[0, step('eva')], [['f', 0.16], step('eh')], [['f', 0.48], step('case')]] },
    { gap: 0.4, vo: 'e05', eva: 'English', cues: [[0.3, step('amina')]] }] },
  { id: 'visit', n: '06', t: 'The visit', items: [
    { vo: 'n06', cues: [[0.6, step('wire')]] },
    { gap: 0.3, vo: 'e06', eva: 'English', cues: [[0.3, step('door')], [['f', 0.55], step('tub')]] },
    { gap: 0.3, vo: 'n06b', cues: [[0, step('tape')]] }] },
  { id: 'clash', n: '07', t: 'The fix that fails before you buy', items: [
    { gap: 0.4, vo: 'n07', cues: [[['f', 0.2], `ST.cls('.plan.clash', 'hit'); ${step('hit')}`], [['f', 0.5], `ST.cls('.plan.clash', 'hit', false); ST.cls('.plan.clash', 'moved'); ${step('move')}`], [['f', 0.76], step('draft')]] },
    { pause: 2.0, cues: [[0.7, `ST.cls('#draftchip', 'done'); ST.text('#draftchip', 'Assessor checked: ready to quote')`]] }] },
  { id: 'see', n: '08', t: "See it before it's built", items: [
    { gap: 0.4, vo: 'n08', cues: [[0, step('a')], [['f', 0.1], `ST.cls('.render-card.sw', 'on'); ST.text('#see-cap', 'After the fixes')`], [['f', 0.3], step('b')], [['f', 0.5], `ST.cls('.see-a', 'gone'); ${step('c')}`], [['f', 0.76], `ST.cls('.see-b', 'gone'); ${step('d')}`]] },
    { pause: 1.4 }] },
  { id: 'quotes', n: '09', t: 'The quote that questions itself', items: [
    { gap: 0.4, vo: 'n09', cues: [[['f', 0.6], `ST.cls('#miss', 'added'); ST.text('#miss', 'Added after Everhome asked')`], [['f', 0.82], step('fund')]] },
    { gap: 0.4, vo: 'e09', eva: 'English' }] },
  { id: 'door', n: '10', t: 'A familiar voice at the door', items: [
    { gap: 0.4, vo: 'n10', cues: [[0, step('paper')], [['f', 0.62], step('crew')]] },
    { gap: 0.4, vo: 'e10', eva: 'Soomaali', cues: [[0, step('say')]] }] },
  { id: 'done', n: '11', t: 'Done has two answers', items: [
    { gap: 0.4, vo: 'n11', cues: [[['f', 0.35], step('installed')]] },
    { gap: 0.4, vo: 'e11', eva: 'Soomaali', cues: [[0, step('ask')]] },
    { pause: 3.2, cues: [[0.2, step('no')]] },
    { vo: 'n11b', cues: [[['f', 0.62], `ST.cls('#kans', 'fixed'); ST.text('#kans', 'Fixed · Khadra closed the case')`]] },
    { pause: 3.4, cues: [[0.2, step('yes')]] }] },
  { id: 'later', n: '12', t: 'Winter, and the months after', items: [
    { gap: 0.4, vo: 'n12', cues: [[0, step('w')], [['f', 0.38], step('m')], [['f', 0.74], step('r')]] }] },
  { id: 'close', n: '', t: '', items: [
    { gap: 0.6, vo: 'n13', cues: [[0, step('l1')], [['f', 0.17], step('l2')], [['f', 0.38], step('l3')], [['f', 0.66], step('end')]] },
    { pause: 3.0 }] },
];

function build() {
  let t = 0;
  const out = [];
  for (const sc of SCENES) {
    const s = { id: sc.id, start: t, cues: [[0, `ST.go('${sc.id}', '${sc.n}', ${JSON.stringify(sc.t)})`]], clips: [] };
    let local = 0.3;
    for (const it of sc.items) {
      local += it.gap ?? 0;
      const len = it.vo ? dur(it.vo) : it.pause;
      if (it.vo) s.clips.push({ id: it.vo, at: t + local });
      if (it.eva) s.cues.push([local, `ST.eva(true, '${it.eva}')`], [local + len, 'ST.eva(false)']);
      for (const [when, code] of it.cues ?? []) s.cues.push([local + (Array.isArray(when) ? when[1] * len : when), code]);
      local += len + (it.vo ? 0.35 : 0);
    }
    s.dur = local + 0.7;
    s.cues.sort((a, b) => a[0] - b[0]);
    t += s.dur;
    out.push(s);
  }
  return { scenes: out, total: t, FPS };
}
module.exports = { build, FPS };
if (require.main === module) {
  const tl = build();
  tl.scenes.forEach((s) => console.log(s.id, s.start.toFixed(1), s.dur.toFixed(1)));
  console.log('total', tl.total.toFixed(1), 'frames', Math.round(tl.total * FPS));
  require('fs').writeFileSync(process.argv[2] ?? 'timeline.json', JSON.stringify(tl, null, 1));
}
