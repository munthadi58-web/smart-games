"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type * as THREEType from "three";

type Screen = "menu" | "playing" | "paused" | "over" | "levels" | "characters" | "upgrades" | "shop" | "leaderboard" | "achievements" | "rewards" | "events";
type Pickup = { mesh: THREEType.Group; lane: number; kind: "coin" | "gem" | "hazard"; passed: boolean };
const laneX = [-3.2, 0, 3.2];

export default function WireRunnerPage() {
  const router = useRouter();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gameRef = useRef<{ scene?: THREEType.Scene; player?: THREEType.Group; pickups: Pickup[]; lane: number; running: boolean; score: number; lastSpawn: number; frame: number; renderer?: THREEType.WebGLRenderer; camera?: THREEType.PerspectiveCamera; clock?: THREEType.Clock; speed: number }>({ pickups: [], lane: 1, running: false, score: 0, lastSpawn: 0, frame: 0, speed: 0.28 });
  const [screen, setScreen] = useState<Screen>("menu");
  const screenRef = useRef<Screen>("menu");
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [coins, setCoins] = useState(0);
  const [gems, setGems] = useState(0);
  const [selected, setSelected] = useState(0);
  const [unlocked, setUnlocked] = useState<number[]>([0]);
  const [level, setLevel] = useState(1);
  const [upgrade, setUpgrade] = useState(0);
  const [muted, setMuted] = useState(false);
  const [touchX, setTouchX] = useState<number | null>(null);
  const changeScreen = (next: Screen) => { screenRef.current = next; setScreen(next); gameRef.current.running = next === "playing"; };
  useEffect(() => {
    try {
      setBest(Number(localStorage.getItem("wire3d-best") || 0));
      setCoins(Number(localStorage.getItem("wire3d-coins") || 12650));
      setGems(Number(localStorage.getItem("wire3d-gems") || 320));
      setUnlocked(JSON.parse(localStorage.getItem("wire3d-unlocked") || "[0]"));
      setSelected(Number(localStorage.getItem("wire3d-selected") || 0));
    } catch {}
  }, []);

  const move = useCallback((dir: number) => {
    const g = gameRef.current;
    if (!g.running) return;
    g.lane = Math.max(0, Math.min(2, g.lane + dir));
    if (g.player) g.player.userData.targetX = laneX[g.lane];
  }, []);

  useEffect(() => {
    let disposed = false;
    let resize: (() => void) | undefined;
    let cleanup: (() => void) | undefined;
    import("three").then((THREE) => {
      if (disposed || !canvasRef.current) return;
      const canvas = canvasRef.current;
      const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.25;
      const scene = new THREE.Scene();
      scene.background = new THREE.Color("#07132f");
      scene.fog = new THREE.FogExp2("#091b3c", 0.014);
      const camera = new THREE.PerspectiveCamera(58, canvas.clientWidth / canvas.clientHeight, 0.1, 220);
      camera.position.set(0, 7.2, 13.8);
      camera.lookAt(0, 1.8, -7);
      scene.add(new THREE.HemisphereLight("#9bdfff", "#15102f", 2.1));
      const moon = new THREE.DirectionalLight("#b8eaff", 3.2);
      moon.position.set(-8, 18, 7); moon.castShadow = true; scene.add(moon);
      const cyan = new THREE.PointLight("#00dfff", 75, 38); cyan.position.set(-8, 5, -10); scene.add(cyan);
      const pink = new THREE.PointLight("#ff25d8", 65, 36); pink.position.set(8, 4, -16); scene.add(pink);
      const green = new THREE.PointLight("#8dff21", 35, 22); green.position.set(0, 3, 4); scene.add(green);

      const mat = (color: string, metalness = 0.25, roughness = 0.35) => new THREE.MeshStandardMaterial({ color, metalness, roughness, emissive: color, emissiveIntensity: 0.12 });
      const roadMat = new THREE.MeshStandardMaterial({ color: "#101b42", metalness: 0.82, roughness: 0.23 });
      const road = new THREE.Mesh(new THREE.PlaneGeometry(13, 190), roadMat); road.rotation.x = -Math.PI / 2; road.position.set(0, -0.12, -66); road.receiveShadow = true; scene.add(road);
      const grid = new THREE.GridHelper(190, 76, "#1bdbff", "#17346a"); grid.position.set(0, -0.08, -66); (grid.material as THREE.Material).opacity = 0.28; (grid.material as THREE.Material).transparent = true; scene.add(grid);
      for (let x of [-2.1, 2.1]) {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.12, 190), mat(x < 0 ? "#00dfff" : "#f52be8", 0.65, 0.2));
        rail.position.set(x, 0.02, -66); scene.add(rail);
      }
      for (let x of [-4.85, 4.85]) {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.45, 190), mat("#183d78"));
        rail.position.set(x, 0.14, -66); scene.add(rail);
        const neon = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.09, 190), mat(x < 0 ? "#00dfff" : "#ff27df"));
        neon.position.set(x, 0.42, -66); scene.add(neon);
      }
      const city = new THREE.Group(); scene.add(city);
      for (let side of [-1, 1]) for (let i = 0; i < 22; i++) {
        const w = 1.2 + (i % 3) * 0.45, h = 4 + ((i * 17) % 12), d = 1.4 + (i % 4) * 0.3;
        const building = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(i % 2 ? "#142b59" : "#251d59", 0.45, 0.55));
        building.position.set(side * (7 + (i % 3) * 1.5), h / 2 - 0.2, -i * 7 - 8); building.castShadow = true; city.add(building);
        for (let yy = 0; yy < Math.floor(h / 1.1); yy++) for (let xx = 0; xx < 2; xx++) {
          const win = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.24, 0.035), mat((i + yy + xx) % 3 ? "#08cfff" : "#ff35d7", 0.1, 0.3));
          win.position.set(side * (7 + (i % 3) * 1.5) + (xx - 0.5) * w * 0.45, yy * 1.05 + 0.6, -i * 7 - 7.22); city.add(win);
        }
      }
      const portal = new THREE.Group(); scene.add(portal);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(4.1, 0.19, 16, 90), mat("#00dfff", 0.7, 0.18)); ring.position.set(0, 5, -48); portal.add(ring);
      const ring2 = new THREE.Mesh(new THREE.TorusGeometry(3.7, 0.07, 12, 90), mat("#f72be8")); ring2.position.copy(ring.position); portal.add(ring2);
      const portalCore = new THREE.Mesh(new THREE.CircleGeometry(3.7, 64), new THREE.MeshBasicMaterial({ color: "#1475d5", transparent: true, opacity: 0.18, side: THREE.DoubleSide })); portalCore.position.set(0, 5, -48); portal.add(portalCore);

      const makeRunner = () => {
        const g = new THREE.Group();
        const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.52, 0.9, 6, 12), mat("#182d4c", 0.55, 0.24)); body.position.y = 1.45; body.castShadow = true; g.add(body);
        const chest = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.23, 0.18), mat("#a5ff22", 0.35, 0.2)); chest.position.set(0, 1.63, -0.48); g.add(chest);
        const head = new THREE.Mesh(new THREE.SphereGeometry(0.49, 24, 18), mat("#c98259", 0.05, 0.55)); head.position.y = 2.48; head.castShadow = true; g.add(head);
        const hair = new THREE.Mesh(new THREE.SphereGeometry(0.52, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), mat("#45251e", 0.1, 0.8)); hair.position.set(0, 2.67, 0.04); g.add(hair);
        const visor = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.23, 0.13), mat("#16dfff", 0.7, 0.13)); visor.position.set(0, 2.5, -0.42); g.add(visor);
        const armMat = mat("#273e60"); for (let side of [-1, 1]) {
          const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 0.62, 4, 8), armMat); arm.position.set(side * 0.66, 1.5, 0); arm.rotation.z = side * -0.4; g.add(arm);
          const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, 0.65, 4, 8), mat("#243c61")); leg.position.set(side * 0.26, 0.45, 0.08); leg.rotation.x = -0.18; g.add(leg);
          const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.2, 0.7), mat("#00dfff", 0.55, 0.2)); shoe.position.set(side * 0.26, 0.12, -0.12); g.add(shoe);
        }
        const aura = new THREE.PointLight("#00dfff", 4, 5); aura.position.y = 1.4; g.add(aura);
        return g;
      };
      const player = makeRunner(); player.position.set(0, 0, 5); player.userData.targetX = 0; scene.add(player);
      const pickups: Pickup[] = [];
      const addPickup = (lane: number, kind: "coin" | "gem" | "hazard") => {
        const group = new THREE.Group();
        if (kind === "hazard") {
          const box = new THREE.Mesh(new THREE.BoxGeometry(1.45, 1.5, 1.1), mat("#f3265f", 0.75, 0.2)); box.position.y = 0.85; box.castShadow = true; group.add(box);
          const cross = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.16, 1.16), mat("#fff0f6", 0.25, 0.2)); cross.position.y = 0.85; group.add(cross);
        } else {
          const gem = new THREE.Mesh(kind === "coin" ? new THREE.CylinderGeometry(0.62, 0.62, 0.13, 32) : new THREE.OctahedronGeometry(0.62, 0), mat(kind === "coin" ? "#ffc52e" : "#ff3be8", 0.75, 0.15));
          gem.position.y = 1.1; gem.rotation.x = kind === "coin" ? Math.PI / 2 : 0; group.add(gem);
          const glow = new THREE.PointLight(kind === "coin" ? "#ffb52b" : "#ff26e5", 2.4, 4); glow.position.y = 1.1; group.add(glow);
        }
        group.position.set(laneX[lane], 0, -54); scene.add(group); pickups.push({ mesh: group, lane, kind, passed: false });
      };
      const state = gameRef.current;
      state.scene = scene; state.player = player; state.pickups = pickups; state.renderer = renderer; state.camera = camera;
      state.clock = new THREE.Clock();
      const onResize = () => { if (!canvas.clientWidth || !canvas.clientHeight) return; camera.aspect = canvas.clientWidth / canvas.clientHeight; camera.updateProjectionMatrix(); renderer.setSize(canvas.clientWidth, canvas.clientHeight, false); };
      window.addEventListener("resize", onResize); resize = onResize;
      let anim = 0;
      const render = () => {
        if (disposed) return;
        anim = requestAnimationFrame(render);
        const delta = Math.min(state.clock!.getDelta(), 0.04);
        const time = performance.now() * 0.001;
        portal.rotation.z = Math.sin(time * 0.4) * 0.06;
        player.position.x += ((player.userData.targetX ?? laneX[state.lane]) - player.position.x) * Math.min(1, delta * 12);
        player.position.y = Math.abs(Math.sin(time * 8)) * (state.running ? 0.12 : 0.045);
        player.rotation.z = (player.userData.targetX - player.position.x) * -0.08;
        city.position.z = (time * (state.running ? 2.8 : 0.7)) % 7;
        if (state.running) {
          state.frame += delta;
          state.lastSpawn += delta;
          if (state.lastSpawn > Math.max(0.58, 1.12 - state.speed * 0.5)) {
            const lane = Math.floor(Math.random() * 3), r = Math.random();
            addPickup(lane, r < 0.48 ? "coin" : r < 0.62 ? "gem" : "hazard");
            state.lastSpawn = 0;
          }
          for (let i = pickups.length - 1; i >= 0; i--) {
            const p = pickups[i]; p.mesh.position.z += delta * (15 + state.speed * 7);
            p.mesh.rotation.y += delta * (p.kind === "hazard" ? 0.4 : 2.2);
            if (!p.passed && p.mesh.position.z > 3.8 && p.mesh.position.z < 6.8 && p.lane === state.lane) {
              p.passed = true;
              if (p.kind === "hazard") { state.running = false; screenRef.current = "over"; setScreen("over"); setBest((v) => { const n = Math.max(v, state.score); try { localStorage.setItem("wire3d-best", String(n)); } catch {} return n; }); }
              else { state.score += p.kind === "gem" ? 50 : 10; setScore(state.score); if (p.kind === "gem") setGems(v => { const n = v + 1; try { localStorage.setItem("wire3d-gems", String(n)); } catch {} return n; }); else setCoins(v => { const n = v + 1; try { localStorage.setItem("wire3d-coins", String(n)); } catch {} return n; }); }
            }
            if (p.mesh.position.z > 18) { scene.remove(p.mesh); pickups.splice(i, 1); }
          }
          const nextScore = Math.floor(state.score + delta * 10); if (nextScore !== state.score) { state.score = nextScore; setScore(nextScore); }
        }
        renderer.render(scene, camera);
      };
      render();
      cleanup = () => { cancelAnimationFrame(anim); window.removeEventListener("resize", onResize); renderer.dispose(); };
    }).catch((e) => console.error("Three.js scene failed to initialize", e));
    return () => { disposed = true; cleanup?.(); if (resize) window.removeEventListener("resize", resize); };
  }, []);

  const startRun = () => {
    const g = gameRef.current; g.pickups.forEach(p => g.scene?.remove(p.mesh)); g.pickups.length = 0; g.lane = 1; g.score = 0; g.frame = 0; g.lastSpawn = 0; g.speed = 0.28;
    if (g.player) { g.player.position.x = 0; g.player.userData.targetX = 0; }
    setScore(0); changeScreen("playing");
  };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") move(-1);
      if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") move(1);
      if (e.key === "Escape" && screenRef.current === "playing") changeScreen("paused");
      if (e.key === " " && (screenRef.current === "menu" || screenRef.current === "over")) startRun();
    };
    window.addEventListener("keydown", onKey); return () => window.removeEventListener("keydown", onKey);
  }, [move]);

  const unlockCharacter = (id: number) => {
    const cost = id === 1 ? 500 : id === 2 ? 1200 : 2200;
    if (unlocked.includes(id)) { setSelected(id); localStorage.setItem("wire3d-selected", String(id)); return; }
    if (coins < cost) return;
    const next = [...unlocked, id]; setCoins(v => { const n = v - cost; localStorage.setItem("wire3d-coins", String(n)); return n; }); setUnlocked(next); localStorage.setItem("wire3d-unlocked", JSON.stringify(next)); setSelected(id); localStorage.setItem("wire3d-selected", String(id));
  };
  const back = () => changeScreen("menu");
  const menuButton = (label: string, target: Screen, icon: string) => <button className="wr-side-btn" onClick={() => changeScreen(target)}><span>{icon}</span>{label}</button>;

  return <main className="wire3d">
    <header className="wr-top">
      <button className="wr-profile" onClick={() => changeScreen("characters")}><span className="wr-avatar">⚡</span><span><b>PLAYER</b><small>Lv. {Math.max(1, Math.floor(best / 250) + 1)} <i><em style={{ width: (best % 250) / 2.5 + "%" }} /></i></small></span></button>
      <div className="wr-logo"><strong>WIRE<span> RUNNER</span></strong><small>THE ELECTRIC SKYWAY</small></div>
      <div className="wr-wallet"><b>⚡ {coins.toLocaleString()}</b><b>💎 {gems}</b><button onClick={() => setMuted(v => !v)} aria-label="Toggle sound">{muted ? "🔇" : "⚙"}</button></div>
    </header>
    <section className="wr-layout">
      <aside className="wr-left">{menuButton("LEADERBOARD","leaderboard","🏆")}{menuButton("ACHIEVEMENTS","achievements","🎮")}{menuButton("DAILY REWARD","rewards","🎁")}{menuButton("EVENTS","events","▦")}</aside>
      <div className="wr-game">
        <canvas ref={canvasRef} className="wr-canvas" onTouchStart={e => setTouchX(e.touches[0].clientX)} onTouchEnd={e => { if (touchX !== null) { const dx = e.changedTouches[0].clientX - touchX; if (Math.abs(dx) > 20) move(dx > 0 ? 1 : -1); setTouchX(null); } }} />
        <div className="wr-hud"><span>⚡ SKYWAY · SECTOR {String(level).padStart(2,"0")}</span><b>SCORE {score.toLocaleString()}</b></div>
        {screen === "playing" && <button className="wr-pause" onClick={() => changeScreen("paused")}>Ⅱ</button>}
        {screen !== "playing" && <div className="wr-overlay"><div className="wr-panel">
          {screen === "menu" ? <><small>WELCOME TO THE ELECTRIC SKYWAY</small><h1>RUN THE <em>FUTURE.</em></h1><p>Race above the clouds. Dodge the machines. Collect energy and become a legend.</p><button className="wr-play" onClick={startRun}>▶ PLAY</button><div className="wr-best">BEST RUN <b>{best.toLocaleString()}</b></div></> :
          screen === "paused" || screen === "over" ? <><small>{screen === "over" ? "MISSION FAILED" : "FLIGHT PAUSED"}</small><h2>{screen === "over" ? "RUN TERMINATED" : "TAKE A BREATHER"}</h2><p>{screen === "over" ? "You scored " + score + " points. Ready to run again?" : "Your skyway run is waiting."}</p><button className="wr-play" onClick={screen === "over" ? startRun : () => changeScreen("playing")}>{screen === "over" ? "↻ RETRY RUN" : "▶ RESUME"}</button><button className="wr-secondary" onClick={back}>MAIN MENU</button></> :
          <><small>WIRE RUNNER · COMMAND CENTER</small><h2>{screen.toUpperCase()}</h2>
          {screen === "levels" && <div className="wr-cards">{[1,2,3,4,5,6].map(n => <button key={n} onClick={() => { setLevel(n); back(); }}><b>SECTOR {String(n).padStart(2,"0")}</b><span>{n === 1 ? "NEON CITY" : ["","NEON CITY","CYBER HARBOR","ORBITAL RING","NOVA DESERT","FROST CIRCUIT","QUANTUM CORE"][n]}</span>{n > 1 && "🔒"}</button>)}</div>}
          {screen === "characters" && <div className="wr-cards">{["VOLT ZERO","NOVA","BYTE PANDA","PHANTOM"].map((n,i) => <button className={selected === i ? "selected" : ""} key={n} onClick={() => unlockCharacter(i)}><b>{["🦸","👩🏻‍🚀","🐼","🐺"][i]}</b><span>{n}</span><small>{unlocked.includes(i) ? selected === i ? "SELECTED ✓" : "UNLOCKED · SELECT" : ["","500 ⚡","1,200 ⚡","2,200 ⚡"][i]}</small></button>)}</div>}
          {screen === "upgrades" && <div className="wr-upgrade"><p>ENERGY SHIELD · LEVEL {upgrade + 1}</p><p>Protect yourself from one collision per run.</p><button onClick={() => { if (coins >= 350 * (upgrade + 1)) { setCoins(v => { const n = v - 350 * (upgrade + 1); localStorage.setItem("wire3d-coins",String(n)); return n; }); setUpgrade(v => v + 1); } }}>UPGRADE · {350 * (upgrade + 1)} ⚡</button></div>}
          {screen === "shop" && <div className="wr-cards"><button onClick={() => changeScreen("characters")}><b>🦸</b><span>RUNNERS</span><small>Unlock heroes</small></button><button onClick={() => changeScreen("upgrades")}><b>🛡️</b><span>POWER UPS</span><small>Boost your run</small></button><button><b>💎</b><span>GEMS</span><small>Premium currency</small></button></div>}
          {screen === "leaderboard" && <div className="wr-info"><b>1 · YOU</b><strong>{best.toLocaleString()} PTS</strong><p>Your personal best. Global rankings will be connected in a later online-services pass.</p></div>}
          {screen === "achievements" && <div className="wr-info"><p>🏅 FIRST RUN · Complete your first run</p><p>⚡ ENERGY HUNTER · Collect 100 energy coins ({coins}/100)</p><p>💎 GEM SEEKER · Collect 10 gems ({gems}/10)</p><p>🚀 SKY LEGEND · Reach 2,500 points ({best}/2500)</p></div>}
          {screen === "rewards" && <div className="wr-info"><b>DAILY ENERGY DROP</b><p>Claim your welcome reward of 100 energy coins.</p><button onClick={() => { const today = new Date().toDateString(); if (localStorage.getItem("wire3d-reward") !== today) { setCoins(v => { const n = v + 100; localStorage.setItem("wire3d-coins",String(n)); return n; }); localStorage.setItem("wire3d-reward",today); } }}>CLAIM REWARD +100 ⚡</button></div>}
          {screen === "events" && <div className="wr-info"><b>NEON CITY CHALLENGE</b><p>Beat your best distance and collect as much energy as possible. New seasonal events are coming.</p></div>}
          <button className="wr-secondary" onClick={back}>← BACK TO MAIN MENU</button></>}
        </div></div>}
        {screen === "playing" && <div className="wr-mobile-controls"><button onClick={() => move(-1)}>‹</button><button onClick={() => move(1)}>›</button></div>}
      </div>
      <aside className="wr-right"><button className="wr-main-action" onClick={startRun}>▶ PLAY</button>{menuButton("LEVELS","levels","📍")}{menuButton("CHARACTERS","characters","♟")}{menuButton("UPGRADES","upgrades","⌃")}{menuButton("SHOP","shop","🛒")}<div className="wr-mission"><b>DAILY MISSION</b><p>Collect 25 energy coins</p><small>{Math.min(coins,25)} / 25</small><i><em style={{width:Math.min(100,coins*4)+"%"}} /></i></div></aside>
    </section>
    <footer className="wr-footer"><span>SMART GAMES · ARCADE DIVISION</span><span>3D WEBGL EXPERIENCE · {muted ? "SOUND OFF" : "SOUND ON"}</span></footer>
  </main>;
}
