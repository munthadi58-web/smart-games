"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

type Thing = { id: number; lane: number; y: number; kind: "raven" | "hawk" | "drone" | "star" | "shield" | "magnet" };

function VoltBug({ damaged = false }: { damaged?: boolean }) {
  return (
    <svg className="volt-bug" viewBox="0 0 112 112" role="img" aria-label="Volt the electric runner">
      <defs>
        <linearGradient id="voltShell" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff36a"/><stop offset=".42" stopColor="#ffb52e"/><stop offset="1" stopColor="#f06a20"/></linearGradient>
        <linearGradient id="voltWing" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#d9ffff" stopOpacity=".95"/><stop offset="1" stopColor="#35d9ff" stopOpacity=".12"/></linearGradient>
        <filter id="voltGlow"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      </defs>
      <ellipse cx="56" cy="99" rx="28" ry="7" fill="#00121d" opacity=".35"/>
      <path d="M42 42C15 8 3 30 23 57c7 10 17 11 25 7M70 42C97 8 109 30 89 57c-7 10-17 11-25 7" fill="url(#voltWing)" stroke="#a8f8ff" strokeWidth="3" opacity=".9">
        <animate attributeName="d" dur=".22s" repeatCount="indefinite" values="M42 42C15 8 3 30 23 57c7 10 17 11 25 7M70 42C97 8 109 30 89 57c-7 10-17 11-25 7;M42 42C18 27 14 48 25 59c7 7 16 9 23 5M70 42C94 27 98 48 87 59c-7 7-16 9-23 5;M42 42C15 8 3 30 23 57c7 10 17 11 25 7M70 42C97 8 109 30 89 57c-7 10-17 11-25 7"/>
      </path>
      <path d="M37 73 25 91l18-5 8 13 6-17M75 73l12 18-18-5-8 13-6-17" fill="none" stroke="#f58a24" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
      <ellipse cx="56" cy="59" rx="29" ry="32" fill="url(#voltShell)" stroke="#ffe98b" strokeWidth="3" filter="url(#voltGlow)"/>
      <path d="M43 35Q56 22 69 35" fill="none" stroke="#fff6b3" strokeWidth="4" strokeLinecap="round"/>
      <path d="M45 57q5-9 10 0M61 57q5-9 10 0" fill="none" stroke="#26354a" strokeWidth="4" strokeLinecap="round"/>
      <path d="M49 69q7 7 14 0" fill="none" stroke="#8a341d" strokeWidth="3" strokeLinecap="round"/>
      <circle cx="35" cy="64" r="5" fill="#ff7b65" opacity=".8"/><circle cx="77" cy="64" r="5" fill="#ff7b65" opacity=".8"/>
      <path d="M56 25v-9m-7 2 7-8 7 8" fill="none" stroke="#fff27a" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
      {damaged && <path d="m42 45 8 8-7 8 12 8" fill="none" stroke="#fff" strokeWidth="3"/>}
    </svg>
  );
}

function NeonBirdSprite({ kind }: { kind: "raven" | "hawk" | "drone" }) {
  const palette = kind === "raven"
    ? { main: "#a43cff", light: "#edb4ff", dark: "#24104c", eye: "#ff4df0" }
    : kind === "hawk"
    ? { main: "#00d9ff", light: "#c4fbff", dark: "#073c65", eye: "#fff36a" }
    : { main: "#65ff9b", light: "#d4ffe5", dark: "#064b42", eye: "#ff4df0" };
  return (
    <svg viewBox="0 0 112 82" className={"crow-sprite bird-" + kind} role="img" aria-label={kind + " neon sky bird"}>
      <defs>
        <linearGradient id={"bird-grad-" + kind} x1="0" y1="0" x2="1" y2="1"><stop stopColor={palette.light}/><stop offset=".45" stopColor={palette.main}/><stop offset="1" stopColor={palette.dark}/></linearGradient>
        <filter id={"bird-glow-" + kind}><feGaussianBlur stdDeviation="3.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      </defs>
      <ellipse cx="55" cy="73" rx="31" ry="5" fill="#050a22" opacity=".4"/>
      {kind === "raven" ? <>
        <path d="M44 37Q13 1 3 18Q17 22 12 43Q24 33 34 56L47 61M69 37Q99 1 109 18Q95 22 100 43Q88 33 78 56L65 61" fill={"url(#bird-grad-" + kind + ")"} stroke={palette.light} strokeWidth="2.5" filter={"url(#bird-glow-" + kind + ")"} />
        <path d="M43 43Q18 22 13 31M43 50Q23 37 17 45M69 43Q94 22 99 31M69 50Q89 37 95 45" fill="none" stroke={palette.light} strokeWidth="2" opacity=".8"/>
        <path d="M42 39Q47 16 64 18Q83 19 84 41Q81 61 62 64Q40 59 38 44Z" fill={"url(#bird-grad-" + kind + ")"} stroke={palette.light} strokeWidth="2"/>
        <path d="m80 38 25 8-24 8q7-8-1-16Z" fill="#ffbd59" stroke="#fff0a4" strokeWidth="2"/>
      </> : kind === "hawk" ? <>
        <path d="M45 39Q18 2 2 12Q13 34 29 49L43 58M67 39Q94 2 110 12Q99 34 83 49L69 58" fill={"url(#bird-grad-" + kind + ")"} stroke={palette.light} strokeWidth="3" filter={"url(#bird-glow-" + kind + ")"} />
        <path d="M42 38 15 22 35 48M70 38 97 22 77 48" fill="none" stroke={palette.light} strokeWidth="3"/>
        <path d="M43 35Q54 13 70 30L82 48 63 64 39 49Z" fill={"url(#bird-grad-" + kind + ")"} stroke={palette.light} strokeWidth="2"/>
        <path d="m70 37 15 5-13 12-8-10Z" fill="#ffda65" stroke="#fff4ac" strokeWidth="2"/>
      </> : <>
        <path d="M42 35 15 12 10 37 37 48M70 35 97 12 102 37 75 48" fill={"url(#bird-grad-" + kind + ")"} stroke={palette.light} strokeWidth="3" filter={"url(#bird-glow-" + kind + ")"} />
        <path d="M42 37 31 17 53 27 69 27 91 17 80 37" fill="none" stroke={palette.light} strokeWidth="3"/>
        <path d="M42 34 56 25 70 34 77 53 56 65 35 53Z" fill={"url(#bird-grad-" + kind + ")"} stroke={palette.light} strokeWidth="2"/>
        <circle cx="56" cy="43" r="8" fill="#071b2d" stroke={palette.light} strokeWidth="2"/><path d="m53 42 6 0-3 5Z" fill={palette.eye}/>
      </>}
      {kind !== "drone" && <><circle cx="70" cy="34" r="8" fill={palette.eye} opacity=".35" filter={"url(#bird-glow-" + kind + ")"} /><circle cx="70" cy="34" r="4" fill={palette.eye}/><circle cx="71" cy="33" r="1.5" fill="#fff"/></>}
      <path d="M48 60 43 70m18-9 4 9" stroke={palette.light} strokeWidth="3" strokeLinecap="round"/>
      <path d="m42 70-6 3m6-3 5 3m18-3-5 3m5-3 5 3" stroke={palette.light} strokeWidth="2" strokeLinecap="round"/>
    </svg>
  );
}
function StarSprite() {
  return <svg viewBox="0 0 64 64" className="star-sprite" aria-label="Energy star"><defs><linearGradient id="starGold" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fffca2"/><stop offset=".55" stopColor="#ffc52e"/><stop offset="1" stopColor="#ff7a18"/></linearGradient></defs><path d="m32 3 8 19 20 2-15 13 5 20-18-11-18 11 5-20L4 24l20-2Z" fill="url(#starGold)" stroke="#fff5a8" strokeWidth="3" strokeLinejoin="round"/><circle cx="32" cy="31" r="5" fill="#fff9d1"/></svg>;
}

