// Everhome product film (English): shots, narration clips and on-screen cues.
// VO_DIR=... node timeline.js out.json. A cue time is seconds into its item (negative = before the clip), or ['f', fraction of the clip].
const path = require('path');
const { execFileSync } = require('child_process');
const FPS = 30;
const VO = process.env.VO_DIR;
const durIn = (dir, id) => Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path.join(dir, `${id}.mp3`)]).toString());
const dur = (id) => durIn(VO, id);
const talk = (sels, on) => sels.map((s) => `F.talk('${s}', ${on})`).join('; ');
const LANG = process.env.LANG_FILM || 'en';
const VO_EN = process.env.VO_EN || VO;
const T = {
  en: { e1: "Hi Helen, it's Eva, Everhome's automated assistant. Which door do you use every day?", r1: 'Oh, the garage. Nobody uses the front.',
    e2: 'The doorway is twenty-nine and a half inches. The tub rim is seventeen.', e3: 'Helen, is it easier to bring the groceries in now?', r2: 'It is. But the rail stops before the last step.' },
  es: { e1: 'Hola, Rafael. Soy Eva, la asistente automática de Everhome. ¿Qué puerta usa usted todos los días?', r1: 'La del garaje. La de enfrente casi nunca la usamos.',
    e2: 'La puerta mide veintinueve pulgadas y media. El borde de la tina, diecisiete.', e3: 'Rafael, ¿ahora le es más fácil entrar con las compras?', r2: 'Sí. Pero la baranda se acaba antes del último escalón.' },
  so: { e1: 'Haye Khadra, waa Eva, kaaliyaha otomaatigga ah ee Everhome. Albaabkee ayaad maalin kasta isticmaashaa?', r1: 'Kan garaashka. Albaabka hore cidna ma isticmaasho.',
    e2: 'Albaabku waa sagaal iyo labaatan inch iyo bar. Cidhifka barkaddu waa toddoba iyo toban inch.', e3: 'Khadra, hadda ma kuu fududaatay inaad raashinka gudaha keento?', r2: 'Haa. Laakiin gacan-qabsigu wuxuu dhammaadaa jaranjarada ugu dambeysa ka hor.' },
}[LANG];
// On-screen words the cues type or show, per film language
const S = {
  en: { rot: ['Dad.', 'Grandma.', 'Grandpa.', 'Mom.'], kt1: 'Talk to Eva', kt2: 'Scan a room', request: "Can someone put a rail on Mom's front steps?",
    reply: 'I can help. Before we plan anything, may I call your mom, Helen, and ask how she gets into the house?', yesChip: 'Yes, Call Her', noChip: 'Not Yet', yesMe: 'Yes, call her',
    doorway: 'Doorway', scanv: '29.5 in', tapev: '29½ in', checked: 'Checked', signed: 'Signed', installed: 'Installed', s3t: 'Extend the rail to the last step' },
  es: { rot: ['Mamá.', 'Abuela.', 'Abuelo.', 'Papá.'], kt1: 'Hable con Eva', kt2: 'Escanee un cuarto', request: '¿Alguien puede poner una baranda en la entrada de mi papá?',
    reply: 'Puedo ayudar. Antes de planear nada, ¿puedo llamar a su papá, Rafael, y preguntarle cómo entra a la casa?', yesChip: 'Sí, Llámelo', noChip: 'Todavía No', yesMe: 'Sí, llámelo',
    doorway: 'Puerta', scanv: '29.5 pulg.', tapev: '29½ pulg.', checked: 'Revisado', signed: 'Firmado', installed: 'Instalado', s3t: 'Alargar la baranda hasta el último escalón' },
  so: { rot: ['Aabo.', 'Ayeeyo.', 'Awoowe.', 'Hooyo.'], kt1: 'La hadal Eva', kt2: 'Sawir qol', request: 'Qof ma gelin karaa gacan-qabsi jaranjarada hore ee hooyo?',
    reply: 'Waan ku caawin karaa. Intaanan waxba qorsheyn, ma wici karaa hooyadaa, Khadra, oo weydiin karaa sida ay guriga u gasho?', yesChip: 'Haa, Wac', noChip: 'Weli Maya', yesMe: 'Haa, wac iyada',
    doorway: 'Albaabka', scanv: '29.5 inch', tapev: '29½ inch', checked: 'La hubiyay', signed: 'La saxiixay', installed: 'La rakibay', s3t: 'Gacan-qabsiga ha gaaro jaranjarada ugu dambeysa' },
}[LANG];
const fill = (code) => code.replace(/@q:(\w+)/g, (_, k) => JSON.stringify(S[k])).replace(/@t:(\w+)/g, (_, k) => S[k]);
// Clip ids are written for English (pen-*, en-*); other films use pes-*/es-* or pso-*/so-*
const clipId = (id) => LANG === 'en' ? id : id.replace(/^pen-/, `p${LANG}-`).replace(/^en-/, `${LANG}-`);


