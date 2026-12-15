// Everhome product film (English): shots, narration clips and on-screen cues.
// VO_DIR=... node timeline.js out.json. A cue time is seconds into its item (negative = before the clip), or ['f', fraction of the clip].
const path = require('path');
const { execFileSync } = require('child_process');
const FPS = 30;
const VO = process.env.VO_DIR;
const dur = (id) => Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path.join(VO, `${id}.mp3`)]).toString());
const talk = (sels, on) => sels.map((s) => `F.talk('${s}', ${on})`).join('; ');
const T = {
  e1: "Hi Helen, it's Eva, Everhome's automated assistant. Which door do you use every day?",
  r1: 'Oh, the garage. Nobody uses the front.',
  e2: 'The doorway is twenty-nine and a half inches. The tub rim is seventeen.',
  e3: 'Helen, is it easier to bring the groceries in now?',
  r2: 'It is. But the rail stops before the last step.',
};

const SCENES = [
  { id: 'thumb', page: 'film', items: [{ pause: 2.6, cues: [
    [0, "F.set('thumb'); F.camNow('thumb', 768, 432, 1); F.cam('thumb', 768, 432, 1.035, 2000)"],
    [1.9, "F.camTo('#thumb-bub', 2.4, 700)"]] }] },
  { id: 'landing', page: 'landing', items: [{ gap: 0.15, vo: 'pen-p1', cues: [
    [0, "L.zoom(1.14, 360, 420, 0)"], [0.1, "L.zoom(1, 360, 420, 2600)"],
    [2.9, "L.show(true); L.to('.hero-img .room-comparison', 900, .1, .55)"],
    [5.0, "L.drag('.hero-img .room-comparison', 0, 100, 2600)"],
    [9.0, "L.scroll('#explore', 1300, -10)"],
    [10.6, "L.to('[data-preview=stairs]', 700)"], [11.4, "L.press(() => document.querySelector('[data-preview=stairs]').click())"],
    [12.0, "L.drag('.room-comparison[data-room=stairs]', 8, 96, 1500)"]] }, { pause: 0.2 }] },
  { id: 'listen', page: 'film', items: [{ gap: 0.1, vo: 'pen-p2', cues: [
    [0, "F.kt('Talk to Eva', 900)"],
    [2.2, "F.set('inp'); F.camToNow('#field', 2.5, .1, .5)"],
    [2.3, "F.type('#field', \"Can someone put a rail on Mom's front steps?\", 3700); F.camTo('#field', 2.5, 3700, .8, .5)"],
    [6.2, "F.camTo('.inpbar', 1.6, 700, .75, .5); F.place(1250, 760); F.cursor(true); F.to('#send', 800)"],
    [7.2, "F.press()"],
    [7.4, "F.burst('#send', '#b8aeea', () => { F.cursor(false); F.set('chat'); F.camToNow('#chatcol', 1.45, .5, .86); F.me(\"Can someone put a rail on Mom's front steps?\") })"],
    [8.6, "F.typing(true)"],
    [9.9, "F.typing(false); F.ev('I can help. Before we plan anything, may I call your mom, Helen, and ask how she gets into the house?'); F.camTo('#chatcol', 1.25, 2200, .5, .7)"],
    [12.1, "F.node('<div class=\"chips\"><span class=\"chip\" id=\"yes\">Yes, Call Her</span><span class=\"chip x\">Not Yet</span></div>')"],
    [12.4, "F.place(1250, 780); F.cursor(true); F.to('#yes', 800)"],
    [13.4, "F.press(() => F.me('Yes, call her'))"],
    [14.4, "F.burst('#yes', '#343c5e', () => { F.cursor(false); F.set('call'); F.camNow('call', 768, 432, 1.0); F.cam('call', 768, 380, 1.06, 9000) })"]] },
    { pause: 0.3 }] },
  { id: 'call', page: 'film', items: [
    { pause: 0.5, cues: [[0.3, "F.clock('#ctime')"]] },
    { vo: 'en-e1', eva: ['#eva-call', '#eva-t'], cues: [[0, `F.on('#t-eva'); F.words('#p-eva', ${JSON.stringify(T.e1)}, ${'DUR'})`]] },
    { gap: 0.25, vo: 'en-r1', cues: [[0, `F.on('#t-hel'); F.words('#p-hel', ${JSON.stringify(T.r1)}, ${'DUR'}); F.camTo('#t-hel', 1.5, 1700)`]] },
    { pause: 0.5, cues: [[0.4, 'F.stopClock()']] }] },
  { id: 'route', page: 'film', items: [{ gap: 0.1, vo: 'pen-p3', cues: [
    [0, "F.set('route'); F.camNow('route', 768, 432, 1)"],
    [0.02, "F.camToNow('.routecard .r', 2.0, .28, .5)"],
    [2.7, "F.on('#c-front', 'st')"],
    [4.5, "F.on('#c-gar', 'go'); F.camTo('.routecard', 1.08, 1700, .5, .46)"],
    [6.6, "F.on('#rphoto')"]] }, { pause: 0.4 }] },
  { id: 'consent', page: 'film', items: [{ gap: 0.1, vo: 'pen-p4', cues: [
    [0, "F.set('consent'); F.camToNow('.consentcard', 1.45, .5, .5); F.place(1250, 800); F.cursor(true)"],
    [0.3, "F.to('#tg1', 700)"], [1.05, "F.press(() => F.on('#tg1'))"],
    [1.4, "F.to('#tg2', 600)"], [2.05, "F.press(() => F.on('#tg2'))"],
    [2.4, "F.on('#stamp')"],
    [3.7, "F.camTo('.optgrid', 1.12, 1300, .25, .5)"],
    [4.4, "F.to('.opt[data-o=s]', 800)"], [5.3, "F.press(() => F.pick('.opt[data-o=s]'))"],
    [5.7, "F.camTo('.opt[data-o=s]', 1.8, 1700)"], [6.4, 'F.cursor(false)']] }, { pause: 0.3 }] },
  { id: 'scan', page: 'film', items: [
    { gap: 0.1, vo: 'pen-p5', cues: [
      [0, "F.kt('Scan a room', 900)"],
      [1.7, "F.set('scanset'); F.camNow('scanset', 768, 432, 0.9); F.cam('scanset', 768, 432, 1.0, 2400); F.scan()"],
      [3.3, "F.on('#m-door')"],
      [7.5, "F.on('#m-tub'); F.camTo('#m-tub', 1.9, 1400)"]] },
    { gap: 0.3, vo: 'en-e2', eva: ['#eva-scan'], cues: [[0, `F.on('#scan-eva'); F.words('#p-scan', ${JSON.stringify(T.e2)}, DUR); F.camTo('#scan-eva', 1.7, 900)`]] },
    { pause: 0.4 }] },
  { id: 'check', page: 'film', items: [{ gap: 0.1, vo: 'pen-p6', cues: [
    [0, "F.set('check'); F.camToNow('#tp1', 2.2, .5, .5); F.place(1250, 800); F.cursor(true)"],
    [0.2, "F.to('#tp1', 500)"], [0.75, "F.press(() => F.on('#tp1', 'foc'))"], [0.95, "F.type('#tp1', '29 1/2 in', 700)"], [1.8, "F.on('#tp1', 'foc', false); F.on('#tp1', 'ok')"],
    [1.95, "F.camTo('#tp2', 2.2, 600); F.to('#tp2', 600)"], [2.65, "F.press(() => F.on('#tp2', 'foc'))"], [2.85, "F.type('#tp2', '17 in', 450)"], [3.45, "F.on('#tp2', 'foc', false); F.on('#tp2', 'ok')"],
    [3.6, "F.camTo('#tp3', 2.2, 600); F.to('#tp3', 600)"], [4.3, "F.press(() => F.on('#tp3', 'foc'))"], [4.5, "F.type('#tp3', '7 3/4 in', 600)"], [5.25, "F.on('#tp3', 'foc', false); F.on('#tp3', 'ok')"],
    [5.4, "F.cursor(false); F.camTo('.checkcard', 1.25, 1200, .5, .5)"],
    [6.9, "F.plain('#ck-pill', 'Checked'); F.on('#ck-pill', 'draft', false); F.on('#ck-pill', 'ok'); F.camTo('#ck-pill', 2.6, 900)"]] }, { pause: 0.4 }] },
  { id: 'plan', page: 'film', items: [{ gap: 0.1, vo: 'pen-p7', cues: [
    [0, "F.set('plan'); F.camToNow('#ba', 1.45, .5, .5); F.place(1250, 800); F.cursor(true)"],
    [0.3, 'F.drag(100, 0, 1700)'],
    [2.7, "F.camTo('.plancard', 1.0, 1100, .5, .5)"],
    [3.1, "F.to('.fx[data-f=bath]', 700)"], [3.85, "F.press(() => { F.pick('.fx[data-f=bath]'); F.baSet('bath') })"],
    [4.1, 'F.drag(100, 0, 1100)'],
    [5.4, "F.to('#notebtn', 500)"], [5.95, 'F.press()'],
    [6.1, "F.cursor(false); F.cam('plan', 768, 1290, 1.0, 1300)"],
    [7.5, "F.cam('plan', 1110, 1320, 0.84, 1600)"]] }, { pause: 0.5 }] },
  { id: 'quotes', page: 'film', items: [{ gap: 0.1, vo: 'pen-p8', cues: [
    [0, "F.set('quotes'); F.camNow('quotes', 768, 432, 1.3); F.cam('quotes', 768, 432, 1.0, 1800)"],
    [1.2, "F.place(1250, 800); F.cursor(true); F.to('#q1 .li', 900, .5, .2)"],
    [2.4, "F.to('#q1 .li', 1200, .5, .9)"],
    [3.6, "F.to('#pick', 600)"], [4.3, "F.press(() => F.on('#pick', 'lime'))"],
    [4.6, "F.cam('quotes', 1940, 440, 1.12, 1200)"],
    [5.6, "F.to('#sg', 500, .12, .55)"], [6.1, "F.type('#sg', 'Claire Bennett', 1300)"],
    [7.6, "F.to('#signbtn', 500)"], [8.15, "F.press(() => { F.plain('#signbtn', 'Signed'); F.on('#signbtn', 'lime') })"],
    [8.5, "F.on('#coord'); F.cursor(false); F.camTo('#coord', 1.7, 1300)"]] }, { pause: 0.4 }] },
  { id: 'follow', page: 'film', items: [
    { gap: 0.1, vo: 'pen-p9', cues: [
      [0, "F.set('follow'); F.camToNow('.sc-box', 1.6, .5, .5)"],
      [1.3, "F.plain('#s1', 'Installed'); F.on('#s1', 'draft', false); F.on('#s1', 'ok')"]] },
    { gap: 0.35, vo: 'en-e3', eva: ['#eva-ci'], cues: [[-0.3, "F.on('#checkin'); F.camTo('#checkin', 1.55, 800)"], [0, `F.words('#p-ci1', ${JSON.stringify(T.e3)}, DUR)`]] },
    { gap: 0.25, vo: 'en-r2', cues: [[0, `F.words('#p-ci2', ${JSON.stringify(T.r2)}, DUR)`]] },
    { gap: 0.35, vo: 'pen-p10', cues: [[0, "F.camTo('.sc-box', 1.55, 800, .5, .7); F.on('#s3')"], [0.4, "F.type('#s3t', 'Extend the rail to the last step', 1500)"]] },
    { pause: 0.4 }] },
  { id: 'lang', page: 'film', items: [
    { gap: 0.1, vo: 'pen-p11', cues: [
      [0, "F.set('lang'); F.camNow('lang', 768, 440, 1.45); F.cam('lang', 768, 440, 1.25, 6000); F.place(1250, 800); F.cursor(true)"],
      [5.6, "F.to('.lseg [data-l=so]', 700)"]] },
    { gap: 0.5, vo: 'so-e3', eva: ['#eva-l'], cues: [[-0.2, "F.press(() => F.lang('so', 'Khadra, hadda ma kuu fududaatay inaad raashinka gudaha keento?', 'Eva, calling Khadra'))"]] },
    { gap: 0.9, vo: 'es-e3', eva: ['#eva-l'], cues: [[-0.85, "F.to('.lseg [data-l=es]', 600)"], [-0.2, "F.press(() => F.lang('es', 'Rafael, ¿ahora le es más fácil entrar con las compras?', 'Eva, calling Rafael'))"]] },
    { pause: 0.5, cues: [[0.2, 'F.cursor(false)']] }] },
  { id: 'outro', page: 'film', items: [{ gap: 0.1, vo: 'pen-p12', cues: [
    [0, "F.set('outro'); F.camNow('outro', 768, 432, 1); F.tiles()"],
    [2.1, 'F.tilesIn()'],
    [2.75, "F.burst('#tm', '#f6f5f1', () => { F.set('end'); F.camNow('end', 768, 432, 1.04); F.cam('end', 768, 432, 1.0, 2400); F.on('#word') })"]] },
    { pause: 3.2 }] },
];

