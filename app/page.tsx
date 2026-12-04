"use client";

import { useState } from "react";

type Language = "en" | "ar";
const copy = {
  en: {nav:["Home","Games","Leaderboard","Daily Challenge"],tag:"YOUR NEXT LEVEL STARTS HERE",title:"PLAY SMART.",title2:"THINK BIG.",desc:"Challenge your mind. Beat your best score. Climb the global leaderboard.",start:"EXPLORE GAMES",top:"TOP GAMES",view:"VIEW ALL",players:"PLAYERS WORLDWIDE",games:"GAMES TO MASTER",daily:"DAILY CHALLENGES",soon:"COMING SOON",play:"PLAY NOW",footer:"Play. Think. Win.",login:"LOG IN",signup:"SIGN UP"},
  ar: {nav:["الرئيسية","الألعاب","لوحة المتصدرين","تحدي اليوم"],tag:"مستواك القادم يبدأ هنا",title:"العب بذكاء.",title2:"فكّر بشكل أكبر.",desc:"تحدَّ عقلك، وحطّم أفضل نتائجك، واصعد إلى قمة الترتيب العالمي.",start:"اكتشف الألعاب",top:"أبرز الألعاب",view:"عرض الكل",players:"لاعبون حول العالم",games:"ألعاب بانتظارك",daily:"تحديات يومية",soon:"قريباً",play:"العب الآن",footer:"العب. فكّر. انتصر.",login:"تسجيل الدخول",signup:"إنشاء حساب"}
};
const games = [
  {n:"SMART QUIZ",ar:"اختبار المعلومات",d:"Test your knowledge across exciting categories.",da:"اختبر معلوماتك في فئات متنوعة.",icon:"✦",color:"blue",status:"LIVE"},
  {n:"MEMORY MASTER",ar:"تحدي الذاكرة",d:"Remember the pattern. Beat every level.",da:"تذكّر النمط واجتز كل المستويات.",icon:"▦",color:"green",status:"COMING SOON"},
  {n:"NUMBER CHALLENGE",ar:"تحدي الأرقام",d:"Think fast. Solve smarter.",da:"فكّر بسرعة وحل المسائل بذكاء.",icon:"＋",color:"blue",status:"COMING SOON"},
  {n:"WORD MASTER",ar:"خبير الكلمات",d:"Find the words hidden in every puzzle.",da:"اكتشف الكلمات المخفية في الألغاز.",icon:"Aa",color:"green",status:"COMING SOON"},
  {n:"PUZZLE MASTER",ar:"خبير الألغاز",d:"Piece together the perfect solution.",da:"ركّب القطع للوصول إلى الحل.",icon:"◇",color:"blue",status:"COMING SOON"},
  {n:"SPEED CHALLENGE",ar:"تحدي السرعة",d:"How quick are your reactions?",da:"اختبر سرعة ردّة فعلك.",icon:"ϟ",color:"green",status:"COMING SOON"}
];
export default function Home() {
 const [lang,setLang]=useState<Language>("en"); const t=copy[lang]; const rtl=lang==="ar";
 return <main dir={rtl?"rtl":"ltr"} className={rtl?"rtl":""}>
  <header className="nav wrap"><a className="brand" href="#"><span className="brand-mark">S<span>G</span></span><span>SMART<span className="green">GAMES</span></span></a><nav>{t.nav.map((x,i)=><a key={x} href={i===1?"#games":"#"}>{x}</a>)}</nav><div className="nav-actions"><button className="lang" onClick={()=>setLang(rtl?"en":"ar")}>{rtl?"EN":"عربي"}</button><button className="login">{t.login}</button><button className="signup">{t.signup}</button></div></header>
  <section className="hero wrap"><div className="hero-copy"><div className="eyebrow"><i/> {t.tag}</div><h1>{t.title}<br/><span>{t.title2}</span></h1><p>{t.desc}</p><a className="cta" href="#games">{t.start}<b>↗</b></a><div className="stats"><div><strong>06</strong><small>{t.games}</small></div><div><strong>∞</strong><small>{t.daily}</small></div><div><strong>01</strong><small>{t.players}</small></div></div></div><div className="hero-art"><div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="core"><span>SG</span><small>PLAY SMART</small></div><div className="float-chip chip-one">✦ QUIZ</div><div className="float-chip chip-two">ϟ PLAY</div><div className="float-chip chip-three">LEVEL UP</div></div></section>
  <section className="games-section wrap" id="games"><div className="section-head"><div><div className="eyebrow"><i/> THE ARENA</div><h2>{t.top}</h2></div><a href="#games" className="view">{t.view} ↗</a></div><div className="game-grid">{games.map((g,i)=><article className={"game-card "+g.color} key={g.n}><div className="card-top"><span className="game-icon">{g.icon}</span><span className={g.status==="LIVE"?"live":"soon"}>{rtl?(g.status==="LIVE"?"متاحة الآن":"قريباً"):g.status}</span></div><div className="game-number">0{i+1}</div><h3>{rtl?g.ar:g.n}</h3><p>{rtl?g.da:g.d}</p><button className="play" disabled={g.status!=="LIVE"}>{g.status==="LIVE"?t.play:t.soon} <span>↗</span></button></article>)}</div></section>
  <footer className="footer wrap"><a className="brand" href="#"><span className="brand-mark">S<span>G</span></span><span>SMART<span className="green">GAMES</span></span></a><span>{t.footer} © 2026 SMART GAMES</span><span className="footer-glow">BUILT FOR EVERY MIND</span></footer>
 </main>
}
