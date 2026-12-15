# Builds the contractor film page (pro.html) from the product film page: same engine,
# styles and shared sets (measured twice, schedule), with the contractor's own scenes.
import re, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
src = (root / 'src.html').read_text()
comp = pathlib.Path('/tmp/claude-0/s/103059718450/scratchpad/comp.css').read_text() if pathlib.Path('/tmp/claude-0/s/103059718450/scratchpad/comp.css').exists() else ''

def section(id_):
    m = re.search(r'<section class="set[^"]*" id="%s">.*?</section>\n' % id_, src, re.S); return m.group(0)

CSS = r'''
/* Contractor film */
#pthumb .mk { position: absolute; left: 96px; top: 84px; display: flex; gap: 12px; align-items: center; font: 600 30px var(--display); letter-spacing: -.02em; color: var(--white); }
#pthumb .mk img { width: 34px; }
#pthumb .kick { position: absolute; left: 96px; top: 214px; font: 700 17px var(--text); letter-spacing: .1em; text-transform: uppercase; color: var(--lavender); }
#pthumb h1 { position: absolute; left: 96px; top: 252px; width: 640px; margin: 0; font: 600 92px/.95 var(--display); letter-spacing: -.045em; color: var(--white); }
#pthumb .fee2 { position: absolute; left: 96px; top: 650px; display: flex; align-items: center; gap: 16px; height: 72px; padding: 0 28px 0 24px; border-radius: 999px; background: var(--lime); }
#pthumb .fee2 b { font: 600 34px var(--display); letter-spacing: -.03em; white-space: nowrap; } #pthumb .fee2 span { font: 500 19px var(--text); color: var(--ink-2); white-space: nowrap; }
/* The job packet: cut list behind, job card in front, the tape across */
#pthumb .pk-sheet { position: absolute; left: 870px; top: 118px; width: 500px; padding: 28px 30px; border-radius: 26px; background: var(--paper); transform: rotate(-5deg); box-shadow: 0 30px 60px rgba(0,0,0,.28); }
#pthumb .pk-sheet h4 { margin: 0 0 14px; font: 600 24px var(--display); letter-spacing: -.02em; }
#pthumb .pk-sheet .pk-r { display: flex; justify-content: space-between; padding: 11px 0; border-top: 1px solid var(--line); font-size: 17px; }
#pthumb .pk-sheet .pk-r b { font-weight: 600; } #pthumb .pk-sheet .pk-r span { color: var(--ink-3); }
#pthumb .pk-card { position: absolute; left: 960px; top: 352px; width: 480px; padding: 26px 28px; border-radius: 28px; background: var(--white); transform: rotate(2deg); box-shadow: 0 34px 70px rgba(0,0,0,.34); }
#pthumb .pk-card .who2 { display: flex; align-items: center; gap: 14px; }
#pthumb .pk-card .who2 img { width: 52px; height: 52px; border-radius: 50%; object-fit: cover; }
#pthumb .pk-card .who2 small { font: 700 13px var(--text); letter-spacing: .08em; text-transform: uppercase; color: var(--ink-3); }
#pthumb .pk-card .who2 em { display: block; font-style: normal; font: 600 18px var(--display); color: var(--ink); text-transform: none; letter-spacing: 0; margin-top: 2px; }
#pthumb .pk-card b.t { display: block; margin: 18px 0 14px; font: 600 34px/1.05 var(--display); letter-spacing: -.03em; }
#pthumb .pk-card .chips3 { display: flex; gap: 8px; flex-wrap: wrap; }
#pthumb .pk-card .chips3 span { height: 34px; padding: 0 13px; display: inline-flex; align-items: center; gap: 7px; border-radius: 999px; background: var(--paper); font: 600 14px var(--text); }
#pthumb .pk-card .chips3 .tick { margin: -3px 0 0; }
#pthumb .pk-tape { position: absolute; left: 820px; top: 690px; width: 640px; height: 64px; transform: rotate(-3deg); }
#pthumb .pk-tape .blade { position: absolute; left: 90px; right: 0; top: 10px; height: 44px; border-radius: 4px; background: var(--lime); border: 2px solid var(--ink); }
#pthumb .pk-tape svg { position: absolute; left: 92px; top: 12px; width: 546px; height: 40px; }
#pthumb .pk-tape .case { position: absolute; left: 0; top: -18px; width: 112px; height: 100px; border-radius: 26px; background: var(--ink); }
#pthumb .pk-tape .case::after { content: ""; position: absolute; left: 34px; top: 28px; width: 44px; height: 44px; border-radius: 50%; border: 3px solid var(--lavender); }
#pthumb .pk-tape .read { position: absolute; right: 22px; top: -50px; height: 40px; padding: 0 14px; display: inline-flex; align-items: center; border-radius: 999px; background: var(--ink); color: var(--white); font: 600 18px var(--display); }

/* Hook: quotes that went nowhere, then one Everhome job */
.slips { position: absolute; left: 468px; top: 168px; width: 600px; }
.slip { position: relative; display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 6px 20px; margin-bottom: 18px; padding: 22px 26px; border-radius: 22px; background: var(--white); box-shadow: 0 14px 34px rgba(20,19,23,.1);
  opacity: 0; transform: translateY(18px); transition: opacity .45s, transform .55s cubic-bezier(.2,.7,.2,1), filter .5s; }
.slip.on { opacity: 1; transform: none; }
.slip b { font: 600 22px var(--display); letter-spacing: -.01em; } .slip small { grid-column: 1; font-size: 16px; color: var(--ink-3); }
.slip .stamp2 { grid-row: 1 / span 2; grid-column: 2; padding: 8px 14px; border: 2.5px solid var(--flame); border-radius: 10px; color: var(--risk-ink); font: 700 14px var(--text); letter-spacing: .08em; text-transform: uppercase;
  transform: rotate(-8deg) scale(1.6); opacity: 0; transition: transform .3s cubic-bezier(.3,1.5,.5,1), opacity .2s; }
.slip.no .stamp2 { transform: rotate(-8deg) scale(1); opacity: 1; }
.slips.gone .slip { opacity: 0; transform: translateX(-120px) rotate(-4deg); filter: blur(2px); }
.slips.gone .slip:nth-child(2) { transition-delay: .08s; } .slips.gone .slip:nth-child(3) { transition-delay: .16s; }
.jobpop { position: absolute; left: 468px; top: 250px; width: 600px; padding: 30px; border-radius: 28px; background: var(--ink); color: var(--white); box-shadow: 0 30px 70px rgba(20,19,23,.3);
  opacity: 0; transform: scale(.92) translateY(20px); transition: opacity .5s, transform .6s cubic-bezier(.3,1.4,.5,1); }
.jobpop.on { opacity: 1; transform: none; }
.jobpop .top { display: flex; justify-content: space-between; align-items: center; }
.jobpop .top span:first-child { font: 600 15px var(--text); letter-spacing: .06em; text-transform: uppercase; color: #c9c6d1; }
.jobpop h3 { margin: 16px 0 6px; font: 600 40px/1.05 var(--display); letter-spacing: -.03em; }
.jobpop p { margin: 0; font-size: 19px; color: #c9c6d1; }
.jobpop .jrow { display: flex; gap: 10px; margin-top: 22px; flex-wrap: wrap; }
.jobpop .jrow span { height: 36px; padding: 0 14px; display: inline-flex; align-items: center; gap: 8px; border-radius: 999px; background: rgba(255,255,255,.1); font: 600 15px var(--text); }
.jobpop .jrow .tick { border-color: var(--lime); margin: -3px 2px 0 0; }

/* Luis */
.luis { position: absolute; left: 448px; top: 176px; width: 640px; padding: 40px; text-align: center; }
.luis .face { width: 168px; height: 168px; margin: 0 auto; border-radius: 50%; overflow: hidden; border: 6px solid var(--white); box-shadow: 0 0 0 2px var(--lavender); }
.luis .face img { width: 100%; height: 100%; object-fit: cover; }
.luis h3 { margin: 22px 0 4px; font: 600 46px var(--display); letter-spacing: -.03em; }
.luis .co { font-size: 21px; color: var(--ink-2); }
.luis .badges { display: flex; gap: 10px; justify-content: center; margin-top: 26px; }
.luis .badges span { height: 40px; padding: 0 18px; display: inline-flex; align-items: center; gap: 9px; border-radius: 999px; background: var(--paper); font: 600 16px var(--text);
  opacity: 0; transform: translateY(10px); transition: opacity .4s, transform .5s cubic-bezier(.3,1.4,.5,1); }
.luis .badges span.on { opacity: 1; transform: none; }
.luis .badges span.lime { background: var(--lime); }

/* The job on Luis's phone */
.jphone { position: absolute; left: 578px; top: 36px; width: 380px; height: 792px; border-radius: 56px; background: #0d0c10; padding: 12px; box-shadow: 0 40px 80px rgba(0,0,0,.4); }
.jphone .scr { position: relative; width: 100%; height: 100%; border-radius: 46px; background: var(--paper); overflow: hidden; }
.jphone .notch { position: absolute; left: 50%; top: 12px; width: 110px; height: 30px; margin-left: -55px; border-radius: 20px; background: #0d0c10; z-index: 5; }
.jphone .banner { position: absolute; left: 12px; right: 12px; top: 54px; z-index: 4; display: flex; gap: 12px; align-items: center; padding: 14px; border-radius: 22px; background: rgba(255,255,255,.96); box-shadow: 0 12px 30px rgba(20,19,23,.18);
  transform: translateY(-140px); transition: transform .6s cubic-bezier(.3,1.3,.5,1); }
.jphone .banner.on { transform: none; }
.jphone .banner .ic { width: 40px; height: 40px; border-radius: 11px; background: var(--ink); display: grid; place-items: center; flex: none; }
.jphone .banner .ic img { width: 22px; }
.jphone .banner b { display: block; font: 600 15px var(--display); } .jphone .banner span { font-size: 14px; color: var(--ink-2); }
.jphone .body { position: absolute; inset: 64px 20px 20px; opacity: 0; transition: opacity .5s; }
.jphone .body.on { opacity: 1; }
.jphone .ph2 { height: 210px; border-radius: 22px; background: url(../everhome-v2/img/rooms/en/garage-before.webp) 40% 30%/cover; position: relative; }
.jphone .ph2 .pill { position: absolute; left: 12px; top: 12px; background: var(--white); }
.jphone h4 { margin: 18px 0 2px; font: 600 26px/1.1 var(--display); letter-spacing: -.02em; }
.jphone .meta { font-size: 15px; color: var(--ink-2); }
.jphone .att { display: flex; align-items: center; gap: 14px; margin-top: 12px; padding: 14px 16px; border-radius: 18px; background: var(--white); opacity: 0; transform: translateX(24px); transition: opacity .4s, transform .5s cubic-bezier(.2,.8,.2,1), background .3s; }
.jphone .att.on { opacity: 1; transform: none; }
.jphone .att .i { width: 38px; height: 38px; border-radius: 12px; background: var(--lav-soft); display: grid; place-items: center; flex: none; }
.jphone .att .i svg { width: 20px; height: 20px; fill: none; stroke: var(--ink); stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.jphone .att b { font: 600 16px var(--display); flex: 1; } .jphone .att em { font-style: normal; font-size: 14px; color: var(--ink-3); }
.jphone .att.hl { background: var(--lime); } .jphone .att.hl .i { background: var(--white); }

/* Cut list */
.cutsheet { position: absolute; left: 343px; top: 96px; width: 850px; padding: 36px 40px; }
.cutsheet .hd { display: flex; justify-content: space-between; align-items: flex-start; }
.cutsheet h3 { margin: 0; font: 600 34px var(--display); letter-spacing: -.025em; }
.cutsheet .sub { margin: 4px 0 0; font-size: 17px; color: var(--ink-2); }
.cutsheet table { width: 100%; margin-top: 26px; border-collapse: collapse; font-size: 19px; }
.cutsheet th { text-align: left; padding: 0 0 12px; font: 700 13px var(--text); letter-spacing: .08em; text-transform: uppercase; color: var(--ink-3); border-bottom: 2px solid var(--ink); }
.cutsheet td { padding: 15px 0; border-bottom: 1px solid var(--line); }
.cutsheet td:nth-child(2), .cutsheet th:nth-child(2) { width: 150px; } .cutsheet td:nth-child(3), .cutsheet th:nth-child(3) { width: 70px; text-align: right; }
.cutsheet td:first-child { font-weight: 600; }
.cutsheet tr.r td { opacity: 0; transition: opacity .35s; } .cutsheet tr.r.on td { opacity: 1; }
.cutsheet .ck { display: inline-block; width: 22px; height: 22px; margin-right: 14px; vertical-align: -4px; border-radius: 7px; border: 2px solid var(--line); position: relative; transition: background .25s, border-color .25s; }
.cutsheet tr.done .ck { background: var(--lime); border-color: var(--ink); }
.cutsheet tr.done .ck::after { content: ""; position: absolute; left: 6px; top: 2px; width: 6px; height: 11px; border: solid var(--ink); border-width: 0 2.5px 2.5px 0; transform: rotate(45deg); }
.cutsheet .foot { display: flex; align-items: center; gap: 10px; margin-top: 20px; font-size: 16px; color: var(--ink-2); }

/* Quote builder */
.qb { position: absolute; left: 418px; top: 86px; width: 700px; padding: 34px 36px; }
.qb .hd { display: flex; justify-content: space-between; align-items: center; }
.qb h3 { margin: 0; font: 600 32px var(--display); letter-spacing: -.025em; }
.qb .sub { margin: 4px 0 18px; font-size: 17px; color: var(--ink-2); }
.qb .ln { display: grid; grid-template-columns: 1fr 150px; align-items: center; gap: 16px; padding: 12px 0; border-bottom: 1px solid var(--line); font-size: 19px; }
.qb .ln span:first-child { font-weight: 600; }
.qb .in2 { height: 48px; border-radius: 14px; border: 1.5px solid var(--line); background: var(--paper); display: flex; align-items: center; justify-content: flex-end; padding: 0 16px; font: 600 21px var(--display); transition: border-color .2s, background .2s; }
.qb .in2.foc { border-color: var(--ink); background: var(--white); }
.qb .tot { display: flex; justify-content: space-between; align-items: baseline; margin-top: 18px; }
.qb .tot span { font: 700 14px var(--text); letter-spacing: .08em; text-transform: uppercase; color: var(--ink-3); }
.qb .tot b { font: 600 52px var(--display); letter-spacing: -.03em; }
.qb .same { display: flex; align-items: center; gap: 10px; margin-top: 14px; padding: 14px 16px; border-radius: 16px; background: var(--lav-soft); font-size: 16px; color: var(--ink-2); }
.qb .same .avs { display: flex; } .qb .same .avs img { width: 30px; height: 30px; border-radius: 50%; border: 2px solid var(--lav-soft); margin-left: -8px; object-fit: cover; } .qb .same .avs img:first-child { margin-left: 0; }
.qb .btn { margin-top: 16px; height: 52px; font-size: 17px; transition: background .3s, color .3s; }
.qb .btn.lime { background: var(--lime); color: var(--ink); }
.caret { display: inline-block; width: 2px; height: 22px; margin-left: 2px; background: var(--ink); vertical-align: -3px; animation: blink 1s steps(1) infinite; }

/* Money: who pays whom */
.flow { position: absolute; left: 268px; top: 130px; width: 1000px; height: 600px; padding: 40px; }
.flow h3 { margin: 0; font: 600 32px var(--display); letter-spacing: -.025em; } .flow .sub { margin: 4px 0 0; font-size: 17px; color: var(--ink-2); }
.flow .node { position: absolute; top: 172px; width: 250px; text-align: center; }
.flow .node img { width: 96px; height: 96px; border-radius: 50%; object-fit: cover; border: 4px solid var(--white); box-shadow: 0 0 0 2px var(--line); }
.flow .node b { display: block; margin-top: 12px; font: 600 21px var(--display); } .flow .node span { font-size: 16px; color: var(--ink-2); }
.flow .n1 { left: 40px; } .flow .n2 { right: 40px; }
.flow .wire { position: absolute; left: 258px; right: 258px; top: 218px; height: 4px; border-radius: 2px; background: var(--line); overflow: hidden; }
.flow .wire i { position: absolute; left: 0; top: 0; bottom: 0; width: 0; background: var(--ink); transition: width 1.2s cubic-bezier(.5,0,.2,1); }
.flow .wire.on i { width: 100%; }
.flow .amt { position: absolute; left: 50%; top: 168px; transform: translateX(-50%) translateY(8px); padding: 10px 18px; border-radius: 999px; background: var(--ink); color: var(--white); font: 600 19px var(--display); white-space: nowrap; opacity: 0; transition: opacity .4s, transform .5s cubic-bezier(.3,1.4,.5,1); }
.flow .amt.on { opacity: 1; transform: translateX(-50%); }
.flow .signed { position: absolute; left: 50%; top: 248px; transform: translateX(-50%); display: flex; gap: 8px; align-items: center; font: 600 16px var(--text); color: var(--ink-2); opacity: 0; transition: opacity .4s; white-space: nowrap; }
.flow .signed.on { opacity: 1; }
.flow .fee { position: absolute; left: 40px; right: 40px; bottom: 40px; display: grid; grid-template-columns: auto 1fr; gap: 6px 22px; align-items: center; padding: 24px 28px; border-radius: 24px; background: var(--lime);
  opacity: 0; transform: translateY(24px); transition: opacity .5s, transform .6s cubic-bezier(.3,1.3,.5,1); }
.flow .fee.on { opacity: 1; transform: none; }
.flow .fee .pct { grid-row: 1 / span 2; font: 600 64px/1 var(--display); letter-spacing: -.04em; }
.flow .fee b { font: 600 24px var(--display); } .flow .fee span { font-size: 17px; color: var(--ink-2); }
.flow .lockline2 { position: absolute; left: 40px; right: 40px; bottom: 184px; display: flex; gap: 10px; align-items: center; justify-content: center; font-size: 16px; color: var(--ink-2); opacity: 0; transition: opacity .4s; }
.flow .lockline2.on { opacity: 1; }
.flow .lockline2 svg { width: 20px; height: 20px; fill: none; stroke: var(--ink); stroke-width: 1.8; }

/* Jo keeps Luis on the tools */
.jocard { position: absolute; left: 448px; top: 110px; width: 640px; padding: 30px; }
.jocard .hd { display: flex; gap: 14px; align-items: center; padding-bottom: 18px; border-bottom: 1px solid var(--line); }
.jocard .hd img { width: 56px; height: 56px; border-radius: 50%; object-fit: cover; }
.jocard .hd b { display: block; font: 600 22px var(--display); } .jocard .hd span { font-size: 16px; color: var(--ink-2); }
.jocard .msg { margin-top: 16px; max-width: 470px; padding: 16px 18px; border-radius: 20px 20px 20px 6px; background: var(--paper); font-size: 19px; line-height: 1.4; }
.jocard .msg.me { margin-left: auto; max-width: 300px; border-radius: 20px 20px 6px 20px; background: var(--ink); color: var(--white); }
.jocard .cal { display: flex; gap: 14px; align-items: center; margin-top: 18px; padding: 16px 18px; border-radius: 18px; border: 1.5px solid var(--ink); }
.jocard .cal .d { width: 58px; text-align: center; border-radius: 12px; background: var(--lime); padding: 6px 0; font: 700 12px var(--text); letter-spacing: .06em; text-transform: uppercase; }
.jocard .cal .d b { display: block; font: 600 26px/1 var(--display); letter-spacing: -.02em; }
.jocard .cal div:last-child b { display: block; font: 600 19px var(--display); } .jocard .cal div:last-child span { font-size: 15px; color: var(--ink-2); }

/* End: apply */
#pend .word { position: absolute; left: 0; right: 0; top: 214px; text-align: center; opacity: 0; transition: opacity .6s; }
#pend .word.on { opacity: 1; }
#pend .wm { display: inline-flex; align-items: center; gap: 18px; font: 600 96px var(--display); letter-spacing: -.045em; }
#pend .wm img { width: 82px; }
#pend p { margin: 18px 0 0; font: 500 30px var(--text); color: var(--ink-2); }
#pend .btn { width: 260px; height: 56px; margin: 36px auto 0; font-size: 19px; transition: background .3s, color .3s; }
#pend .btn.lime { background: var(--lime); color: var(--ink); }
#pend .site { display: inline-block; margin-top: 18px; font: 600 18px var(--text); color: var(--ink-2); }
'''

