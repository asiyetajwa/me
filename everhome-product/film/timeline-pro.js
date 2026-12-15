// Everhome contractor film (English): Luis and Riverbend Access. VO_DIR=... node timeline-pro.js out.json
// Cue times are seconds into the clip, or ['f', fraction of the clip].
const path = require('path');
const { execFileSync } = require('child_process');
const FPS = 30;
const VO = process.env.VO_DIR;
const dur = (id) => Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path.join(VO, `${id}.mp3`)]).toString());
const talk = (sels, on) => sels.map((s) => `F.talk('${s}', ${on})`).join('; ');
const LANG = process.env.LANG_FILM || 'en';
// On-screen words the cues set, per film language (check-in lines as in the family films)
const S = {
  en: { e3: 'Helen, is it easier to bring the groceries in now?', r2: 'It is. But the rail stops before the last step.', rise: 'Garage step rise', scanv: '7.5 in', tapev: '7½ in',
    checked: 'Checked', sent: 'Quote Sent', installed: 'Installed', s3t: 'Extend the rail to the last step' },
  es: { e3: 'Rafael, ¿ahora le es más fácil entrar con las compras?', r2: 'Sí. Pero la baranda se acaba antes del último escalón.', rise: 'Alto del escalón del garaje', scanv: '7.5 pulg.', tapev: '7½ pulg.',
    checked: 'Revisado', sent: 'Presupuesto Enviado', installed: 'Instalado', s3t: 'Alargar la baranda hasta el último escalón' },
  so: { e3: 'Khadra, hadda ma kuu fududaatay inaad raashinka gudaha keento?', r2: 'Haa. Laakiin gacan-qabsigu wuxuu dhammaadaa jaranjarada ugu dambeysa ka hor.', rise: 'Dhererka jaranjarada garaashka', scanv: '7.5 inch', tapev: '7½ inch',
    checked: 'La hubiyay', sent: 'Qiimaha Waa La Diray', installed: 'La rakibay', s3t: 'Gacan-qabsiga ha gaaro jaranjarada ugu dambeysa' },
}[LANG];
const { e3, r2 } = S;
const q = (k) => JSON.stringify(S[k]);
const clipId = (id) => LANG === 'en' ? id : id.replace(/^pro-/, `pro-${LANG}-`).replace(/^en-/, `${LANG}-`);
const f = (x) => ['f', x];

