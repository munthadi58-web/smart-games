"use client";

import { useEffect, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";

type Lang = "en" | "ar";
const names: Record<string,{en:string;ar:string;desc:string}> = {
 "smart-quiz":{en:"SMART QUIZ",ar:"اختبار المعلومات",desc:"Answer five quick questions and earn points."},
 "memory-master":{en:"MEMORY MASTER",ar:"تحدي الذاكرة",desc:"Find all matching pairs."},
 "number-challenge":{en:"NUMBER CHALLENGE",ar:"تحدي الأرقام",desc:"Solve as many calculations as you can."},
 "word-master":{en:"WORD MASTER",ar:"خبير الكلمات",desc:"Unscramble the hidden word."},
 "puzzle-master":{en:"PUZZLE MASTER",ar:"خبير الألغاز",desc:"Put the tiles in the right order. Tap a tile beside the empty space."},
 "speed-challenge":{en:"SPEED CHALLENGE",ar:"تحدي السرعة",desc:"Wait for green, then react as fast as you can."}
};
const quiz = [
 {q:"Which planet is known as the Red Planet?",qa:"أي كوكب يُعرف بالكوكب الأحمر؟",a:["Venus","Mars","Jupiter","Mercury"],aa:["الزهرة","المريخ","المشتري","عطارد"],correct:1},
 {q:"How many sides does a hexagon have?",qa:"كم ضلعاً للشكل السداسي؟",a:["5","6","7","8"],aa:["5","6","7","8"],correct:1},
 {q:"What is the largest ocean on Earth?",qa:"ما أكبر محيط على كوكب الأرض؟",a:["Atlantic","Indian","Pacific","Arctic"],aa:["الأطلسي","الهندي","الهادئ","المتجمد الشمالي"],correct:2},
 {q:"Which gas do plants absorb?",qa:"أي غاز تمتصه النباتات؟",a:["Oxygen","Nitrogen","Carbon dioxide","Hydrogen"],aa:["الأكسجين","النيتروجين","ثاني أكسيد الكربون","الهيدروجين"],correct:2},
 {q:"How many minutes are in two hours?",qa:"كم دقيقة في ساعتين؟",a:["100","110","120","140"],aa:["100","110","120","140"],correct:2}
];
const words:Record<Lang,string[]> = {en:["PLANET","GARDEN","PUZZLE","ORANGE","BRIGHT","SILVER","STREAM","CASTLE"],ar:["مدرسة","حديقة","تفاحة","سيارة","نجمة","قمر","كتاب","بحر"]};
const shuffle = <T,>(arr:T[]) => [...arr].sort(()=>Math.random()-.5);
function makeSolvablePuzzle(){let board=[1,2,3,4,5,6,7,8,0];let prev=-1;for(let step=0;step<70;step++){const z=board.indexOf(0);const opts=[z-3,z+3,...(z%3>0?[z-1]:[]),...(z%3<2?[z+1]:[])].filter(i=>i>=0&&i<9&&Math.abs(Math.floor(i/3)-Math.floor(z/3))+Math.abs(i%3-z%3)===1&&i!==prev);const pick=opts[Math.floor(Math.random()*opts.length)];[board[z],board[pick]]=[board[pick],board[z]];prev=z;}return board;}
export default function GamePage(){
 const params=useParams<{slug:string}>(); const router=useRouter(); const slug=params.slug;
 const [lang,setLang]=useState<Lang>("en"); const ar=lang==="ar";
 const [score,setScore]=useState(0); const [best,setBest]=useState(0); const [round,setRound]=useState(0); const [finished,setFinished]=useState(false);
 const [quizIndex,setQuizIndex]=useState(0); const [quizAnswers,setQuizAnswers]=useState<number[]>([]);
 const [deck,setDeck]=useState<string[]>([]); const [flipped,setFlipped]=useState<number[]>([]); const [matched,setMatched]=useState<number[]>([]);
 const [equation,setEquation]=useState({a:8,b:7,op:"×",answer:56}); const [answer,setAnswer]=useState("");
 const [word,setWord]=useState("PLANET"); const [scramble,setScramble]=useState("TNLEPA");
 const [tiles,setTiles]=useState<number[]>([1,2,3,4,5,6,7,8,0]);
 const [reaction,setReaction]=useState<"idle"|"waiting"|"ready"|"done">("idle"); const [reactionMs,setReactionMs]=useState<number|null>(null); const [startedAt,setStartedAt]=useState(0); const reactionTimer=useRef<ReturnType<typeof window.setTimeout>|null>(null);
 const game=names[slug];
 useEffect(()=>{if(slug==="memory-master")setDeck(shuffle(["◆","●","▲","★","◆","●","▲","★"])); if(slug==="word-master")newWord("en");if(slug==="puzzle-master")setTiles(makeSolvablePuzzle());setBest(Number(localStorage.getItem("sg-best-"+slug)||0));},[slug]);
 useEffect(()=>()=>{if(reactionTimer.current)clearTimeout(reactionTimer.current);},[]);
 useEffect(()=>{if(score>best){localStorage.setItem("sg-best-"+slug,String(score));setBest(score);}},[score,best,slug]);
 function newWord(language:Lang){const w=words[language][Math.floor(Math.random()*words[language].length)];setWord(w);setScramble(shuffle(Array.from(w)).join(""));setAnswer("");}
 function newEquation(){const a=2+Math.floor(Math.random()*12),b=2+Math.floor(Math.random()*12);setEquation({a,b,op:"×",answer:a*b});setAnswer("");}
 function reset(){if(reactionTimer.current){clearTimeout(reactionTimer.current);reactionTimer.current=null;}setScore(0);setRound(0);setFinished(false);setQuizIndex(0);setQuizAnswers([]);setFlipped([]);setMatched([]);setReaction("idle");setReactionMs(null);if(slug==="memory-master")setDeck(shuffle(["◆","●","▲","★","◆","●","▲","★"]));if(slug==="number-challenge")newEquation();if(slug==="word-master")newWord(lang);if(slug==="puzzle-master")setTiles(makeSolvablePuzzle());}
 function chooseQuiz(n:number){const correct=n===quiz[quizIndex].correct;const next=quizAnswers.length+1;setQuizAnswers(v=>[...v,n]);setScore(v=>v+(correct?20:0));if(next>=quiz.length)setFinished(true);else setQuizIndex(v=>v+1);}
 function flipCard(i:number){if(flipped.length===2||flipped.includes(i)||matched.includes(i))return;const next=[...flipped,i];setFlipped(next);if(next.length===2){if(deck[next[0]]===deck[next[1]]){setTimeout(()=>{setMatched(v=>[...v,...next]);setFlipped([]);setScore(v=>v+25);if(matched.length+2===deck.length)setFinished(true);},450);}else setTimeout(()=>setFlipped([]),750);}}
 function submitNumber(e:React.FormEvent){e.preventDefault();if(Number(answer)===equation.answer){setScore(v=>v+10);setRound(v=>v+1);newEquation();}else setAnswer("");}
 function submitWord(e:React.FormEvent){e.preventDefault();if(answer.trim().toLocaleUpperCase(ar?"ar":"en")===word){setScore(v=>v+20);setRound(v=>v+1);newWord(lang);}}
 function moveTile(i:number){const zero=tiles.indexOf(0);if(Math.abs(Math.floor(i/3)-Math.floor(zero/3))+Math.abs(i%3-zero%3)!==1)return;const next=[...tiles];[next[i],next[zero]]=[next[zero],next[i]];setTiles(next);if(next.every((n,k)=>n===(k+1)%9)){setScore(100);setFinished(true);}}
 function startReaction(){if(reactionTimer.current)clearTimeout(reactionTimer.current);setReaction("waiting");setReactionMs(null);const delay=1000+Math.random()*2500;reactionTimer.current=window.setTimeout(()=>{reactionTimer.current=null;setStartedAt(Date.now());setReaction("ready");},delay);}
 function hitReaction(){if(reaction==="waiting"){if(reactionTimer.current){clearTimeout(reactionTimer.current);reactionTimer.current=null;}setReaction("done");setReactionMs(-1);return;}if(reaction==="ready"){const ms=Date.now()-startedAt;setReactionMs(ms);setScore(v=>v+Math.max(1,Math.round(1000/ms*10)));setReaction("done");}}
 const title=game?.[ar?"ar":"en"]||"GAME";
 if(!game)return <main className="game-room"><p>Game not found.</p><button onClick={()=>router.push("/")}>HOME</button></main>;
 return <main className="game-room" dir={ar?"rtl":"ltr"}>
  <header className="game-room-head"><a href="/" className="game-brand">SG <span>SMART GAMES</span></a><div><button className="game-lang" onClick={()=>{const next=ar?"en":"ar";setLang(next);if(slug==="word-master")newWord(next);}}>{ar?"EN":"عربي"}</button><button className="game-home" onClick={()=>router.push("/")}>{ar?"الرئيسية":"HOME"}</button></div></header>
  <section className="game-shell"><div className="game-kicker">{ar?"ساحة الألعاب الذكية":"SMART GAMES ARENA"}</div><h1>{title}</h1><p className="game-desc">{ar?({ "smart-quiz":"أجب عن خمسة أسئلة واربح النقاط.","memory-master":"اعثر على كل البطاقات المتطابقة.","number-challenge":"حل أكبر عدد من العمليات الحسابية.","word-master":"رتّب الحروف لاكتشاف الكلمة.","puzzle-master":"رتّب المربعات بالضغط على المربع المجاور للفراغ.","speed-challenge":"انتظر اللون الأخضر ثم اضغط بأسرع ما يمكن."}[slug]):game.desc}</p>
  <div className="game-scorebar"><div><small>{ar?"النقاط":"SCORE"}</small><strong>{score}</strong></div><div><small>{ar?"الجولة":"ROUND"}</small><strong>{round+(slug==="smart-quiz"?quizAnswers.length:0)}</strong></div><div><small>{ar?"أفضل نتيجة":"PERSONAL BEST"}</small><strong>{best}</strong></div></div>
  <div className="game-board">
   {finished?<div className="game-finished"><div className="finish-star">✦</div><h2>{ar?"أحسنت!":"WELL PLAYED!"}</h2><p>{ar?"نتيجتك النهائية":"Your final score"}: <b>{score}</b></p><button className="game-primary" onClick={reset}>{ar?"العب مرة أخرى":"PLAY AGAIN"}</button></div>:null}
   {!finished&&slug==="smart-quiz"&&<div className="quiz-view"><div className="game-progress">{ar?"السؤال":"QUESTION"} {quizIndex+1} / {quiz.length}</div><h2>{ar?quiz[quizIndex].qa:quiz[quizIndex].q}</h2><div className="quiz-options">{(ar?quiz[quizIndex].aa:quiz[quizIndex].a).map((a,i)=><button key={a} onClick={()=>chooseQuiz(i)}>{a}</button>)}</div></div>}
   {!finished&&slug==="memory-master"&&<div className="memory-grid">{deck.map((v,i)=><button key={i} className={"memory-tile "+(flipped.includes(i)||matched.includes(i)?"revealed":"")} onClick={()=>flipCard(i)}>{flipped.includes(i)||matched.includes(i)?v:"?"}</button>)}</div>}
   {!finished&&slug==="number-challenge"&&<div className="challenge-view"><div className="math-question">{equation.a} {equation.op} {equation.b} <span>= ?</span></div><form onSubmit={submitNumber}><input type="number" value={answer} onChange={e=>setAnswer(e.target.value)} autoFocus placeholder="?" /><button className="game-primary">{ar?"تحقق":"SUBMIT"}</button></form><small>{ar?"كل إجابة صحيحة = 10 نقاط":"Each correct answer = 10 points"}</small></div>}
   {!finished&&slug==="word-master"&&<div className="challenge-view"><div className="word-tiles">{scramble.split("").map((c,i)=><span key={i}>{c}</span>)}</div><form onSubmit={submitWord}><input value={answer} onChange={e=>setAnswer(e.target.value)} placeholder={ar?"اكتب الكلمة":"TYPE THE WORD"} /><button className="game-primary">{ar?"تحقق":"SUBMIT"}</button></form><small>{ar?"رتّب الحروف لتكوين كلمة صحيحة":"Unscramble the letters into a real word"}</small></div>}
   {!finished&&slug==="puzzle-master"&&<div className="puzzle-view"><div className="puzzle-grid">{tiles.map((n,i)=><button key={i} className={n===0?"empty":""} onClick={()=>moveTile(i)}>{n||""}</button>)}</div><small>{ar?"اضغط مربعاً بجوار الفراغ لتحريكه":"Tap a tile next to the empty space to move it"}</small><button className="game-primary puzzle-restart" onClick={reset}>{ar?"إعادة من البداية":"RESTART"}</button></div>}
   {!finished&&slug==="speed-challenge"&&<div className="reaction-view"><div className="reaction-status"><span className={reaction==="ready"?"status-dot active":reaction==="waiting"?"status-dot pulse":"status-dot"}></span><span>{reaction==="idle"?(ar?"اختبار زمن الاستجابة":"REACTION TEST"):reaction==="waiting"?(ar?"استعد… لا تضغط بعد":"GET READY — DON’T TAP YET"):reaction==="ready"?(ar?"الآن! اضغط بسرعة":"GO! TAP NOW"):reactionMs===-1?(ar?"ضغطت مبكراً":"FALSE START"):(ar?"اكتملت الجولة":"ROUND COMPLETE")}</span></div><p className="reaction-instruction">{reaction==="idle"?(ar?"اضغط ابدأ عندما تكون مستعداً":"Tap start when you are ready"):reaction==="waiting"?(ar?"انتظر حتى يتحول الزر إلى الأخضر":"Wait until the button turns green"):reaction==="ready"?(ar?"اضغط على الزر الآن!":"Tap the button now!"):reactionMs===-1?(ar?"انتظر ظهور الأخضر في الجولة التالية":"Wait for green next time"):(ar?"زمن استجابتك":"YOUR REACTION TIME")}</p><button className={"reaction-button "+(reaction==="ready"?"go":"")} onClick={reaction==="idle"||reaction==="done"?startReaction:hitReaction}>{reaction==="idle"?(ar?"ابدأ الاختبار":"START TEST"):reaction==="waiting"?(ar?"انتظر…":"WAIT…"):reaction==="ready"?(ar?"اضغط الآن":"TAP NOW"):reactionMs===-1?(ar?"حاول مرة أخرى":"TRY AGAIN"):(ar?"جولة جديدة":"PLAY AGAIN")}</button>{reactionMs!==null&&reactionMs>0&&<div className="reaction-result"><strong>{reactionMs}<small> ms</small></strong><span>{ar?"زمن الاستجابة":"REACTION TIME"}</span></div>}</div>}
  </div><div className="game-footnote">{ar?"احفظ نتيجتك بتسجيل الدخول قريباً.":"Scores are currently tracked in this session. Account leaderboard syncing is the next stage."}</div></section>
  <script />
 </main>;
}