BODY = r'''<body>
<!-- Thumbnail -->
<section class="set f-night" id="pthumb"><div class="rig">
  <div class="mk"><img src="../everhome-v2/img/everhome-mark-white.svg" alt="">Everhome</div>
  <div class="kick">For contractors</div>
  <h1>Every job arrives measured.</h1>
  <div class="fee2"><b>10 to 12%</b><span>only on work you win</span></div>
  <div class="pk-sheet"><h4>Cut list</h4>
    <div class="pk-r"><b>Stainless handrail, 1½ in</b><span>72 in × 1</span></div>
    <div class="pk-r"><b>Wall brackets</b><span>× 3</span></div>
    <div class="pk-r"><b>Floor post with base plate</b><span>36 in × 1</span></div>
    <div class="pk-r"><b>Concrete anchors</b><span>⅜ in × 8</span></div></div>
  <div class="pk-card"><div class="who2"><img src="../everhome-v2/avatars/avatar-luis.webp" alt=""><small>New job<em>Luis · Riverbend Access Co.</em></small></div>
    <b class="t">Garage rail and step</b>
    <div class="chips3"><span><i class="tick"></i>Room scan</span><span><i class="tick"></i>Photos</span><span><i class="tick"></i>Tape-checked</span></div></div>
  <div class="pk-tape"><div class="blade"></div><svg viewBox="0 0 546 40"><line x1="4.0" y1="0" x2="4.0" y2="18" stroke="#141317" stroke-width="2"/><line x1="17.5" y1="0" x2="17.5" y2="10" stroke="#141317" stroke-width="1.2"/><line x1="31.0" y1="0" x2="31.0" y2="10" stroke="#141317" stroke-width="1.2"/><line x1="44.5" y1="0" x2="44.5" y2="10" stroke="#141317" stroke-width="1.2"/><line x1="58.0" y1="0" x2="58.0" y2="18" stroke="#141317" stroke-width="2"/><text x="58.0" y="36" text-anchor="middle" style="font:700 11px 'Atkinson Hyperlegible Next',sans-serif">1</text><line x1="71.5" y1="0" x2="71.5" y2="10" stroke="#141317" stroke-width="1.2"/><line x1="85.0" y1="0" x2="85.0" y2="10" stroke="#141317" stroke-width="1.2"/><line x1="98.5" y1="0" x2="98.5" y2="10" stroke="#141317" stroke-width="1.2"/><line x1="112.0" y1="0" x2="112.0" y2="18" stroke="#141317" stroke-width="2"/><text x="112.0" y="36" text-anchor="middle" style="font:700 11px 'Atkinson Hyperlegible Next',sans-serif">2</text><line x1="125.5" y1="0" x2="125.5" y2="10" stroke="#141317" stroke-width="1.2"/><line x1="139.0" y1="0" x2="139.0" y2="10" stroke="#141317" stroke-width="1.2"/><line x1="152.5" y1="0" x2="152.5" y2="10" stroke="#141317" stroke-width="1.2"/><line x1="166.0" y1="0" x2="166.0" y2="18" stroke="#141317" stroke-width="2"/><text x="166.0" y="36" text-anchor="middle" style="font:700 11px 'Atkinson Hyperlegible Next',sans-serif">3</text><line x1="179.5" y1="0" x2="179.5" y2="10" stroke="#141317" stroke-width="1.2"/><line x1="193.0" y1="0" x2="193.0" y2="10" stroke="#141317" stroke-width="1.2"/><line x1="206.5" y1="0" x2="206.5" y2="10" stroke="#141317" stroke-width="1.2"/><line x1="220.0" y1="0" x2="220.0" y2="18" stroke="#141317" stroke-width="2"/><text x="220.0" y="36" text-anchor="middle" style="font:700 11px 'Atkinson Hyperlegible Next',sans-serif">4</text><line x1="233.5" y1="0" x2="233.5" y2="10" stroke="#141317" stroke-width="1.2"/><line x1="247.0" y1="0" x2="247.0" y2="10" stroke="#141317" stroke-width="1.2"/><line x1="260.5" y1="0" x2="260.5" y2="10" stroke="#141317" stroke-width="1.2"/><line x1="274.0" y1="0" x2="274.0" y2="18" stroke="#141317" stroke-width="2"/><text x="274.0" y="36" text-anchor="middle" style="font:700 11px 'Atkinson Hyperlegible Next',sans-serif">5</text><line x1="287.5" y1="0" x2="287.5" y2="10" stroke="#141317" stroke-width="1.2"/><line x1="301.0" y1="0" x2="301.0" y2="10" stroke="#141317" stroke-width="1.2"/><line x1="314.5" y1="0" x2="314.5" y2="10" stroke="#141317" stroke-width="1.2"/><line x1="328.0" y1="0" x2="328.0" y2="18" stroke="#141317" stroke-width="2"/><text x="328.0" y="36" text-anchor="middle" style="font:700 11px 'Atkinson Hyperlegible Next',sans-serif">6</text><line x1="341.5" y1="0" x2="341.5" y2="10" stroke="#141317" stroke-width="1.2"/><line x1="355.0" y1="0" x2="355.0" y2="10" stroke="#141317" stroke-width="1.2"/><line x1="368.5" y1="0" x2="368.5" y2="10" stroke="#141317" stroke-width="1.2"/><line x1="382.0" y1="0" x2="382.0" y2="18" stroke="#141317" stroke-width="2"/><text x="382.0" y="36" text-anchor="middle" style="font:700 11px 'Atkinson Hyperlegible Next',sans-serif">7</text><line x1="395.5" y1="0" x2="395.5" y2="10" stroke="#141317" stroke-width="1.2"/><line x1="409.0" y1="0" x2="409.0" y2="10" stroke="#141317" stroke-width="1.2"/><line x1="422.5" y1="0" x2="422.5" y2="10" stroke="#141317" stroke-width="1.2"/><line x1="436.0" y1="0" x2="436.0" y2="18" stroke="#141317" stroke-width="2"/><text x="436.0" y="36" text-anchor="middle" style="font:700 11px 'Atkinson Hyperlegible Next',sans-serif">8</text><line x1="449.5" y1="0" x2="449.5" y2="10" stroke="#141317" stroke-width="1.2"/><line x1="463.0" y1="0" x2="463.0" y2="10" stroke="#141317" stroke-width="1.2"/><line x1="476.5" y1="0" x2="476.5" y2="10" stroke="#141317" stroke-width="1.2"/><line x1="490.0" y1="0" x2="490.0" y2="18" stroke="#141317" stroke-width="2"/><text x="490.0" y="36" text-anchor="middle" style="font:700 11px 'Atkinson Hyperlegible Next',sans-serif">9</text><line x1="503.5" y1="0" x2="503.5" y2="10" stroke="#141317" stroke-width="1.2"/><line x1="517.0" y1="0" x2="517.0" y2="10" stroke="#141317" stroke-width="1.2"/><line x1="530.5" y1="0" x2="530.5" y2="10" stroke="#141317" stroke-width="1.2"/><line x1="544.0" y1="0" x2="544.0" y2="18" stroke="#141317" stroke-width="2"/><text x="544.0" y="36" text-anchor="middle" style="font:700 11px 'Atkinson Hyperlegible Next',sans-serif">10</text></svg><div class="case"></div><div class="read">7½ in · Checked</div></div>
</div></section>
<!-- Hook -->
<section class="set f-paper" id="hook"><div class="rig">
  <div class="slips" id="slips">
    <div class="slip" id="sl1"><b>Bathroom grab bars</b><small>Quote sent 19 days ago</small><span class="stamp2">No reply</span></div>
    <div class="slip" id="sl2"><b>Front step railing</b><small>Quote sent 12 days ago</small><span class="stamp2">No reply</span></div>
    <div class="slip" id="sl3"><b>Ramp to the side door</b><small>Quote sent 6 days ago</small><span class="stamp2">No reply</span></div>
  </div>
  <div class="jobpop" id="jobpop"><div class="top"><span>New job from Everhome</span><span class="pill ok">Measured and checked</span></div>
    <h3>Garage rail and step</h3><p>Apple Valley · Assessor visit done Tue 25 Nov</p>
    <div class="jrow"><span><i class="tick"></i>Room scan</span><span><i class="tick"></i>Photos</span><span><i class="tick"></i>Cut list</span></div></div>
</div></section>
<!-- Luis -->
<section class="set f-lav" id="luisset"><div class="rig">
  <div class="panel white luis"><div class="face"><img src="../everhome-v2/avatars/avatar-luis.webp" alt=""></div>
    <h3>Luis</h3><div class="co">Riverbend Access Co. · Minnesota</div>
    <div class="badges"><span id="bd1"><i class="tick"></i>Licensed</span><span id="bd2"><i class="tick"></i>Insured</span><span class="lime" id="bd3">Everhome network</span></div></div>
</div></section>
<!-- The job on Luis's phone -->
<section class="set f-night" id="jobset"><div class="rig">
  <div class="jphone"><div class="scr"><div class="notch"></div>
    <div class="banner" id="banner"><span class="ic"><img src="../everhome-v2/img/everhome-mark-white.svg" alt=""></span><div><b>New job: Garage rail and step</b><span>Measured, checked, ready to quote</span></div></div>
    <div class="body" id="jbody">
      <div class="ph2"><span class="pill ok">Checked</span></div>
      <h4>Garage rail and step</h4><div class="meta">Helen, 81 · Apple Valley</div>
      <div class="att" id="at1"><span class="i"><svg viewBox="0 0 24 24"><path d="M12 2l9 5v10l-9 5-9-5V7z"/><path d="M12 12l9-5M12 12v10M12 12L3 7"/></svg></span><b>Room scan</b><em>3D</em></div>
      <div class="att" id="at2"><span class="i"><svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="14" rx="3"/><circle cx="12" cy="13" r="3.5"/><path d="M8 6l1.5-2h5L16 6"/></svg></span><b>Photos</b><em>12</em></div>
      <div class="att" id="at3"><span class="i"><svg viewBox="0 0 24 24"><path d="M3 17L17 3l4 4L7 21H3z"/><path d="M13 7l4 4M10 10l2 2M7 13l2 2"/></svg></span><b>Tape-checked numbers</b><em>4</em></div>
      <div class="att" id="at4"><span class="i"><svg viewBox="0 0 24 24"><path d="M6 3h9l4 4v14H6z"/><path d="M9 11h7M9 15h7M9 7h4"/></svg></span><b>Cut list</b><em>5 items</em></div>
    </div></div></div>
</div></section>
<!-- Cut list -->
<section class="set f-paper" id="cutset"><div class="rig">
  <div class="panel white cutsheet">
    <div class="hd"><div><h3>Cut list</h3><p class="sub">Garage rail and step · Helen's home, Apple Valley</p></div><span class="pill ok" style="height:34px;padding:0 16px;font-size:13px">Checked</span></div>
    <table><tr><th>Item</th><th>Size</th><th>Qty</th></tr>
      <tr class="r" id="cr1"><td><span class="ck"></span>Stainless handrail, 1½ in</td><td>72 in</td><td>1</td></tr>
      <tr class="r" id="cr2"><td><span class="ck"></span>Wall brackets</td><td>3 in</td><td>3</td></tr>
      <tr class="r" id="cr3"><td><span class="ck"></span>Floor post with base plate</td><td>36 in</td><td>1</td></tr>
      <tr class="r" id="cr4"><td><span class="ck"></span>Anti-slip step nosing</td><td>36 in</td><td>2</td></tr>
      <tr class="r" id="cr5"><td><span class="ck"></span>Concrete anchors</td><td>⅜ in</td><td>8</td></tr></table>
    <div class="foot"><span class="tick"></span>Numbers checked on site by the assessor</div>
  </div>
</div></section>
''' + section('check') + r'''<!-- Quote builder -->
<section class="set f-lime" id="qbset"><div class="rig">
  <div class="panel white qb">
    <div class="hd"><h3>Your quote</h3><span class="pill draft" style="height:34px;padding:0 16px;font-size:13px">Garage rail and step</span></div>
    <p class="sub">The same lines go to every contractor quoting this job</p>
    <div class="ln"><span>Rail, brackets and post</span><div class="in2" id="q-1"></div></div>
    <div class="ln"><span>Step nosing and anchors</span><div class="in2" id="q-2"></div></div>
    <div class="ln"><span>Labor, about 4 hours</span><div class="in2" id="q-3"></div></div>
    <div class="tot"><span>Total</span><b id="q-tot">$0</b></div>
    <div class="same"><span class="avs"><img src="../everhome-v2/avatars/avatar-luis.webp" alt=""><img src="../everhome-v2/avatars/avatar-rafael.webp" alt=""><img src="../everhome-v2/avatars/avatar-claire.webp" alt=""></span>Three network contractors quote these lines. The family compares like for like.</div>
    <div class="btn" id="q-send">Send Quote</div>
  </div>
</div></section>
<!-- Money -->
<section class="set f-paper" id="flowset"><div class="rig">
  <div class="panel white flow">
    <h3>Who pays whom</h3><p class="sub">Garage rail and step</p>
    <div class="node n1"><img src="../everhome-v2/avatars/avatar-claire.webp" alt=""><b>Claire, for Helen</b><span>The family</span></div>
    <div class="node n2"><img src="../everhome-v2/avatars/avatar-luis.webp" alt=""><b>Riverbend Access Co.</b><span>Luis</span></div>
    <div class="wire" id="wire"><i></i></div>
    <div class="amt" id="amt">$640, paid to Riverbend</div>
    <div class="signed" id="fsigned"><span class="tick"></span>Work order signed with Riverbend</div>
    <div class="lockline2" id="flock"><svg viewBox="0 0 24 24"><rect x="4" y="10" width="16" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>Everhome never holds construction money.</div>
    <div class="fee" id="fee"><span class="pct">10 to 12%</span><b>Everhome's fee</b><span>Only on work you win. Nothing to join, nothing for quotes you lose.</span></div>
  </div>
</div></section>
<!-- Jo -->
<section class="set f-sand" id="joset"><div class="rig">
  <div class="panel white jocard">
    <div class="hd"><img src="../everhome-v2/avatars/avatar-jo.webp" alt=""><div><b>Jo</b><span>Everhome coordinator, for Helen's home</span></div></div>
    <div class="msg fade" id="jm1">Helen confirmed Tuesday at 9. She'll leave the garage open for you.</div>
    <div class="msg fade" id="jm2">I've told Claire. She doesn't need to call you.</div>
    <div class="cal fade" id="jcal"><div class="d">Tue<b>2</b></div><div><b>Garage rail and step</b><span>Helen's home, Apple Valley · 9:00</span></div></div>
    <div class="msg me fade" id="jm3">Perfect. See you Tuesday.</div>
  </div>
</div></section>
''' + section('follow') + r'''<!-- End -->
<section class="set f-paper" id="pend"><div class="rig">
  <div class="word" id="pword"><div class="wm"><img src="../everhome-v2/img/everhome-mark-ink.svg" alt="">Everhome</div><p>Measured jobs. A fair fee. One person in charge.</p>
    <div class="btn" id="apply">Apply to Join</div><div class="site">everhome.pages.dev</div></div>
</div></section>
'''