export default function WireRunnerPage() {
  const router = useRouter();
  const [running, setRunning] = useState(false);
  const [paused, setPaused] = useState(false);
  const [power, setPower] = useState<"shield" | "magnet" | null>(null);
  const powerUntil = useRef(0);
  const [over, setOver] = useState(false);
  const [lane, setLane] = useState(1);
  const [things, setThings] = useState<Thing[]>([]);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [flash, setFlash] = useState(false);
  const laneRef = useRef(1);
  const scoreRef = useRef(0);
  const nextId = useRef(1);
  const touchX = useRef<number | null>(null);
  const thingsRef = useRef<Thing[]>([]);
  const speedRef = useRef(1);

  const endGame = useCallback(() => {
    setRunning(false);
    setOver(true);
    setFlash(true);
    setBest(old => {
      const n = Math.max(old, scoreRef.current);
      try { localStorage.setItem("sg-best-wire-runner", String(n)); } catch {}
      return n;
    });
    window.setTimeout(() => setFlash(false), 500);
  }, []);

  const move = (d: number) => {
    if (!running || paused) return;
    const n = Math.max(0, Math.min(2, laneRef.current + d));
    laneRef.current = n;
    setLane(n);
  };

  const start = () => {
    laneRef.current = 1;
    scoreRef.current = 0;
    nextId.current = 1;
    setLane(1);
    thingsRef.current = [];
    setThings([]);
    setScore(0);
    speedRef.current = 1;
    setSpeed(1);
    setOver(false);
    setPaused(false);
    setPower(null);
    powerUntil.current = 0;
    setRunning(true);
  };

  useEffect(() => {
    try { setBest(Number(localStorage.getItem("sg-best-wire-runner") || 0)); } catch {}
  }, []);

  useEffect(() => {
    if (!running || paused) return;
    let lastFrame = performance.now();
    let spawnClock = 0;
    let scoreClock = 0;
    const key = (e: KeyboardEvent) => {
      if (["ArrowLeft", "a", "A"].includes(e.key)) { e.preventDefault(); move(-1); }
      if (["ArrowRight", "d", "D"].includes(e.key)) { e.preventDefault(); move(1); }
    };
    window.addEventListener("keydown", key);
    const timer = window.setInterval(() => {
      const now = performance.now();
      const dt = Math.min((now - lastFrame) / 1000, 0.06);
      lastFrame = now;
      spawnClock += dt * 1000;
      scoreClock += dt * 1000;
      const pace = speedRef.current;
      let next = thingsRef.current.map(x => ({ ...x, y: x.y + dt * 72 * pace })).filter(x => x.y < 112);
      if (powerUntil.current && now > powerUntil.current) { powerUntil.current = 0; setPower(null); }
      const hit = next.find(x => ["raven", "hawk", "drone"].includes(x.kind) && x.lane === laneRef.current && x.y > 81 && x.y < 91);
      if (hit) {
        if (powerUntil.current > now && power === "shield") { next = next.filter(x => x.id !== hit.id); powerUntil.current = 0; setPower(null); setFlash(true); window.setTimeout(() => setFlash(false), 180); }
        else { endGame(); return; }
      }
      const collectedPower = next.find(x => (x.kind === "shield" || x.kind === "magnet") && x.lane === laneRef.current && x.y > 81 && x.y < 91);
      if (collectedPower) { setPower(collectedPower.kind as "shield" | "magnet"); powerUntil.current = now + 6500; next = next.filter(x => x.id !== collectedPower.id); }
      const collected = next.filter(x => x.kind === "star" && (x.lane === laneRef.current || (powerUntil.current > now && power === "magnet")) && x.y > 81 && x.y < 91).length;
      if (collected) {
        scoreRef.current += collected * 5;
        setScore(scoreRef.current);
        next = next.filter(x => !(x.kind === "star" && x.lane === laneRef.current && x.y > 81 && x.y < 91));
      }
      if (spawnClock >= Math.max(470, 980 / pace)) {
        const roll = Math.random();
        const kind: Thing["kind"] = roll < .055 ? "shield" : roll < .105 ? "magnet" : roll < .40 ? "star" : (["raven", "hawk", "drone"] as const)[Math.floor(Math.random() * 3)];
        next.push({ id: nextId.current++, lane: Math.floor(Math.random() * 3), y: -12, kind });
        spawnClock = 0;
      }
      if (scoreClock >= 1000) {
        scoreRef.current += Math.floor(scoreClock / 1000);
        setScore(scoreRef.current);
        scoreClock %= 1000;
        const nextSpeed = Math.min(2.4, 1 + Math.floor(scoreRef.current / 18) * .055);
        speedRef.current = nextSpeed;
        setSpeed(nextSpeed);
      }
      thingsRef.current = next;
      setThings(next);
    }, 32);
    return () => { window.removeEventListener("keydown", key); window.clearInterval(timer); };
  }, [running, paused, endGame, power]);

  return (
    <main className={"wr-page" + (flash ? " wr-flash" : "")}>
      <div className="wr-ambient wr-ambient-one" /><div className="wr-ambient wr-ambient-two" />
      <header className="wr-head">
        <button className="wr-back" onClick={() => router.push("/")}><span>‹</span> SMART GAMES</button>
        <div className="wr-brand"><span className="wr-brand-mark">✦</span><span>SMART GAMES <small>ARCADE LAB</small></span></div>
        <span className="wr-edition">ORIGINAL GAME <i>●</i></span>
      </header>
      <section className="wr-shell">
        <div className="wr-cover-art"><img src="/wire-runner-cover.svg?v=2" alt="Wire Runner — The Electric Skyway cover" width="1200" height="675" loading="eager" fetchPriority="high" /></div>
        <div className="wr-kicker"><span /> THE ELECTRIC SKYWAY <span /></div>
        <h1>WIRE <b>RUNNER</b></h1>
        <p className="wr-sub">One tiny hero. Three high-voltage lines. Endless adventure.</p>
        <div className="wr-stats">
          <div className="wr-stat"><span className="wr-stat-icon">✦</span><div><small>YOUR SCORE</small><strong>{String(score).padStart(4, "0")}</strong></div></div>
          <div className="wr-stat"><span className="wr-stat-icon wr-best-icon">♛</span><div><small>PERSONAL BEST</small><strong>{String(best).padStart(4, "0")}</strong></div></div>
          <div className="wr-stat"><span className="wr-stat-icon wr-speed-icon">⚡</span><div><small>WIRE SPEED</small><strong>{speed.toFixed(1)}<em>x</em></strong></div></div>
        </div>

        <div className="wr-stage" onTouchStart={e => { touchX.current = e.touches[0].clientX; }} onTouchEnd={e => { if (touchX.current !== null) { const dx = e.changedTouches[0].clientX - touchX.current; if (Math.abs(dx) > 25) move(dx > 0 ? 1 : -1); touchX.current = null; } }}>
          <div className="wr-sky-glow" />
          <div className="wr-sun"><span /></div>
          <div className="wr-cloud wr-cloud-a"><i /><i /><i /></div><div className="wr-cloud wr-cloud-b"><i /><i /><i /></div>
          <div className="wr-horizon-grid" /><div className="wr-holo-tower holo-a"><i /><b /></div><div className="wr-holo-tower holo-b"><i /><b /></div><div className="wr-holo-tower holo-c"><i /><b /></div>
          <div className="wr-mountain wr-mountain-back" /><div className="wr-mountain wr-mountain-front" />
          <div className="wr-city">{Array.from({ length: 13 }, (_, i) => <i key={i} style={{ height: (48 + ((i * 37) % 94)) + "px" }}><b /><b /><b /><b /></i>)}</div>
          <div className="wr-ground"><span>SKYWAY • SECTOR 07</span><span>KEEP MOVING</span></div>
          {[0, 1, 2].map(l => <div key={l} className={"wr-wire wire-" + l}><i /><b /></div>)}
          <div className="wr-wire-cross wr-cross-a" /><div className="wr-wire-cross wr-cross-b" />
          <div className="wr-speed-lines"><i /><i /><i /><i /><i /><i /><i /><i /></div>
          {things.map(x => <div key={x.id} className={"wr-thing " + (x.kind !== "star" ? "wr-crow" : "wr-star")} style={{ left: (16.5 + x.lane * 33.5) + "%", top: x.y + "%" }}>{x.kind === "star" ? <StarSprite /> : x.kind === "shield" ? <span className="wr-power-token shield-token">⬡</span> : x.kind === "magnet" ? <span className="wr-power-token magnet-token">⌁</span> : <NeonBirdSprite kind={x.kind as "raven" | "hawk" | "drone"} />}</div>)}
          <div className={"wr-runner" + (running ? " is-running" : "")} style={{ left: (16.5 + lane * 33.5) + "%", top: "86%" }}><div className="wr-runner-aura" /><VoltBug /></div>
          {!running && <div className="wr-overlay"><div className="wr-panel">
            <div className="wr-panel-top"><span>{over ? "RUN COMPLETE" : "WELCOME TO THE SKYWAY"}</span><b>✦</b></div>
            <div className="wr-hero-preview"><span className="wr-orbit orbit-a" /><span className="wr-orbit orbit-b" /><VoltBug /></div>
            <h2>{over ? "NICE FLIGHT!" : "READY, SPARK?"}</h2>
            <p>{over ? "You scored " + score + " points. The skyway is calling — can you beat your record?" : "Guide Volt across the glowing wires. Dodge neon birds, collect stars, and grab rare shield and magnet power-ups."}</p>
            <button className="wr-start" onClick={start}><span>{over ? "PLAY AGAIN" : "START RUN"}</span><b>➜</b></button>
            <div className="wr-panel-foot"><span>← → MOVE</span><span>✦ COLLECT</span><span>◈ SURVIVE</span></div>
          </div></div>}
          {running && <><div className="wr-live-label"><i /> LIVE RUN <span>SECTOR 07</span></div><button className="wr-pause" onClick={() => setPaused(true)} aria-label="Pause game">Ⅱ</button>{power && <div className="wr-power-status">{power === "shield" ? "⬡ SHIELD ACTIVE" : "⌁ STAR MAGNET ACTIVE"}</div>}</>}
          {running && paused && <div className="wr-overlay wr-pause-overlay"><div className="wr-panel"><div className="wr-panel-top"><span>FLIGHT PAUSED</span><b>Ⅱ</b></div><div className="wr-hero-preview"><VoltBug /></div><h2>TAKE A BREATHER</h2><p>Your run is safe. Ready to return to the skyway?</p><button className="wr-start" onClick={() => setPaused(false)}><span>RESUME RUN</span><b>➜</b></button><button className="wr-restart" onClick={start}>RESTART RUN</button></div></div>}
          {over && <div className="wr-gameover-ribbon">FLIGHT ENDED</div>}
        </div>

        <div className="wr-controls"><button aria-label="Move left" onClick={() => move(-1)}>‹</button><div><strong>SWITCH WIRES</strong><small>CHOOSE YOUR PATH</small></div><button aria-label="Move right" onClick={() => move(1)}>›</button></div>
        <div className="wr-help">KEYBOARD <b>← →</b> <span>•</span> WASD <b>A / D</b> <span>•</span> MOBILE <b>SWIPE</b></div>
        <div className="wr-rules"><div><span className="rule-crow"><NeonBirdSprite kind="raven" /></span><span><b>DODGE</b><small>NEON SKY BIRDS</small></span></div><div><span className="rule-star"><StarSprite /></span><span><b>COLLECT</b><small>STARS +5 • POWER-UPS</small></span></div><div><span className="rule-bolt">ϟ</span><span><b>SURVIVE</b><small>BEAT YOUR BEST</small></span></div></div>
        <div className="wr-footer"><span>SMART GAMES ORIGINAL</span><span>BUILT FOR THE BRAVE <b>✦</b></span></div>
      </section>
      <style jsx>{`
        *{box-sizing:border-box}
        .wr-page{position:relative;isolation:isolate;min-height:100vh;overflow:hidden;color:#f4f8ff;background:radial-gradient(ellipse at 50% -10%,#174c70 0%,#0a1b34 38%,#050b19 76%,#030712 100%);padding:0 18px 45px;font-family:Inter,ui-sans-serif,system-ui,Arial,sans-serif}
        .wr-ambient{position:absolute;z-index:-1;border-radius:50%;filter:blur(90px);opacity:.24;pointer-events:none}.wr-ambient-one{width:320px;height:320px;background:#00c9ff;top:210px;left:-170px}.wr-ambient-two{width:380px;height:380px;background:#7b37ff;top:560px;right:-220px}
        .wr-head{height:76px;width:min(980px,100%);margin:auto;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #9ce9ff20}
        .wr-back{display:flex;align-items:center;gap:9px;background:#ffffff08;border:1px solid #8edbff35;color:#d8f5ff;border-radius:9px;padding:10px 13px;font-size:10px;font-weight:900;letter-spacing:1px;cursor:pointer}.wr-back span{font-size:20px;line-height:10px}
        .wr-brand{display:flex;align-items:center;gap:9px;font-size:10px;font-weight:1000;letter-spacing:2px;color:#e6faff}.wr-brand-mark{display:grid;place-items:center;width:32px;height:32px;border-radius:10px;background:linear-gradient(145deg,#37eaff,#4c7bff);color:#07152b;font-size:19px;box-shadow:0 0 24px #29d9ff66}.wr-brand small{display:block;font-size:7px;color:#83b5ce;letter-spacing:3px;margin-top:3px}
        .wr-edition{font-size:8px;font-weight:900;letter-spacing:2px;color:#91b4cc}.wr-edition i{color:#91f4c0;font-style:normal;margin-left:5px;font-size:8px}
        .wr-shell{position:relative;width:min(690px,100%);margin:31px auto 0;text-align:center}
        .wr-cover-art{width:100%;margin:0 auto 20px;overflow:hidden;border:1px solid #45eaff99;border-radius:16px;box-shadow:0 0 0 3px #00dfff15,0 0 34px #00cfff33,0 16px 38px #0008;line-height:0}.wr-cover-art img{display:block;width:100%;height:auto;aspect-ratio:16/9;object-fit:cover}
        .wr-kicker{display:flex;align-items:center;justify-content:center;gap:10px;font-size:8px;letter-spacing:4px;color:#7deaff;font-weight:1000}.wr-kicker span{width:24px;height:1px;background:linear-gradient(90deg,transparent,#63eaff)}
        h1{font-size:clamp(43px,8vw,70px);line-height:.98;margin:13px 0 9px;letter-spacing:-3px;font-weight:1000;text-shadow:0 6px 35px #0007;color:#f6fbff}h1 b{font-weight:1000;color:#45e6ff;text-shadow:0 0 15px #00cfff,0 0 40px #00baff77}
        .wr-sub{font-size:11px;color:#9abbd0;letter-spacing:.4px;margin:0}
        .wr-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:22px 0 13px;text-align:left}
        .wr-stat{display:flex;align-items:center;justify-content:center;gap:10px;min-height:62px;padding:9px 10px;border:1px solid #6ddaff25;border-radius:12px;background:linear-gradient(135deg,#12314bdb,#0a1b31e8);box-shadow:inset 0 1px #ffffff0d,0 7px 22px #0002}
        .wr-stat-icon{display:grid;place-items:center;flex:0 0 32px;height:32px;border-radius:10px;background:#36dfff1b;color:#ffe17a;font-size:19px}.wr-best-icon{color:#b5a1ff;background:#9d82ff1c}.wr-speed-icon{color:#5cecff;background:#28dfff1b}
        .wr-stat small{display:block;font-size:7px;letter-spacing:1.5px;color:#88abc1;font-weight:900}.wr-stat strong{display:block;font-size:19px;color:#fff;margin-top:2px;font-variant-numeric:tabular-nums}.wr-stat em{font-size:10px;color:#5ee8ff;font-style:normal;margin-left:2px}
        .wr-stage{height:440px;position:relative;overflow:hidden;border:1px solid #70eaff70;border-radius:18px;background:linear-gradient(180deg,#0875a8 0%,#15a6c2 30%,#254f83 65%,#102441 100%);box-shadow:0 0 0 4px #31d8ff0b,0 18px 60px #0009,inset 0 0 70px #a3f5ff22;touch-action:pan-y}
        .wr-sky-glow{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 22%,#e5ffff55,transparent 43%),linear-gradient(180deg,#7beaff20,transparent 65%);pointer-events:none}
        .wr-sun{position:absolute;width:116px;height:116px;top:34px;left:50%;transform:translateX(-50%);border-radius:50%;background:radial-gradient(circle,#fff9ca 0%,#fff2a2 35%,#ffdf7b77 61%,transparent 72%);filter:drop-shadow(0 0 24px #fff0a8aa);opacity:.9}.wr-sun span{position:absolute;inset:14px;border-radius:50%;background:linear-gradient(145deg,#fff9d4,#ffc76d);box-shadow:0 0 35px #fff4b5}
        .wr-cloud{position:absolute;width:110px;height:28px;border-radius:30px;background:#e6fbff55;filter:blur(.4px);opacity:.8}.wr-cloud i{position:absolute;bottom:5px;width:40px;height:40px;border-radius:50%;background:#e6fbff66}.wr-cloud i:nth-child(1){left:12px}.wr-cloud i:nth-child(2){left:39px;width:51px;height:51px}.wr-cloud i:nth-child(3){right:2px;width:32px;height:32px}.wr-cloud-a{top:104px;left:7%;transform:scale(.9);animation:cloud-drift 18s linear infinite}.wr-cloud-b{top:157px;right:5%;transform:scale(.62);opacity:.6;animation:cloud-drift 24s linear infinite reverse}
        @keyframes cloud-drift{0%{translate:-12px 0}50%{translate:16px 5px}100%{translate:-12px 0}}
        .wr-horizon-grid{position:absolute;left:-25%;right:-25%;bottom:74px;height:150px;z-index:1;opacity:.32;transform:perspective(150px) rotateX(58deg);transform-origin:bottom;background-image:linear-gradient(#8cefff55 1px,transparent 1px),linear-gradient(90deg,#8cefff55 1px,transparent 1px);background-size:34px 24px;mask-image:linear-gradient(180deg,transparent,#000 35%,#000)}
        .wr-holo-tower{position:absolute;z-index:1;bottom:82px;width:42px;height:135px;border:1px solid #8df5ff99;background:linear-gradient(90deg,#13cfff12,#8ff8ff30,#13cfff12);box-shadow:0 0 18px #23dfff55,inset 0 0 16px #23dfff33;clip-path:polygon(18% 0,82% 0,100% 100%,0 100%);opacity:.72;animation:holo-pulse 3.4s ease-in-out infinite}
        .wr-holo-tower:before{content:"";position:absolute;left:50%;top:0;bottom:0;width:1px;background:#c4ffffaa;box-shadow:0 0 8px #8ffaff}
        .wr-holo-tower i{position:absolute;left:8px;right:8px;top:18px;height:2px;background:#baffff;box-shadow:0 0 8px #42eaff,0 25px #42eaff,0 50px #42eaff,0 75px #42eaff}
        .wr-holo-tower b{position:absolute;left:50%;top:-22px;width:1px;height:22px;background:#b5ffff;box-shadow:0 0 8px #55eaff}
        .holo-a{left:5%;height:105px;transform:scale(.82);animation-delay:-1s}.holo-b{right:5%;height:155px;transform:scale(.9);animation-delay:-2s}.holo-c{right:24%;height:88px;transform:scale(.65);opacity:.45;animation-delay:-.5s}
        @keyframes holo-pulse{0%,100%{filter:brightness(.8);opacity:.48}50%{filter:brightness(1.5);opacity:.9}}
        .wr-mountain{position:absolute;left:-10%;width:120%;bottom:78px;clip-path:polygon(0 100%,0 66%,9% 51%,17% 73%,29% 28%,41% 67%,53% 17%,64% 69%,76% 34%,89% 71%,100% 43%,100% 100%)}.wr-mountain-back{height:190px;background:linear-gradient(160deg,#6685a9,#294b75 65%,#193b62);opacity:.8}.wr-mountain-front{height:130px;bottom:56px;background:linear-gradient(160deg,#385b7b,#173451 70%);clip-path:polygon(0 100%,0 62%,13% 42%,25% 76%,40% 32%,54% 78%,68% 27%,81% 70%,92% 40%,100% 61%,100% 100%);opacity:.92}
        .wr-city{position:absolute;bottom:52px;left:0;right:0;height:150px;display:flex;align-items:end;justify-content:space-around;opacity:.78}.wr-city i{position:relative;display:block;width:5.5%;max-width:34px;background:linear-gradient(90deg,#102947,#244969 50%,#10233f);border:1px solid #83d9ef26;border-bottom:0;box-shadow:inset 4px 0 #b6efff0a}.wr-city i b{display:inline-block;width:4px;height:5px;margin:8px 3px 0;background:#a9efff8c;box-shadow:0 0 5px #b6f7ff}
        .wr-ground{position:absolute;left:0;right:0;bottom:0;height:56px;display:flex;align-items:center;justify-content:space-between;padding:0 18px;background:linear-gradient(180deg,#0c2947,#07162a);border-top:1px solid #6feaff50;color:#7ba9c6;font-size:7px;letter-spacing:2px;font-weight:900}
        .wr-wire{position:absolute;top:0;bottom:0;width:5px;background:linear-gradient(90deg,#1d91b7,#d8ffff 42%,#fff 55%,#31c5ff);box-shadow:0 0 6px #b5f7ff,0 0 18px #20cfff,0 0 36px #00caff77;z-index:2}.wr-wire:before{content:"";position:absolute;inset:0 -8px;background:linear-gradient(180deg,transparent,#c5ffff77,transparent);filter:blur(7px)}.wr-wire i{position:absolute;inset:0 -2px;background:repeating-linear-gradient(180deg,transparent 0 22px,#fff 23px 25px,transparent 26px 44px);opacity:.7;animation:wire-flow .48s linear infinite}.wr-wire b{position:absolute;top:0;bottom:0;left:50%;width:1px;background:#fff;opacity:.9}
        .wire-0{left:16.5%}.wire-1{left:50%}.wire-2{left:83.5%}@keyframes wire-flow{to{background-position:0 44px}}
        .wr-wire-cross{position:absolute;left:7%;right:7%;height:1px;background:linear-gradient(90deg,transparent,#a9eaff77,transparent);z-index:1}.wr-cross-a{top:30%}.wr-cross-b{top:63%}
        .wr-speed-lines{position:absolute;inset:0;overflow:hidden;pointer-events:none}.wr-speed-lines i{position:absolute;width:1px;height:92px;background:linear-gradient(transparent,#d7ffff66,transparent);animation:fall .72s linear infinite}.wr-speed-lines i:nth-child(1){left:8%;animation-delay:-.2s}.wr-speed-lines i:nth-child(2){left:29%;animation-delay:-1.1s}.wr-speed-lines i:nth-child(3){left:42%;animation-delay:-.7s}.wr-speed-lines i:nth-child(4){left:63%;animation-delay:-1.4s}.wr-speed-lines i:nth-child(5){left:91%;animation-delay:-.4s}.wr-speed-lines i:nth-child(6){left:74%;animation-delay:-1.7s}.wr-speed-lines i:nth-child(7){left:21%;animation-delay:-.9s}.wr-speed-lines i:nth-child(8){left:56%;animation-delay:-.5s}@keyframes fall{from{transform:translateY(-110px)}to{transform:translateY(560px)}}
        .wr-thing,.wr-runner{position:absolute;transform:translate(-50%,-50%);z-index:4;transition:left .09s cubic-bezier(.18,.85,.25,1)}.wr-thing{width:56px;height:56px;display:grid;place-items:center}.crow-sprite{width:58px;filter:drop-shadow(0 5px 5px #08152b99);animation:crow-flap .26s ease-in-out infinite alternate}.star-sprite{width:39px;filter:drop-shadow(0 0 11px #ffe57c);animation:star-turn 1.2s ease-in-out infinite alternate}@keyframes crow-flap{to{transform:translateY(-5px) rotate(-5deg)}}@keyframes star-turn{to{transform:scale(1.15) rotate(12deg)}}
        .wr-runner{width:92px;height:92px;display:grid;place-items:center}.volt-bug{position:relative;z-index:2;width:100%;height:100%;filter:drop-shadow(0 7px 7px #00142688)}.wr-runner-aura{position:absolute;width:70px;height:70px;border-radius:50%;background:#ffcf4c66;filter:blur(15px);box-shadow:0 0 35px #fff27a}.wr-runner.is-running{animation:runner-bob .16s ease-in-out infinite alternate}.wr-runner.is-running .volt-bug{animation:volt-dash .22s ease-in-out infinite alternate}@keyframes runner-bob{to{transform:translate(-50%,-62%) rotate(4deg)}}@keyframes volt-dash{to{transform:scaleY(.91) scaleX(1.06) rotate(-3deg)}}
        .wr-overlay{position:absolute;inset:0;z-index:8;display:grid;place-items:center;background:linear-gradient(180deg,#06172c70,#061326bb);backdrop-filter:blur(3px);padding:16px}.wr-panel{width:min(390px,100%);padding:17px 24px 16px;border:1px solid #b2f5ff6b;border-radius:19px;background:linear-gradient(150deg,#163f5eeF,#0a1c34f5 68%,#101b3bf5);box-shadow:0 18px 55px #0009,inset 0 1px #fff3;text-align:center}.wr-panel-top{display:flex;align-items:center;justify-content:space-between;color:#9eeeff;font-size:8px;letter-spacing:2px;font-weight:1000}.wr-panel-top b{color:#ffe17b;font-size:18px}.wr-hero-preview{position:relative;width:95px;height:85px;margin:2px auto 0;display:grid;place-items:center}.wr-hero-preview .volt-bug{width:88px;height:88px}.wr-orbit{position:absolute;width:92px;height:38px;border:1px solid #6ceaff66;border-radius:50%;transform:rotate(-25deg);box-shadow:0 0 14px #4ce6ff33}.orbit-b{transform:rotate(55deg);width:72px;height:72px;border-color:#ffe28b55}.wr-panel h2{font-size:24px;letter-spacing:1px;margin:0 0 7px;color:#fff;text-shadow:0 0 18px #4bdcff77}.wr-panel p{font-size:10px;line-height:1.65;color:#c1d7e7;margin:0 auto 13px;max-width:300px}.wr-start{display:flex;align-items:center;justify-content:center;gap:25px;width:100%;border:0;border-radius:10px;padding:13px 20px;background:linear-gradient(100deg,#ffe37b,#ffad35);color:#38200a;font-size:11px;font-weight:1000;letter-spacing:2px;box-shadow:0 5px 0 #b76b1b,0 0 25px #ffbd4a55;cursor:pointer}.wr-start b{font-size:18px}.wr-panel-foot{display:flex;justify-content:space-around;margin-top:17px;color:#91b8d2;font-size:7px;font-weight:900;letter-spacing:1px}
        .wr-live-label{position:absolute;top:13px;left:13px;z-index:6;padding:7px 10px;border:1px solid #9bffe766;border-radius:30px;background:#071e31cc;color:#9dffcf;font-size:8px;font-weight:1000;letter-spacing:1.5px}.wr-live-label i{display:inline-block;width:6px;height:6px;border-radius:50%;background:#63ffb5;box-shadow:0 0 8px #63ffb5;margin-right:6px}.wr-live-label span{color:#8bb7d0;margin-left:8px}.wr-gameover-ribbon{position:absolute;z-index:9;top:48px;left:50%;transform:translateX(-50%);padding:7px 17px;border:1px solid #ffb68c66;border-radius:30px;background:#3d1829dd;color:#ffd0a5;font-size:8px;font-weight:1000;letter-spacing:2px}.wr-flash .wr-stage{animation:hit-flash .2s linear 2}@keyframes hit-flash{50%{filter:brightness(1.8) saturate(1.6)}}
        .wr-power-token{display:grid;place-items:center;width:37px;height:37px;border-radius:50%;font-size:28px;font-weight:1000;animation:star-turn .7s ease-in-out infinite alternate}.shield-token{color:#9dffed;background:#0bffe522;border:1px solid #8bffed;box-shadow:0 0 20px #35ffe9}.magnet-token{color:#ff91f3;background:#ff49dc22;border:1px solid #ff91f3;box-shadow:0 0 20px #ff49dc}.wr-pause{position:absolute;z-index:7;top:13px;right:13px;width:34px;height:34px;border:1px solid #9eeeff77;border-radius:9px;background:#071e31dd;color:#e7fbff;font-weight:1000;font-size:15px;cursor:pointer}.wr-power-status{position:absolute;z-index:6;top:55px;left:13px;padding:6px 9px;border-radius:20px;background:#061a2ddd;border:1px solid #b3fff077;color:#b8fff0;font-size:7px;font-weight:1000;letter-spacing:1px}.wr-restart{margin-top:12px;border:0;background:transparent;color:#a7c8dd;font-size:8px;font-weight:900;letter-spacing:2px;text-decoration:underline;cursor:pointer}.wr-controls{display:flex;align-items:center;justify-content:center;gap:22px;margin:15px auto 7px}.wr-controls button{width:60px;height:45px;border-radius:11px;border:1px solid #68dfff80;background:linear-gradient(145deg,#185579,#0b2946);color:#e9fbff;font-size:35px;line-height:20px;box-shadow:0 5px 0 #061426,0 0 18px #13cfff22;cursor:pointer}.wr-controls div{min-width:120px}.wr-controls strong{display:block;font-size:9px;letter-spacing:2px;color:#d7f5ff}.wr-controls small{display:block;margin-top:4px;font-size:7px;letter-spacing:1.5px;color:#7ea9c4}
        .wr-help{font-size:8px;color:#769bb6;letter-spacing:1.3px}.wr-help b{color:#c9f7ff}.wr-help span{margin:0 7px;color:#37d9ff}
        .wr-rules{display:grid;grid-template-columns:repeat(3,1fr);gap:9px;margin-top:20px}.wr-rules>div{display:flex;align-items:center;justify-content:center;gap:9px;padding:10px 6px;border:1px solid #6ddaff20;border-radius:11px;background:linear-gradient(130deg,#102b43,#0a1b30)}.wr-rules>div>span:first-child{width:34px;height:34px;display:grid;place-items:center}.wr-rules .crow-sprite{width:38px}.wr-rules .star-sprite{width:27px}.rule-bolt{font-size:27px;color:#6deaff;text-shadow:0 0 12px #23cfff}.wr-rules b{display:block;text-align:left;color:#e1f7ff;font-size:8px;letter-spacing:1px}.wr-rules small{display:block;text-align:left;color:#7da5bd;font-size:6px;letter-spacing:.8px;margin-top:4px}
        .wr-footer{display:flex;justify-content:space-between;margin-top:19px;padding-top:13px;border-top:1px solid #78dfff1c;color:#638ba7;font-size:7px;font-weight:900;letter-spacing:1.7px}.wr-footer b{color:#ffe17b;margin-left:4px}
        @media(max-width:540px){.wr-page{padding:0 12px 32px}.wr-head{height:66px}.wr-brand{font-size:8px;letter-spacing:1px}.wr-brand-mark{width:28px;height:28px}.wr-edition{font-size:6px;letter-spacing:1px}.wr-back{padding:9px 10px;font-size:8px}.wr-shell{margin-top:25px}.wr-stage{height:420px;border-radius:14px}.wr-stats{gap:6px;margin-top:18px}.wr-stat{gap:6px;min-height:58px;padding:7px 4px}.wr-stat-icon{flex-basis:26px;height:26px;font-size:15px}.wr-stat small{font-size:6px;letter-spacing:.8px}.wr-stat strong{font-size:16px}.wr-rules{gap:5px;margin-top:16px}.wr-rules>div{gap:4px;padding:8px 3px}.wr-rules>div>span:first-child{width:27px}.wr-rules .crow-sprite{width:30px}.wr-rules .star-sprite{width:23px}.wr-rules b{font-size:7px}.wr-rules small{font-size:5px;letter-spacing:0}.wr-panel{padding:14px 16px}.wr-panel h2{font-size:21px}.wr-help{font-size:7px}.wr-footer{font-size:6px;letter-spacing:1px}}
        @media(prefers-reduced-motion:reduce){.wr-page *{animation:none!important;transition:none!important}}

        .wr-stage{background:linear-gradient(180deg,#050b25 0%,#101744 27%,#25245c 53%,#101c3b 78%,#071326 100%);border-color:#42eaff;box-shadow:0 0 0 2px #19dfff22,0 0 35px #00cfff33,0 18px 60px #000b,inset 0 0 90px #3924a944}
        .wr-sky-glow{background:radial-gradient(ellipse at 50% 38%,#ff3cba35,transparent 30%),radial-gradient(ellipse at 12% 45%,#00d9ff28,transparent 32%),radial-gradient(ellipse at 88% 38%,#7d48ff35,transparent 34%),linear-gradient(180deg,#070d2a22,transparent 65%)}
        .wr-sun{top:52px;width:145px;height:145px;opacity:.8;background:radial-gradient(circle,#ffb4df 0%,#f34ebd 34%,#b82c9a55 62%,transparent 73%);filter:drop-shadow(0 0 32px #ff4fca99)}
        .wr-sun span{inset:20px;background:repeating-linear-gradient(180deg,#ffd2ed 0 8px,#e34ab8 9px 12px);box-shadow:0 0 38px #ff4fca}
        .wr-cloud{opacity:.12;filter:blur(3px)}
        .wr-horizon-grid{bottom:60px;height:190px;z-index:2;opacity:.55;background-image:linear-gradient(#34eaff66 1px,transparent 1px),linear-gradient(90deg,#34eaff66 1px,transparent 1px);background-size:28px 22px}
        .wr-mountain{clip-path:polygon(0 100%,0 48%,5% 48%,5% 33%,11% 33%,11% 57%,17% 57%,17% 20%,24% 20%,24% 52%,30% 52%,30% 8%,37% 8%,37% 55%,43% 55%,43% 28%,50% 28%,50% 48%,57% 48%,57% 12%,64% 12%,64% 53%,71% 53%,71% 24%,78% 24%,78% 50%,85% 50%,85% 15%,92% 15%,92% 49%,100% 49%,100% 100%)}
        .wr-mountain-back{height:245px;bottom:66px;opacity:.96;background:linear-gradient(90deg,#07162e,#172b59 48%,#101b43);filter:drop-shadow(0 -5px 14px #00dfff33)}
        .wr-mountain-front{height:185px;bottom:55px;opacity:.94;background:linear-gradient(90deg,#061326,#0b2442 45%,#101b3d);clip-path:polygon(0 100%,0 40%,8% 40%,8% 17%,15% 17%,15% 53%,23% 53%,23% 4%,31% 4%,31% 50%,39% 50%,39% 20%,47% 20%,47% 58%,55% 58%,55% 0,63% 0,63% 54%,72% 54%,72% 14%,80% 14%,80% 50%,88% 50%,88% 9%,96% 9%,96% 45%,100% 45%,100% 100%)}
        .wr-city{z-index:2;bottom:54px;height:235px;align-items:end;justify-content:space-evenly;opacity:1;gap:3px;pointer-events:none}
        .wr-city i{width:7%;max-width:none;min-width:15px;position:relative;overflow:hidden;border:1px solid #45dfff66;border-bottom:0;background:linear-gradient(90deg,#071329,#102c55 42%,#08152e);box-shadow:inset 0 0 14px #00cfff22,0 0 12px #00cfff22;animation:building-glow 4s ease-in-out infinite alternate}
        .wr-city i:nth-child(3n){background:linear-gradient(90deg,#170e38,#32205e 50%,#10152e);border-color:#c45dff77;animation-delay:-1.7s}
        .wr-city i:nth-child(4n){transform:scaleY(.72);transform-origin:bottom}
        .wr-city i:nth-child(5n){transform:scaleY(1.18);transform-origin:bottom}
        .wr-city i:before{content:"";position:absolute;left:15%;right:15%;top:8px;height:3px;background:#4af5ff;box-shadow:0 0 8px #4af5ff,0 18px #4af5ff,0 36px #4af5ff,0 54px #4af5ff,0 72px #4af5ff,0 90px #4af5ff;opacity:.7}
        .wr-city i:after{content:"";position:absolute;left:50%;top:0;bottom:0;width:1px;background:#a5faff55;box-shadow:0 0 8px #00dfff}
        .wr-city i b{position:relative;z-index:1;width:3px;height:5px;margin:19px 2px 0;background:#ffe88b;box-shadow:0 0 7px #ffe88b}
        @keyframes building-glow{0%{filter:brightness(.72)}100%{filter:brightness(1.45)}}
        .wr-holo-tower{z-index:3;bottom:68px;width:56px;clip-path:polygon(25% 0,75% 0,100% 100%,0 100%);background:linear-gradient(90deg,#00dfff0a,#43edff55,#00dfff12);border-color:#72f7ff;box-shadow:0 0 25px #00dfff99,inset 0 0 22px #00dfff55;opacity:.95}
        .wr-holo-tower i{top:16px;box-shadow:0 0 10px #42f7ff,0 24px #42f7ff,0 48px #42f7ff,0 72px #42f7ff,0 96px #42f7ff}
        .holo-a{left:4%;height:180px}.holo-b{right:4%;height:205px}.holo-c{right:26%;height:125px;opacity:.75}
        .wr-ground{z-index:5;height:59px;background:linear-gradient(180deg,#071a35,#020a18);border-top:1px solid #36eaff99;box-shadow:0 -8px 25px #00cfff22;color:#9befff}
        .wr-wire{z-index:6;box-shadow:0 0 8px #b5f7ff,0 0 22px #20cfff,0 0 48px #00caffaa}
        .wr-speed-lines{z-index:5}
        .wr-thing,.wr-runner{z-index:7}
        @media(max-width:540px){.wr-stage{height: min(68vh,520px);min-height:390px}.wr-city{height:205px}.wr-mountain-back{height:215px}.wr-mountain-front{height:165px}.wr-holo-tower{width:39px}.wr-sun{width:118px;height:118px;top:58px}}
      `}


      </style>
    </main>
  );
}