const SCENES = [
  { id: 'pthumb', page: 'pro', items: [{ pause: 2.4, cues: [[0, "F.set('pthumb'); F.camNow('pthumb', 768, 432, 1); F.cam('pthumb', 768, 432, 1.03, 2400)"]] }] },
  { id: 'hook', page: 'pro', items: [
    { gap: 0.15, vo: 'pro-c1', cues: [
      [0, "F.set('hook'); F.camToNow('#slips', 1.55); F.camTo('#slips', 1.42, 6500)"],
      [0.2, "F.on('#sl1')"], [f(0.2), "F.on('#sl2')"], [f(0.36), "F.on('#sl3')"],
      [f(0.76), "F.on('#sl1', 'no')"], [f(0.83), "F.on('#sl2', 'no')"], [f(0.9), "F.on('#sl3', 'no')"]] },
    { gap: 0.2, vo: 'pro-c2', cues: [
      [0, "F.on('#slips', 'gone')"], [0.35, "F.on('#jobpop'); F.camTo('#jobpop', 1.45, 900)"],
      [f(0.2), "F.burst('#jobpop h3', '#b8aeea', () => { F.set('luisset'); F.camToNow('.luis', 1.55); F.camTo('.luis', 1.42, 3000) })"],
      [f(0.47), "F.on('#bd1')"], [f(0.55), "F.on('#bd2')"], [f(0.66), "F.on('#bd3')"],
      [f(0.97), "F.burst('#bd3', '#343c5e', () => { F.set('jobset'); F.camNow('jobset', 768, 432, 1.0) })"]] }] },
  { id: 'job', page: 'pro', items: [{ gap: 0.15, vo: 'pro-c3', cues: [
    [0, "F.on('#banner')"],
    [0.6, "F.on('#banner', 'on', false); F.on('#jbody'); F.cam('jobset', 768, 470, 1.12, 1600)"],
    [f(0.2), "F.on('#at1')"], [f(0.3), "F.on('#at2')"], [f(0.38), "F.on('#at3')"], [f(0.45), "F.on('#at4')"],
    [f(0.5), "F.place(1100, 760); F.cursor(true); F.to('#at4', 700)"],
    [f(0.64), "F.press(() => F.on('#at4', 'hl'))"],
    [f(0.7), "F.cursor(false); F.burst('#at4', '#f6f5f1', () => { F.set('cutset'); F.camToNow('.cutsheet', 1.34); F.camTo('.cutsheet', 1.26, 2400) })"],
    [f(0.74), "F.on('#cr1')"], [f(0.77), "F.on('#cr2')"], [f(0.8), "F.on('#cr3')"], [f(0.83), "F.on('#cr4')"], [f(0.86), "F.on('#cr5')"]] },
    { pause: 0.2, cues: [[0, "F.on('#cr1', 'done')"]] },
    { pause: 0.15, cues: [[0, "F.on('#cr2', 'done')"]] }, { pause: 0.15, cues: [[0, "F.on('#cr3', 'done')"]] },
    { pause: 0.15, cues: [[0, "F.on('#cr4', 'done')"]] }, { pause: 0.5, cues: [[0, "F.on('#cr5', 'done')"]] }] },
  { id: 'check', page: 'pro', items: [{ gap: 0.05, vo: 'pro-c4', cues: [
    [0, `F.set('check'); F.measure(${q('rise')}, ${q('scanv')}); F.camToNow('.meascard', 1.42); F.camTo('.meascard', 1.3, 2600)`],
    [f(0.42), 'F.tape(TAPE)'],
    [f(0.64), `F.plain('#v-tape', ${q('tapev')}); F.on('#n-tape', 'match'); F.on('#matchl')`],
    [f(0.84), `F.plain('#ck-pill', ${q('checked')}); F.on('#ck-pill', 'draft', false); F.on('#ck-pill', 'ok')`]] }, { pause: 0.4 }] },
  { id: 'quote', page: 'pro', items: [{ gap: 0.05, vo: 'pro-c5', cues: [
    [0, "F.set('qbset'); F.camToNow('.qb', 1.3); F.camTo('.qb', 1.22, 2000)"],
    [0.5, "F.qtype('#q-1', '330', 500); F.count('#q-tot', 330, 500)"],
    [1.35, "F.qtype('#q-2', '70', 400); F.count('#q-tot', 400, 500)"],
    [2.1, "F.qtype('#q-3', '240', 500); F.count('#q-tot', 640, 600)"],
    [f(0.66), "F.place(1250, 800); F.cursor(true); F.to('#q-send', 700)"],
    [f(0.8), `F.press(() => { F.plain('#q-send', ${q('sent')}); F.on('#q-send', 'lime') })`],
    [f(0.9), 'F.cursor(false)']] }, { pause: 0.4 }] },
  { id: 'money', page: 'pro', items: [{ gap: 0.05, vo: 'pro-c6', cues: [
    [0, "F.set('flowset'); F.camToNow('.flow', 1.3); F.camTo('.flow', 1.24, 2400)"],
    [f(0.1), "F.on('#fsigned')"], [f(0.27), "F.on('#wire')"], [f(0.36), "F.on('#amt')"],
    [f(0.5), "F.on('#flock')"], [f(0.6), "F.on('#fee'); F.camTo('#fee', 1.55, 1400)"]] }, { pause: 0.6 }] },
  { id: 'jo', page: 'pro', items: [{ gap: 0.05, vo: 'pro-c7', cues: [
    [0, "F.set('joset'); F.camToNow('.jocard', 1.48); F.camTo('.jocard', 1.38, 2400)"],
    [0.3, "F.on('#jm1')"], [f(0.3), "F.on('#jm2')"], [f(0.5), "F.on('#jcal')"], [f(0.78), "F.on('#jm3')"]] }, { pause: 0.4 }] },
  { id: 'follow', page: 'pro', items: [
    { gap: 0.05, vo: 'pro-c8', cues: [[0, "F.set('follow'); F.camToNow('.schedcard', 1.6, .5, .5)"],
      [1.2, `F.plain('#s1', ${q('installed')}); F.on('#s1', 'draft', false); F.on('#s1', 'ok')`]] },
    { gap: 0.3, vo: 'en-e3', eva: ['#eva-ci'], cues: [[-0.3, "F.on('#checkin'); F.camTo('#checkin', 1.55, 800)"], [0, `F.words('#p-ci1', ${JSON.stringify(e3)}, DUR)`]] },
    { gap: 0.25, vo: 'en-r2', cues: [[0, `F.words('#p-ci2', ${JSON.stringify(r2)}, DUR)`]] },
    { gap: 0.35, vo: 'pro-c9', cues: [[0, `F.camTo('.schedcard', ${LANG === 'so' ? 1.42 : 1.55}, 800, .5, .7); F.on('#s3')`], [0.4, `F.type('#s3t', ${q('s3t')}, 1500)`]] },
    { pause: 0.4 }] },
  { id: 'pend', page: 'pro', items: [{ gap: 0.1, vo: 'pro-c10', cues: [
    [0, "F.set('pend'); F.camToNow('#pword', 1.2); F.camTo('#pword', 1.12, 3000); F.on('#pword')"],
    [f(0.62), "F.place(1150, 780); F.cursor(true); F.to('#apply', 800)"],
    [f(0.82), "F.press(() => F.on('#apply', 'lime'))"]] }, { pause: 2.6, cues: [[0.6, 'F.cursor(false)']] }] },
];

function build() {
  let t = 0; const out = [];
  for (const sc of SCENES) {
    const s = { id: sc.id, page: sc.page, start: t, cues: [], clips: [] }; let local = 0;
    for (const it of sc.items) {
      local += it.gap ?? 0;
      const vo = it.vo ? clipId(it.vo) : null, len = vo ? dur(vo) : it.pause;
      if (vo) s.clips.push({ id: vo, at: t + local });
      if (it.eva) s.cues.push([local, talk(it.eva, true)], [local + len, talk(it.eva, false)]);
      for (const [when, code] of it.cues ?? []) {
        const at = Array.isArray(when) ? when[1] * len : when;
        s.cues.push([Math.max(0, local + at), code.replace(/DUR/g, String(Math.round(len * 1000))).replace('TAPE', process.env.TAPE || '17')]);
      }
      local += len + (it.vo ? 0.25 : 0);
    }
    s.dur = local; s.cues.sort((a, b) => a[0] - b[0]); t += s.dur; out.push(s);
  }
  return { scenes: out, total: t, FPS };
}
module.exports = { build, FPS };
if (require.main === module) {
  const tl = build();
  tl.scenes.forEach((s) => console.log(s.id, s.start.toFixed(1), s.dur.toFixed(1)));
  console.log('total', tl.total.toFixed(1));
  require('fs').writeFileSync(process.argv[2] ?? 'timeline.json', JSON.stringify(tl, null, 1));
}