function build() {
  let t = 0;
  const out = [];
  for (const sc of SCENES) {
    const s = { id: sc.id, page: sc.page, start: t, cues: [], clips: [] };
    let local = 0;
    for (const it of sc.items) {
      local += it.gap ?? 0;
      const len = it.vo ? dur(it.vo) : it.pause;
      if (it.vo) s.clips.push({ id: it.vo, at: t + local });
      if (it.eva) s.cues.push([local, talk(it.eva, true)], [local + len, talk(it.eva, false)]);
      for (const [when, code] of it.cues ?? []) {
        const at = Array.isArray(when) ? when[1] * len : when;
        s.cues.push([Math.max(0, local + at), code.replace(/DUR/g, String(Math.round(len * 1000)))]);
      }
      local += len + (it.vo ? 0.25 : 0);
    }
    s.dur = local;
    s.cues.sort((a, b) => a[0] - b[0]);
    t += s.dur;
    out.push(s);
  }
  return { scenes: out, total: t, FPS };
}
module.exports = { build, FPS };
if (require.main === module) {
  const tl = build();
  tl.scenes.forEach((s) => console.log(s.id, s.page, s.start.toFixed(1), s.dur.toFixed(1)));
  console.log('total', tl.total.toFixed(1));
  require('fs').writeFileSync(process.argv[2] ?? 'timeline.json', JSON.stringify(tl, null, 1));
}
