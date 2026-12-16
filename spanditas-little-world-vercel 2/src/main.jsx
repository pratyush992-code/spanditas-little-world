import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Menu, X, ArrowUpRight, Heart, MapPin, Camera, Music2, Utensils,
  GraduationCap, Sparkles, Play, Pause, Shuffle, ChevronLeft, ChevronRight,
  Volume2, VolumeX, Mail, Phone, Copy, Moon, Dumbbell, Leaf, Star, RotateCcw
} from "lucide-react";
import "./style.css";

const hero = "/images/spandita-hero.jpeg";
const memories = [
  "/images/memory-1.jpeg", "/images/memory-2.jpeg", "/images/memory-3.jpeg",
  "/images/memory-4.jpeg", "/images/memory-5.jpeg"
];
const destinations = [
  {name:"Karol Tibba", place:"Himachal Pradesh", note:"A quiet trail, forest air and the kind of view that makes you pause.", img:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85"},
  {name:"Spiti Valley", place:"Himachal Pradesh", note:"Wide-open skies, winding roads and the beautiful stillness of the Himalayas.", img:"https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85"},
  {name:"Sikkim", place:"India", note:"Green valleys, mountain air and peaceful places worth remembering.", img:"https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=85"}
];
const quizzes = [
 {title:"How well do you know Spandita?", qs:[
  ["What is Spandita's favourite song?",["Jiya – Gunday","Tum Hi Ho","Kesariya","Raataan Lambiyan"],0],
  ["Where is she currently studying?",["Delhi University","Siliguri College","IGNOU","Calcutta University"],1],
  ["Which stream did she choose in Classes 11 and 12?",["Science","Commerce","Arts","Medical"],2],
  ["What kind of places does she love?",["Mountains","Busy factories","Deserts only","Shopping malls only"],0],
  ["Which reality shows does she enjoy?",["Roadies, Bigg Boss and Splitsvilla","Only cricket shows","Only news","None of these"],0]
 ]},
 {title:"Choose Spandita's vibe", qs:[
  ["What would make her happiest on a peaceful holiday?",["Exploring mountains","Sitting in an office","Working all day","A factory tour"],0],
  ["What type of music does she enjoy?",["Soft romantic music","Only heavy metal","Only instrumental","None"],0],
  ["What is another interest of hers?",["Gymming","Racing cars","Fishing","Gardening professionally"],0],
  ["What kind of movies interest her?",["Horror","Only documentaries","Only sports films","None"],0],
  ["Which is more her style?",["Nature and peaceful surroundings","Constant noise","Crowded factories","Endless traffic"],0]
 ]},
 {title:"True or false — Spandita edition", qs:[
  ["Spandita loves travelling.",["True","False"],0],
  ["She studied Science in Class 12.",["True","False"],1],
  ["She loves her family.",["True","False"],0],
  ["She enjoys horror movies and books.",["True","False"],0],
  ["Her favourite song is Jiya from Gunday.",["True","False"],0],
  ["She studies at Siliguri College.",["True","False"],0],
  ["She dislikes mountains.",["True","False"],1],
  ["She enjoys gymming.",["True","False"],0]
 ]}
];
const foodIdeas = ["Pizza and a movie night 🍕","A cosy plate of momos 🥟","Something sweet and chocolatey 🍫","A delicious burger 🍔","Coffee and a little dessert ☕","A new café to explore 🧁"];
const nav = ["Home","About","Education","Travel","Food","Music","Family","Entertainment","Gallery","Quizzes","Horror Game","Note","Contact"];
const id = s => s.toLowerCase().replaceAll(" ","-");

function App(){
 const [menu,setMenu]=useState(false), [clicks,setClicks]=useState([]), [food,setFood]=useState("Tap the button and let the cravings decide…");
 const [gallery,setGallery]=useState(0), [playing,setPlaying]=useState(false), [quiz,setQuiz]=useState(0), [qIndex,setQIndex]=useState(0), [answers,setAnswers]=useState([]), [finished,setFinished]=useState(false);
 const [horror,setHorror]=useState({level:0,step:0,ended:false,win:false}), [sound,setSound]=useState(false), [noteOpen,setNoteOpen]=useState(false), [copied,setCopied]=useState("");
 const [revealed,setRevealed]=useState([]);
 const [shuffled,setShuffled]=useState(memories);
 useEffect(()=>{ if(!playing) return; const timer=setInterval(()=>setGallery(g=>(g+1)%shuffled.length),2800); return ()=>clearInterval(timer); },[playing,shuffled.length]);
 useEffect(()=>{ const fn=e=>{ if(e.target.closest("button,a,input,textarea,select"))return; const x=e.clientX, y=e.clientY, k=Date.now(); setClicks(a=>[...a,{x,y,k}].slice(-7)); setTimeout(()=>setClicks(a=>a.filter(c=>c.k!==k)),1100); }; window.addEventListener("click",fn); return ()=>window.removeEventListener("click",fn); },[]);
 const questions=quizzes[quiz].qs;
 const score=answers.reduce((n,a,i)=>n+(a===questions[i]?.[2]?1:0),0);
 function resetQuiz(n=quiz){setQuiz(n);setQIndex(0);setAnswers([]);setFinished(false)}
 function answer(a){const next=[...answers,a];setAnswers(next);if(qIndex===questions.length-1)setFinished(true);else setQIndex(qIndex+1)}
 function nextHorror(choice){
   const {level,step}=horror;
   if(level===0){ if(choice===1)setHorror({level:1,step:0,ended:false,win:false}); else if(choice===2)setHorror({level:0,step:1,ended:true,win:false}); else setHorror({level:0,step:2,ended:false,win:false});}
   else if(level===1){ if(choice===1)setHorror({level:2,step:0,ended:false,win:false}); else setHorror({level:1,step:1,ended:true,win:false});}
   else setHorror({level:2,step:1,ended:true,win:choice===0});
 }
 function copyText(value,label){navigator.clipboard?.writeText(value);setCopied(label);setTimeout(()=>setCopied(""),1600)}
 const navTo=(s)=>{document.getElementById(id(s))?.scrollIntoView({behavior:"smooth"});setMenu(false)};
 return <div className="site">
  <div className="grain"/>
  {clicks.map(c=><div key={c.k} className="click-pop" style={{left:c.x,top:c.y}}><img src={hero}/><span>✿</span></div>)}
  <header className="topbar"><a className="brand" href="#home" onClick={e=>{e.preventDefault();navTo("Home")}}>spandita<span>’s little world</span> 🌷</a>
   <button className="menu-toggle" onClick={()=>setMenu(!menu)} aria-label="Toggle navigation">{menu?<X/>:<Menu/>}</button>
   <nav className={menu?"nav open":"nav"}>{nav.map(n=><button key={n} onClick={()=>navTo(n)}>{n}</button>)}</nav>
  </header>
  <main>
   <section id="home" className="hero section">
    <div className="hero-backdrop"/>
    <div className="hero-copy"><span className="eyebrow">A LITTLE UNIVERSE OF HER OWN</span><h1>Welcome to<br/><em>Spandita’s</em><br/>Little World <span>🌷</span></h1><p>A little sunshine, a little madness, a lot of mountains, music and beautiful memories.</p><button className="primary" onClick={()=>navTo("About")}>Enter her world <ArrowUpRight size={17}/></button><div className="hero-stamp">collecting<br/>little joys <Heart size={17}/></div></div>
    <div className="hero-photo-wrap"><div className="photo-tape"/> <img className="hero-photo" src={hero} alt="Spandita smiling outdoors"/><div className="photo-caption">sunshine in human form ✿</div></div>
    <div className="hero-bottom">SCROLL TO WANDER <span>↓</span></div>
   </section>
   <section id="about" className="section about section-pad">
    <div className="section-kicker">01 / A LITTLE INTRODUCTION</div><div className="about-grid"><div><h2>So, who is<br/><em>Spandita?</em></h2><p className="lead">A curious heart with a soft spot for mountains, meaningful moments and all things lovely.</p></div><div className="about-text"><p>Meet Spandita Sha, a second-year BA student who believes life is made of little adventures, beautiful places, delicious food, meaningful relationships and unforgettable memories.</p><p>She is enthusiastic, curious and full of life. Whether it is exploring mountains, enjoying a romantic song, watching a movie, spending time with family or discovering a new food place, she finds happiness in the little things.</p><p>She loves peaceful surroundings, nature, mountains and experiences that make life beautiful.</p></div></div>
    <div className="traits">{["🌸 A romantic soul","🏔️ A mountain lover","✈️ An enthusiastic traveller","🍕 A certified foodie","🎬 A movie lover","🎵 A soft-music enthusiast","❤️ Family-oriented","💪 Fitness enthusiast","🌿 Peace-loving soul","👻 Horror enthusiast"].map((t,i)=><div className="trait" key={t} style={{"--i":i}}>{t}</div>)}</div>
   </section>
   <section id="education" className="section education section-pad"><div className="section-kicker">02 / THE JOURNEY SO FAR</div><h2>Little steps,<br/><em>big dreams.</em></h2><div className="timeline">
    {[["Class 10","Good Shepherd School, Bagdogra","Her schooling journey up to Class 10."],["Class 11 & 12","Techno India Group Public School","Studied in the Arts stream."],["Undergraduate · Year 2","Siliguri College","Currently pursuing a Bachelor’s degree in Arts (BA)."]].map((a,i)=><div className="timeline-item" key={a[0]}><div className="timeline-dot"><GraduationCap/></div><div className="timeline-card"><span>0{i+1}</span><h3>{a[0]}</h3><h4>{a[1]}</h4><p>{a[2]}</p></div></div>)}
   </div></section>
   <section id="travel" className="section travel section-pad"><div className="section-kicker">03 / THE GREAT OUTDOORS</div><div className="section-heading"><h2>Somewhere between<br/>the mountains <em>& clouds.</em></h2><p>Some people collect things. She collects beautiful views, peaceful moments and memories from places that feel like home.</p></div>
    <div className="destination-grid">{destinations.map((d,i)=><article className="destination" key={d.name}><img src={d.img} alt={d.name}/><div className="destination-shade"/><div className="destination-info"><span>{d.place}</span><h3>{d.name}</h3><p>{d.note}</p><a href={`https://www.google.com/search?q=${encodeURIComponent(d.name+" travel")}`} target="_blank" rel="noreferrer">Explore destination <ArrowUpRight size={15}/></a></div><b className="destination-num">0{i+1}</b></article>)}</div>
    <div className="map-note"><MapPin/><div><b>Her travel wishlist</b><span>Karol Tibba · Spiti Valley · Sikkim</span></div><a href="https://www.google.com/maps/search/?api=1&query=Karol+Tibba+Himachal+Pradesh" target="_blank" rel="noreferrer">Open map <ArrowUpRight size={14}/></a></div>
   </section>
   <section id="food" className="section food section-pad"><div className="section-kicker">04 / THE WAY TO HER HEART</div><div className="food-inner"><div><h2>Good food<br/><em>= good mood.</em></h2><p>For the days when the only plan is finding something delicious.</p><div className="food-orbit"><span>🍕</span><span>🥟</span><span>🍰</span><span>☕</span><span>🍔</span></div></div><div className="food-picker"><span className="eyebrow">A VERY IMPORTANT QUESTION</span><h3>What should Spandita eat today?</h3><div className="food-result">{food}</div><button className="primary" onClick={()=>setFood(foodIdeas[Math.floor(Math.random()*foodIdeas.length)])}>Decide for me <Shuffle size={16}/></button></div></div></section>
   <section id="music" className="section music section-pad"><div className="music-art"><div className="vinyl"><div/></div><span className="music-note n1">♪</span><span className="music-note n2">♫</span></div><div className="music-copy"><div className="section-kicker">05 / A SONG FOR THE SOUL</div><h2>A heart that<br/><em>speaks through music.</em></h2><p>Some songs aren’t just heard; they are felt.</p><div className="song-card"><div className="song-icon"><Music2/></div><div><b>Jiya</b><span>From the movie Gunday</span></div><a href="https://www.youtube.com/results?search_query=Jiya+Gunday+song" target="_blank" rel="noreferrer" aria-label="Find Jiya song"><Play size={18}/></a></div><small>Her romantic playlist · More songs can be added here later.</small></div></section>
   <section id="family" className="section family section-pad"><div className="family-card"><span className="section-kicker">06 / THE PEOPLE WHO MAKE IT HOME</span><h2>Home is where<br/><em>her heart is.</em></h2><p>Behind every beautiful smile is a world of people who make life meaningful. For Spandita, family is not just important; it is one of her greatest sources of happiness.</p><div className="family-hearts">♡　♡　♡</div></div></section>
   <section id="entertainment" className="section entertainment section-pad"><div className="section-kicker">07 / LIGHTS, CAMERA, ENTERTAINMENT</div><h2>Drama, entertainment<br/>and a little <em>madness!</em></h2><div className="show-grid">{[["ROADIES","Adventure · Reality","🏍️"],["BIGG BOSS","Drama · Reality","🎤"],["SPLITSVILLA","Love · Competition","💘"],["HORROR MOVIES","Thrills · Mystery","👻"]].map(s=><div className="show-card" key={s[0]}><span>{s[2]}</span><h3>{s[0]}</h3><small>{s[1]}</small></div>)}</div></section>
   <section className="section fitness section-pad"><div className="fitness-half gym"><Dumbbell/><span className="section-kicker">08 / STRONG BODY</span><h2>Strong body,<br/><em>strong mind.</em></h2><p>Finding strength, one workout at a time.</p></div><div className="fitness-half calm"><Leaf/><span className="section-kicker">A PEACEFUL SOUL</span><h2>Peace is her<br/><em>favourite place.</em></h2><p>Fresh air, quiet trails and the mountains.</p></div><div className="fitness-foot">Finding strength in the gym and peace in the mountains. 🌿</div></section>
   <section id="gallery" className="section gallery section-pad"><div className="section-kicker">09 / LITTLE MOMENTS, BIG FEELINGS</div><div className="section-heading"><h2>Little moments,<br/><em>beautiful memories.</em></h2><p>A tiny scrapbook of moments worth keeping.</p></div><div className="gallery-tools"><button onClick={()=>setShuffled([...shuffled].sort(()=>Math.random()-.5))}><Shuffle size={15}/> Shuffle</button><button onClick={()=>setPlaying(!playing)}>{playing?<Pause size={15}/>:<Play size={15}/>} {playing?"Pause":"Autoplay"}</button><span>{gallery+1} / {shuffled.length}</span></div><div className="gallery-stage"><button className="gallery-arrow left" onClick={()=>setGallery((gallery-1+shuffled.length)%shuffled.length)} aria-label="Previous photo"><ChevronLeft/></button><div className="gallery-polaroid"><img src={shuffled[gallery]} alt={`Spandita memory ${gallery+1}`}/><div>{["A little moment, a beautiful memory.","Collecting sunshine.","A day to remember.","A frame full of joy.","Just being her."][gallery%5]}</div></div><button className="gallery-arrow right" onClick={()=>setGallery((gallery+1)%shuffled.length)} aria-label="Next photo"><ChevronRight/></button></div><div className="gallery-dots">{shuffled.map((_,i)=><button key={i} className={gallery===i?"active":""} onClick={()=>setGallery(i)} aria-label={`Show photo ${i+1}`}/>)}</div><div className="memory-reveal"><b>Which memory comes next?</b><p>Pick a mystery card to reveal a little moment.</p><div className="mystery-row">{memories.map((m,i)=><button key={m} onClick={()=>setRevealed(r=>r.includes(i)?r:[...r,i])}>{revealed.includes(i)?<img src={m} alt="Revealed memory"/>:<span>✿<small>tap to reveal</small></span>}</button>)}</div></div></section>
   <section id="quizzes" className="section quiz-section section-pad"><div className="section-kicker">10 / LET’S PLAY A LITTLE</div><h2>How well do you<br/><em>know Spandita?</em></h2><div className="quiz-tabs">{quizzes.map((q,i)=><button className={quiz===i?"selected":""} key={q.title} onClick={()=>resetQuiz(i)}>0{i+1} · {q.title}</button>)}</div><div className="quiz-box">{finished?<div className="quiz-result"><div className="big-score">{Math.round(score/questions.length*100)}%</div><h3>{score===questions.length?"You know her so well! 🌷":"Thanks for playing! 💗"}</h3><p>{score>=Math.ceil(questions.length*.6)?"Congratulations! You know Spandita better than most people!":"Looks like you need to explore Spandita’s world a little more!"}</p><button className="primary" onClick={()=>resetQuiz()}>Play again <RotateCcw size={15}/></button></div>:<><div className="quiz-progress"><span>QUESTION {qIndex+1} OF {questions.length}</span><span>{answers.length} correct so far? Let's see!</span></div><div className="progress"><i style={{width:`${(qIndex/questions.length)*100}%`}}/></div><h3>{questions[qIndex][0]}</h3><div className="answer-grid">{questions[qIndex][1].map((a,i)=><button key={a} onClick={()=>answer(i)}>{String.fromCharCode(65+i)} <span>{a}</span></button>)}</div></>}</div></section>
   <section id="horror-game" className="section horror section-pad"><div className="section-kicker">11 / A LITTLE NIGHT-TIME THRILL</div><div className="horror-shell"><div className="horror-copy"><span>AN INTERACTIVE MINI ADVENTURE</span><h2>Midnight in<br/><em>the mountains.</em></h2><p>Three choices stand between you and the way home. Will you find your way out?</p><div className="horror-status"><Moon/> <span>12:07 AM · The forest is quiet… too quiet.</span></div></div><div className="horror-game"><div className="fog">✦　　✧　　 ✦</div>{horror.ended?<><div className="horror-emoji">{horror.win?"🌄":"🌫️"}</div><h3>{horror.win?"You escaped!":"The forest keeps its secrets…"}</h3><p>{horror.win?"The first morning light finds you on the trail. You made it out!":"The path fades into the mist. Maybe the forest will let you try again."}</p><button className="horror-button" onClick={()=>setHorror({level:0,step:0,ended:false,win:false})}>Try again ↻</button></>:<><span className="level">CHAPTER {horror.level+1} / 3</span><h3>{horror.level===0?"The mysterious forest":horror.level===1?"The abandoned cabin":"The final escape"}</h3><p>{horror.level===0?"A strange sound echoes between the trees. A small cabin glows in the distance.":horror.level===1?"Inside the cabin: an old diary, a rusty key and a window rattling in the wind.":"The cabin door opens to a stone path. One last choice could lead you home."}</p><div className="horror-choices">{(horror.level===0?["Follow the strange sound","Walk towards the cabin","Return to the starting point"]:horror.level===1?["Read the old diary","Pick up the mysterious key","Look through the window"]:["Follow the trail of lanterns","Run into the dark trees","Wait inside the cabin"]).map((c,i)=><button key={c} onClick={()=>nextHorror(i)}>{c} <ArrowUpRight size={14}/></button>)}</div></>}</div></div></section>
   <section id="note" className="section note-section section-pad"><div className="section-kicker">12 / SOMETHING FROM THE HEART</div><h2>A little note<br/><em>for you…</em></h2><button className={`envelope ${noteOpen?"opened":""}`} onClick={()=>setNoteOpen(!noteOpen)} aria-label="Open the letter"><div className="envelope-flap"/><div className="envelope-letter"><span>Dear Spandita,</span><p>Keep travelling, keep smiling, keep chasing mountains, keep enjoying your favourite songs and never stop finding happiness in the little things.</p><p>May your life always be filled with beautiful memories, amazing adventures, good food, peaceful moments and people who make your heart happy.</p><b>Keep shining! 🌷❤️</b></div><div className="envelope-front">✉<small>{noteOpen?"A note for you":"Tap to open"}</small></div></button></section>
   <section id="contact" className="section contact section-pad"><div className="section-kicker">13 / THE END? NEVER.</div><h2>Want to say<br/><em>hello?</em> 🌷</h2><p>Good conversations, new friendships and beautiful connections always begin with a simple hello.</p><div className="contact-grid"><div className="contact-card"><Phone/><span>GIVE HER A CALL</span><b>9832077792</b><div><a href="tel:+919832077792">Call me <ArrowUpRight size={14}/></a><button onClick={()=>copyText("9832077792","phone")}><Copy size={14}/>{copied==="phone"?"Copied!":"Copy"}</button></div></div><div className="contact-card"><Mail/><span>SEND A LITTLE NOTE</span><b>shaspandita@gmail.com</b><div><a href="mailto:shaspandita@gmail.com">Email me <ArrowUpRight size={14}/></a><button onClick={()=>copyText("shaspandita@gmail.com","email")}><Copy size={14}/>{copied==="email"?"Copied!":"Copy"}</button></div></div></div><div className="contact-signoff">Until we meet, keep spreading smiles and collecting beautiful memories! ❤️<br/><b>With love, Spandita Sha 🌸</b></div></section>
  </main>
  <footer><div>spandita’s little world <span>🌷</span></div><p>Made with mountains, music, memories and a little bit of magic.</p><small>© {new Date().getFullYear()} · A little universe of her own</small></footer>
  <button className="back-top" onClick={()=>window.scrollTo({top:0,behavior:"smooth"})}>↑</button>
 </div>
}
createRoot(document.getElementById("root")).render(<App/>);
