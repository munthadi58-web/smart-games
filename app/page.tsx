"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase/client";
import AuthPanel from "./components/AuthPanel";

type Language = "en" | "ar";
type Game = {
  id: string;
  slug: string;
  title_en: string;
  title_ar: string;
  description_en: string | null;
  description_ar: string | null;
  status: "live" | "coming_soon" | "disabled";
};
const copy = {
  en: {nav:["Home","Games","Leaderboard","Daily Challenge"],tag:"YOUR NEXT LEVEL STARTS HERE",title:"PLAY SMART.",title2:"THINK BIG.",desc:"Challenge your mind. Beat your best score. Climb the global leaderboard.",start:"EXPLORE GAMES",top:"TOP GAMES",view:"VIEW ALL",players:"PLAYERS WORLDWIDE",games:"GAMES TO MASTER",daily:"DAILY CHALLENGES",soon:"COMING SOON",play:"PLAY NOW",footer:"Play. Think. Win.",login:"LOG IN",signup:"SIGN UP",loading:"Loading games…",offline:"Showing the starter catalog. Connect Supabase to load the live catalog."},
  ar: {nav:["الرئيسية","الألعاب","لوحة المتصدرين","تحدي اليوم"],tag:"مستواك القادم يبدأ هنا",title:"العب بذكاء.",title2:"فكّر بشكل أكبر.",desc:"تحدَّ عقلك، وحطّم أفضل نتائجك، واصعد إلى قمة الترتيب العالمي.",start:"اكتشف الألعاب",top:"أبرز الألعاب",view:"عرض الكل",players:"لاعبون حول العالم",games:"ألعاب بانتظارك",daily:"تحديات يومية",soon:"قريباً",play:"العب الآن",footer:"العب. فكّر. انتصر.",login:"تسجيل الدخول",signup:"إنشاء حساب",loading:"جارٍ تحميل الألعاب…",offline:"يتم عرض قائمة البداية. اربط Supabase لتحميل قائمة الألعاب المباشرة."}
};
const starterGames: Game[] = [
  {id:"smart-quiz",slug:"smart-quiz",title_en:"SMART QUIZ",title_ar:"اختبار المعلومات",description_en:"Test your knowledge across exciting categories.",description_ar:"اختبر معلوماتك في فئات متنوعة.",status:"live"},
  {id:"memory-master",slug:"memory-master",title_en:"MEMORY MASTER",title_ar:"تحدي الذاكرة",description_en:"Remember the pattern. Beat every level.",description_ar:"تذكّر النمط واجتز كل المستويات.",status:"live"},
  {id:"number-challenge",slug:"number-challenge",title_en:"NUMBER CHALLENGE",title_ar:"تحدي الأرقام",description_en:"Think fast. Solve smarter.",description_ar:"فكّر بسرعة وحل المسائل بذكاء.",status:"live"},
  {id:"word-master",slug:"word-master",title_en:"WORD MASTER",title_ar:"خبير الكلمات",description_en:"Find the words hidden in every puzzle.",description_ar:"اكتشف الكلمات المخفية في الألغاز.",status:"live"},
  {id:"puzzle-master",slug:"puzzle-master",title_en:"PUZZLE MASTER",title_ar:"خبير الألغاز",description_en:"Piece together the perfect solution.",description_ar:"ركّب القطع للوصول إلى الحل.",status:"live"},
  {id:"speed-challenge",slug:"speed-challenge",title_en:"SPEED CHALLENGE",title_ar:"تحدي السرعة",description_en:"How quick are your reactions?",description_ar:"اختبر سرعة ردّة فعلك.",status:"live"},
  {id:"wire-runner",slug:"wire-runner",title_en:"WIRE RUNNER",title_ar:"عدّاء الأسلاك",description_en:"Dash across live wires, dodge crows and collect stars.",description_ar:"اركض فوق الأسلاك، تفادَ الغربان واجمع النجوم.",status:"live"}
];
const icons: Record<string,string> = {"smart-quiz":"✦","memory-master":"▦","number-challenge":"＋","word-master":"Aa","puzzle-master":"◇","speed-challenge":"ϟ","wire-runner":"⚡"};
export default function Home() {
 const [lang,setLang]=useState<Language>("en");
 const [catalog,setCatalog]=useState<Game[]>(starterGames);
 const [loaded,setLoaded]=useState(false);
 const [authMode,setAuthMode]=useState<"login"|"signup"|null>(null);
 const t=copy[lang]; const rtl=lang==="ar";
 useEffect(() => {
   let active = true;
   async function loadGames() {
     if (!supabase) { setLoaded(true); return; }
     const {data,error}=await supabase.from("sg_games").select("id,slug,title_en,title_ar,description_en,description_ar,status").order("sort_order");
     if (active && !error && data && data.length) setCatalog((data as Game[]).map(g => ({...g, status: g.status === "disabled" ? "disabled" : "live"})));
     if (active) setLoaded(true);
   }
   void loadGames();
   return () => { active=false; };
 }, []);
 return <main dir={rtl?"rtl":"ltr"} className={rtl?"rtl":""}>
  <header className="nav wrap"><a className="brand" href="#"><span className="brand-mark">S<span>G</span></span><span>SMART<span className="green">GAMES</span></span></a><nav>{t.nav.map((x,i)=><a key={x} href={i===1?"#games":"#"}>{x}</a>)}</nav><div className="nav-actions"><button className="lang" onClick={()=>setLang(rtl?"en":"ar")}>{rtl?"EN":"عربي"}</button><a className="login" href="/profile">{rtl?"ملفي":"PROFILE"}</a><button className="login" onClick={()=>setAuthMode("login")}>{t.login}</button><button className="signup" onClick={()=>setAuthMode("signup")}>{t.signup}</button></div></header>
  <section className="hero wrap"><div className="hero-copy"><div className="eyebrow"><i/> {t.tag}</div><h1>{t.title}<br/><span>{t.title2}</span></h1><p>{t.desc}</p><a className="cta" href="#games">{t.start}<b>↗</b></a><div className="stats"><div><strong>{String(catalog.length).padStart(2,"0")}</strong><small>{t.games}</small></div><div><strong>∞</strong><small>{t.daily}</small></div><div><strong>01</strong><small>{t.players}</small></div></div></div><div className="hero-art hero-poster-wrap"><img className="hero-poster" src="/games/smart-games-home.webp" alt="SMART GAMES featured artwork"/></div></section>
  <section className="games-section wrap" id="games"><div className="section-head"><div><div className="eyebrow"><i/> THE ARENA</div><h2>{t.top}</h2></div><a href="#games" className="view">{t.view} ↗</a></div>{!loaded&&<p className="catalog-note">{t.loading}</p>}<div className="game-grid">{catalog.filter(g=>g.status!=="disabled").map((g,i)=><article className={"game-card "+(i%2===0?"blue":"green")} key={g.id}><div className="game-art"><img src={`/games/${g.slug}.webp`} alt={rtl?g.title_ar:g.title_en}/><span className={g.status==="live"?"live":"soon"}>{g.status==="live"?(rtl?"متاحة الآن":"PLAYABLE"):(rtl?"قريباً":"COMING SOON")}</span></div><div className="card-top"><span className="game-icon">{icons[g.slug]||"✦"}</span><span className="game-index">{String(i+1).padStart(2,"0")}</span></div><div className="game-number">{String(i+1).padStart(2,"0")}</div><h3>{rtl?g.title_ar:g.title_en}</h3><p>{rtl?(g.description_ar||""): (g.description_en||"")}</p><a className="play" href={`/games/${g.slug}`}>{t.play} <span>↗</span></a></article>)}</div></section>
  {authMode && <AuthPanel language={lang} initialMode={authMode} onClose={()=>setAuthMode(null)} />}
  <footer className="footer wrap"><a className="brand" href="#"><span className="brand-mark">S<span>G</span></span><span>SMART<span className="green">GAMES</span></span></a><span>{t.footer} © 2026 SMART GAMES</span><span className="footer-glow">BUILT FOR EVERY MIND</span></footer>
 </main>
}