const SCENES = [
  { id: 'thumb', page: 'film', items: [{ pause: 2.6, cues: [
    [0, "F.set('thumb'); F.camNow('thumb', 768, 432, 1); F.cam('thumb', 768, 432, 1.035, 2000)"],
    [1.9, "F.camTo('#thumb-bub', 2.4, 700)"]] }] },
  { id: 'stat', page: 'film', items: [{ gap: 0.15, vo: 'pen-p1', cues: [
    [0, "F.set('stat'); F.camNow('stat', 768, 432, 1.06); F.cam('stat', 768, 432, 1.0, 4800)"],
    [0.9, "document.querySelectorAll('.dots4 i')[0].classList.add('on')"], [1.05, "document.querySelectorAll('.dots4 i')[1].classList.add('on')"],
    [1.2, "document.querySelectorAll('.dots4 i')[2].classList.add('on')"], [1.35, "document.querySelectorAll('.dots4 i')[3].classList.add('on')"],
    [3.6, "document.querySelectorAll('.dots4 i')[3].classList.add('hit')"],
    [4.85, "F.burst('.dots4 i:last-child', '#f6f5f1', () => { F.set('intro'); F.camNow('intro', 768, 432, 1.08); F.cam('intro', 768, 432, 1.0, 3800) })"],
    [5.9, "F.rot(@q:rot, 700)"],
    [8.75, "F.stopRot(); F.burst('#rot', '#b8aeea', () => { F.set('ba1'); F.camToNow('#baA', 1.18, .5, .5); F.cam('ba1', 768, 432, 1.0, 4200); F.place(1300, 780); F.cursor(true) })"],
    [9.6, "F.drag('baA', 100, 0, 2800)"],
    [13.2, 'F.cursor(false)']] }, { pause: 0.3 }] },
  { id: 'listen', page: 'film', items: [{ gap: 0.1, vo: 'pen-p2', cues: [
    [0, "F.kt(@q:kt1, 900)"],
    [2.2, "F.set('inp'); F.camToNow('#field', 2.5, .1, .5)"],
    [2.3, "F.type('#field', @q:request, 3700); F.camTo('#field', 2.5, 3700, .8, .5)"],
    [6.2, "F.camTo('.inpbar', 1.6, 700, .75, .5); F.place(1250, 760); F.cursor(true); F.to('#send', 800)"],
    [7.2, "F.press()"],
    [7.4, "F.burst('#send', '#b8aeea', () => { F.cursor(false); F.set('chat'); F.camToNow('#chatcol', 1.45, .5, .86); F.me(@q:request) })"],
    [8.6, "F.typing(true)"],
    [9.9, "F.typing(false); F.ev(@q:reply); F.camTo('#chatcol', 1.25, 2200, .5, .7)"],
    [12.1, "F.node('<div class=\"chips\"><span class=\"chip\" id=\"yes\">@t:yesChip</span><span class=\"chip x\">@t:noChip</span></div>')"],
    [12.4, "F.place(1250, 780); F.cursor(true); F.to('#yes', 800)"],
    [13.4, "F.press(() => F.me(@q:yesMe))"],
    [14.4, "F.burst('#yes', '#343c5e', () => { F.cursor(false); F.set('call'); F.camNow('call', 768, 432, 1.0); F.cam('call', 768, 380, 1.06, 9000) })"]] },
    { pause: 0.3 }] },
  { id: 'call', page: 'film', items: [
    { pause: 0.5, cues: [[0.3, "F.clock('#ctime')"]] },
    { vo: 'en-e1', eva: ['#eva-call', '#eva-t'], cues: [[0, `F.on('#t-eva'); F.words('#p-eva', ${JSON.stringify(T.e1)}, ${'DUR'})`]] },
    { gap: 0.25, vo: 'en-r1', cues: [[0, `F.on('#bigav', 'speak'); F.on('#t-hel'); F.words('#p-hel', ${JSON.stringify(T.r1)}, ${'DUR'}); F.camTo('#t-hel', 1.5, 1700)`]] },
    { pause: 0.5, cues: [[0, "F.on('#bigav', 'speak', false)"], [0.4, 'F.stopClock()']] }] },
  { id: 'route', page: 'film', items: [{ gap: 0.1, vo: 'pen-p3', cues: [
    [0, "F.set('route'); F.camNow('route', 768, 432, 1.1); F.cam('route', 768, 440, 1.0, 2600)"],
    [0.05, "F.on('#mapsvg', 'drawn')"],
    [2.7, "F.on('#rfront')"], [3.7, "F.on('#xa'); F.on('#xb')"],
    [4.7, "F.on('#rreal')"],
    [6.0, "F.on('#rail'); F.on('#mpin'); F.on('#mtag')"],
    [7.3, "F.revealAt('#mpin')"]] }, { pause: 1.9, cues: [[0.2, "F.cam('route', 768, 432, 1.04, 1600)"]] }] },
  { id: 'consent', page: 'film', items: [{ gap: 0.1, vo: 'pen-p4', cues: [
    [0, "F.set('consent'); F.camToNow('.consentcard', 1.3, .5, .5); F.place(1250, 800); F.cursor(true)"],
    [0.3, "F.to('#tg1', 700)"], [1.05, "F.press(() => F.on('#tg1'))"],
    [1.4, "F.to('#tg2', 600)"], [2.05, "F.press(() => F.on('#tg2'))"],
    [2.4, "F.on('#stamp')"],
    [3.55, "F.cursor(false); F.burst('#stamp', '#e7dcc6', () => { F.set('choose'); F.camToNow('.optgrid', 1.15, .5, .5); F.cam('choose', 768, 432, 1.0, 1600); F.place(1250, 800); F.cursor(true) })"],
    [4.2, "F.to('.opt[data-o=s]', 700)"], [5.0, "F.press(() => F.pick('.opt[data-o=s]'))"],
    [6.2, "F.cursor(false); F.camTo('.optgrid', 1.08, 1800)"]] }, { pause: 0.3 }] },
  { id: 'scan', page: 'film', items: [
    { gap: 0.1, vo: 'pen-p5', cues: [
      [0, "F.kt(@q:kt2, 900)"],
      [1.7, "F.set('scanset'); F.camNow('scanset', 768, 432, 0.9); F.cam('scanset', 768, 432, 1.0, 2400); F.scan()"],
      [3.3, "F.on('#m-door')"],
      [7.5, "F.on('#m-tub'); F.camTo('#m-tub', 1.9, 1400)"]] },
    { gap: 0.3, vo: 'en-e2', eva: ['#eva-scan'], cues: [[0, `F.on('#scan-eva'); F.words('#p-scan', ${JSON.stringify(T.e2)}, DUR); F.camTo('#scan-eva', 1.7, 900)`]] },
    { pause: 0.4 }] },
  { id: 'check', page: 'film', items: [{ gap: 0.1, vo: 'pen-p6', cues: [
    [0, "F.set('check'); F.measure(@q:doorway, @q:scanv); F.camNow('check', 768, 432, 1.12); F.cam('check', 768, 432, 1.0, 2600)"],
    [3.3, 'F.tape(62)'],
    [4.8, "F.plain('#v-tape', @q:tapev); F.on('#n-tape', 'match'); F.on('#matchl')"],
    [6.2, "F.plain('#ck-pill', @q:checked); F.on('#ck-pill', 'draft', false); F.on('#ck-pill', 'ok')"]] }, { pause: 0.6 }] },
  { id: 'plan', page: 'film', items: [{ gap: 0.1, vo: 'pen-p7', cues: [
    [0, "F.set('plan'); F.camToNow('#baP', 1.14, .5, .5); F.cam('plan', 768, 432, 1.0, 2400); F.place(1300, 780); F.cursor(true)"],
    [0.1, "F.drag('baP', 100, 0, 1700)"],
    [2.5, "F.cursor(false); F.on('#fix1')"],
    [3.3, "F.burst('#fix1', '#f6f5f1', () => { F.set('fixes'); F.camNow('fixes', 768, 432, 1.06); F.cam('fixes', 768, 432, 1.0, 1800) })"],
    [3.6, "F.on('#fx1')"], [3.85, "F.on('#fx2')"], [4.1, "F.on('#fx3')"],
    [5.05, "F.burst('#fx3', '#b8aeea', () => { F.set('note'); F.camNow('note', 768, 330, 1.2); F.cam('note', 768, 470, 1.0, 3000) })"]] }, { pause: 0.6 }] },
  { id: 'quotes', page: 'film', items: [{ gap: 0.1, vo: 'pen-p8', cues: [
    [0, "F.set('quotes'); F.camNow('quotes', 768, 432, 1.25); F.cam('quotes', 768, 432, 1.0, 1800)"],
    [1.2, "F.place(1250, 800); F.cursor(true); F.to('#q1 .li', 900, .5, .2)"],
    [2.3, "F.to('#q1 .li', 1100, .5, .9)"],
    [3.5, "F.to('#pick', 600)"], [4.15, "F.press(() => F.on('#pick', 'lime'))"],
    [4.45, "F.cursor(false); F.burst('#pick', '#f6f5f1', () => { F.set('woset'); F.camToNow('.wocard', 1.12, .5, .45); F.cam('woset', 768, 432, 1.0, 2600) })"],
    [4.85, 'F.sign(1900)'],
    [6.9, "F.place(1250, 800); F.cursor(true); F.to('#signbtn', 600)"], [7.55, "F.press(() => { F.plain('#signbtn', @q:signed); F.on('#signbtn', 'lime') })"],
    [7.8, "F.on('#coord'); F.cursor(false); F.camTo('#coord', 1.4, 1300)"]] }, { pause: 0.4 }] },
  { id: 'follow', page: 'film', items: [
    { gap: 0.1, vo: 'pen-p9', cues: [
      [0, "F.set('follow'); F.camToNow('.schedcard', 1.6, .5, .5)"],
      [1.3, "F.plain('#s1', @q:installed); F.on('#s1', 'draft', false); F.on('#s1', 'ok')"]] },
    { gap: 0.35, vo: 'en-e3', eva: ['#eva-ci'], cues: [[-0.3, "F.on('#checkin'); F.camTo('#checkin', 1.55, 800)"], [0, `F.words('#p-ci1', ${JSON.stringify(T.e3)}, DUR)`]] },
    { gap: 0.25, vo: 'en-r2', cues: [[0, `F.words('#p-ci2', ${JSON.stringify(T.r2)}, DUR)`]] },
    { gap: 0.35, vo: 'pen-p10', cues: [[0, "F.camTo('.schedcard', 1.55, 800, .5, .7); F.on('#s3')"], [0.4, "F.type('#s3t', @q:s3t, 1500)"]] },
    { pause: 0.4 }] },
  { id: 'outro', page: 'film', items: [{ gap: 0.1, vo: 'pen-p12', cues: [
    [0, "F.set('outro'); F.camNow('outro', 768, 432, 1.1); F.cam('outro', 768, 432, 1.0, 1600); F.tiles()"],
    [1.15, "F.burst('#tm', '#f6f5f1', () => { F.set('end'); F.camNow('end', 768, 432, 1.04); F.cam('end', 768, 432, 1.0, 2400); F.on('#word') })"]] },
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
      const vo = it.vo ? clipId(it.vo) : null;
      const len = vo ? dur(vo) : it.pause, k = vo && LANG !== 'en' ? len / durIn(VO_EN, it.vo) : 1;
      if (vo) s.clips.push({ id: vo, at: t + local });
      if (it.eva) s.cues.push([local, talk(it.eva, true)], [local + len, talk(it.eva, false)]);
      for (const [when, code] of it.cues ?? []) {
        const at = Array.isArray(when) ? when[1] * len : when > 0 ? when * k : when;
        s.cues.push([Math.max(0, local + at), fill(code).replace(/DUR/g, String(Math.round(len * 1000)))]);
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