head, rest = src.split('<body>', 1)
tail = rest[rest.index('<div id="cursor"'):]
tail = tail.replace("F.tx = { today: 'Today', after: 'After the fixes' }; F.baSet('baA', 'courtyard'); F.baSet('baP', 'garage'); F.ticks();", "F.tx = { today: 'Today', after: 'After the fixes' }; F.ticks();")
tail = re.sub(r'<script>\n// Spanish and Somali versions.*?</script>\n', '', tail, flags=re.S)
head = head.replace('<title>Everhome product film (English)</title>', '<title>Everhome contractor film</title>').replace('/*COMP*/', comp + CSS)
# Follow-up set from the contractor's side
body = BODY.replace("<h3 class=\"h\">Helen's schedule</h3><p class=\"sub\">One person in charge: Jo, your coordinator.</p>", "<h3 class=\"h\">Riverbend's jobs</h3><p class=\"sub\">Booked and followed up by Jo, Everhome coordinator.</p>")
body = body.replace("<small>Riverbend · Thu 4 Dec · added by Jo</small>", "<small>Helen's home · Thu 4 Dec · booked by Jo</small>").replace("<small>Riverbend · Tue 2 Dec</small>", "<small>Helen's home · Tue 2 Dec</small>").replace("<small>Riverbend · Wed 3 Dec</small>", "<small>Helen's home · Wed 3 Dec</small>")
# Quote typing helper and money
js = r'''
F.qtype = (sel, val, ms = 600) => { const el = $(sel); el.classList.add('foc'); let i = 0; const s = `$${val}`; const t0 = performance.now();
  const f = (now) => { const n = Math.min(s.length, Math.floor((now - t0) / ms * s.length) + 1); el.innerHTML = s.slice(0, n) + '<span class="caret"></span>'; if (n < s.length) requestAnimationFrame(f); else setTimeout(() => { el.textContent = s; el.classList.remove('foc'); }, 200); };
  requestAnimationFrame(f); };
F.count = (sel, to, ms = 700) => { const el = $(sel), from = +el.textContent.replace(/[^0-9]/g, ''), t0 = performance.now();
  const f = (now) => { const k = Math.min(1, (now - t0) / ms), v = Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3))); el.textContent = `$${v.toLocaleString('en-US')}`; if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
'''
tail = tail.replace('</script>', js + '</script>', 1)
out = head + '<body>\n' + body + tail
(root / 'pro.html').write_text(out)
print('pro.html', len(out))

# Spanish and Somali pages
import sys
sys.path.insert(0, str(root / 'film'))
from pro_i18n import translate
for lang in ('es', 'so'):
    html, missing = translate(out, lang)
    (root / f'pro-{lang}.html').write_text(html)
    print(f'pro-{lang}.html', len(html), 'untranslated:', missing)
