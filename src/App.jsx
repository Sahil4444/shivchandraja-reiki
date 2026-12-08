import {useState,useEffect,useLayoutEffect,useRef,createContext,useContext} from 'react';
import logo from './logo.jpg';
import icon from './icon.jpg';
import port from './vandana.jpg';
import './index.css';
const IMG={logo,icon,port};
const L=createContext();
const PH="9850791995",PHD="+91 98507 91995";
const NAV=[["home","Home","मुख्यपृष्ठ"],["about","About","माहिती"],["services","Services","सेवा"],["crystals","Crystals","क्रिस्टल्स"],["online","Online Sessions","ऑनलाइन सेशन्स"],["clients","Clients","अनुभव"],["contact","Contact","संपर्क"]];
const SERVICES=[
{ic:"🙌",n:["Usui Reiki","ऊसुई रेकी"],d:["A gentle, traditional Japanese hands-on energy practice for deep relaxation, stress relief and balance of body, mind and spirit.","शरीर, मन आणि आत्म्याचा समतोल, तणावमुक्ती आणि गाढ विश्रांतीसाठी जपानी पारंपरिक ऊर्जा-उपचार पद्धती."]},
{ic:"💗",n:["Karuna Reiki","करूणा रेकी"],d:["An advanced, compassion-centred Reiki that supports emotional release, forgiveness and deeper inner healing.","भावनिक मुक्तता, क्षमाशीलता आणि अंतर्गत उपचारासाठी करुणेवर आधारित प्रगत रेकी."]},
{ic:"👼",n:["Angel Therapy","एंजल थेरपी"],d:["Guided sessions to connect with angelic energies for comfort, clarity and gentle guidance in life.","जीवनात आधार, स्पष्टता आणि मार्गदर्शन मिळवण्यासाठी एंजल ऊर्जेशी जोडणारी मार्गदर्शित सत्रे."]},
{ic:"🧠",n:["Mid Brain Activation","मिड ब्रेन ॲक्टिव्हेशन"],d:["A focused programme designed to support concentration, memory, intuition and confidence.","एकाग्रता, स्मरणशक्ती, अंतर्ज्ञान आणि आत्मविश्वास वाढवण्यासाठी तयार केलेला विशेष कार्यक्रम."]},
{ic:"✋",n:["Sujok Therapy","सुजोक थेरपी"],d:["Hand and foot correspondence therapy using seeds, rings and gentle pressure for everyday wellbeing.","हात-पायांवरील बिंदूंवर बिया, रिंग्ज आणि सौम्य दाबाने रोजच्या आरोग्यासाठी उपयुक्त थेरपी."]},
{ic:"💎",n:["Crystal Healing","क्रिस्टल हीलिंग"],d:["Personal guidance to choose the right crystals for positivity, peace of mind and energy balance.","सकारात्मकता, मनःशांती आणि ऊर्जा संतुलनासाठी योग्य क्रिस्टल निवडण्याचे वैयक्तिक मार्गदर्शन."]},
{ic:"🧘",n:["Guided Meditation","मार्गदर्शित मेडिटेशन"],d:["Calming group and personal meditation, in person and online, for stress relief and inner stillness.","तणावमुक्ती आणि मनःशांतीसाठी प्रत्यक्ष तसेच ऑनलाइन वैयक्तिक व सामूहिक मेडिटेशन."]}];
const CRYSTALS=[
{k:"amethyst",bg:"linear-gradient(160deg,#efe3f8,#fff)",n:["Amethyst","अमेथिस्ट"],b:["Calm & intuition","शांतता व अंतर्ज्ञान"]},
{k:"rose",bg:"linear-gradient(160deg,#ffe6ee,#fff)",n:["Rose Quartz","रोज क्वार्ट्झ"],b:["Love & compassion","प्रेम व करुणा"]},
{k:"clear",bg:"linear-gradient(160deg,#e3f2fb,#fff)",n:["Clear Quartz","क्लिअर क्वार्ट्झ"],b:["Clarity & amplified energy","स्पष्टता व ऊर्जा वाढ"]},
{k:"tourmaline",bg:"linear-gradient(160deg,#e6e6ec,#fff)",n:["Black Tourmaline","ब्लॅक टूरमलीन"],b:["Grounding & protection","स्थिरता व संरक्षण"]},
{k:"citrine",bg:"linear-gradient(160deg,#fff1cc,#fff)",n:["Citrine","सिट्रीन"],b:["Positivity & abundance","सकारात्मकता व समृद्धी"]},
{k:"aventurine",bg:"linear-gradient(160deg,#dff3e6,#fff)",n:["Green Aventurine","ग्रीन अवेंच्युरीन"],b:["Growth & new beginnings","प्रगती व नवी सुरुवात"]},
{k:"tigers",bg:"linear-gradient(160deg,#f6e6c8,#fff)",n:["Tiger’s Eye","टायगर्स आय"],b:["Courage & confidence","धैर्य व आत्मविश्वास"]},
{k:"selenite",bg:"linear-gradient(160deg,#f3efe7,#fff)",n:["Selenite","सेलेनाइट"],b:["Cleansing & peace","शुद्धीकरण व शांतता"]}];
const LIVE=[["Sunday","रविवार","7:00 AM","Group Meditation","सामूहिक मेडिटेशन"],["Wednesday","बुधवार","8:00 PM","Distance Reiki Healing","दूरस्थ रेकी हीलिंग"],["Saturday","शनिवार","6:00 PM","Crystal Guidance Workshop","क्रिस्टल मार्गदर्शन कार्यशाळा"]];
const RECS=[["Morning Chakra Meditation","सकाळचे चक्र मेडिटेशन","25 min"],["Reiki Self-Healing Practice","रेकी स्व-उपचार सराव","40 min"],["Angel Connection Meditation","एंजल कनेक्शन मेडिटेशन","30 min"],["Stress Release Journey","तणावमुक्ती प्रवास","20 min"]];
const REVIEWS=[["Sneha K.","Pune","After a few sessions I feel calmer and sleep better. Vandana ma’am is very caring.","काही सत्रांनंतर मला शांत वाटते आणि झोप चांगली लागते. वंदना मॅडम खूप प्रेमळ आहेत."],["Rahul P.","Online client","Live online sessions are so convenient, and the recordings help me practise daily.","लाईव्ह ऑनलाइन सेशन्स खूप सोयीची आहेत आणि रेकॉर्डिंगमुळे रोज सराव करता येतो."],["Meera D.","Mumbai","She guided me to choose the right crystals for my needs. Wonderful experience!","माझ्या गरजेनुसार योग्य क्रिस्टल निवडण्यास तिने मार्गदर्शन केले. सुंदर अनुभव!"]];


const Pt=({x,y,w,h,a,b,r=0})=>{const l=x-w/2,rr=x+w/2,sh=y+h*.28;return <g transform={`rotate(${r} ${x} ${y+h})`}><polygon points={`${x},${y} ${rr},${sh} ${rr},${y+h} ${l},${y+h} ${l},${sh}`} fill={a} stroke={b} strokeWidth="1.5" strokeLinejoin="round"/><polygon points={`${x},${y} ${rr},${sh} ${rr},${y+h} ${x},${y+h}`} fill="#000" opacity=".16"/><polygon points={`${x},${y} ${l},${sh} ${l},${y+h} ${l+w*.22},${y+h} ${l+w*.22},${sh+3}`} fill="#fff" opacity=".38"/><line x1={l} y1={sh} x2={rr} y2={sh} stroke={b} strokeWidth="1" opacity=".55"/></g>};
const GemDefs=()=><defs>
<radialGradient id="rg" cx="35%" cy="30%" r="75%"><stop offset="0" stopColor="#ffe3ec"/><stop offset=".55" stopColor="#f4a6c0"/><stop offset="1" stopColor="#d9708f"/></radialGradient>
<radialGradient id="ag" cx="35%" cy="30%" r="80%"><stop offset="0" stopColor="#a8e6bd"/><stop offset=".6" stopColor="#3f9d68"/><stop offset="1" stopColor="#25704a"/></radialGradient>
<linearGradient id="tg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6b3d0b"/><stop offset=".2" stopColor="#d9a23a"/><stop offset=".4" stopColor="#7a4a10"/><stop offset=".6" stopColor="#e8b84a"/><stop offset=".8" stopColor="#6b3d0b"/><stop offset="1" stopColor="#c28a2a"/></linearGradient>
<linearGradient id="sg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#e9e4da"/><stop offset=".5" stopColor="#fff"/><stop offset="1" stopColor="#dcd6ca"/></linearGradient></defs>;
const GEMS={
amethyst:<g><Pt x={36} y={40} w={24} h={68} a="#a569d1" b="#5a2a86" r={-16}/><Pt x={84} y={36} w={26} h={72} a="#b98be3" b="#5a2a86" r={14}/><Pt x={60} y={14} w={32} h={94} a="#8e44ad" b="#4b1766"/></g>,
rose:<g><circle cx="60" cy="64" r="42" fill="url(#rg)"/><ellipse cx="45" cy="46" rx="13" ry="8" fill="#fff" opacity=".6" transform="rotate(-30 45 46)"/></g>,
clear:<g><Pt x={34} y={50} w={20} h={58} a="#eaf5fc" b="#7fb2d0" r={-18}/><Pt x={88} y={46} w={20} h={62} a="#f4fbff" b="#7fb2d0" r={16}/><Pt x={60} y={8} w={34} h={100} a="#dff0fa" b="#6fa6c6"/></g>,
tourmaline:<g><Pt x={86} y={50} w={16} h={58} a="#3a3a45" b="#0e0e12" r={12}/><Pt x={60} y={8} w={26} h={100} a="#2b2b34" b="#0e0e12"/></g>,
citrine:<g><Pt x={36} y={42} w={24} h={66} a="#f7c948" b="#b9781a" r={-15}/><Pt x={84} y={38} w={26} h={70} a="#fbd869" b="#b9781a" r={13}/><Pt x={60} y={16} w={32} h={92} a="#f2b01e" b="#a8680f"/></g>,
aventurine:<g><path d="M18 70C14 40 40 22 66 24C94 26 108 46 102 72C97 96 70 106 46 102C28 99 20 88 18 70Z" fill="url(#ag)"/>{[[44,50],[70,44],[84,66],[58,78],[36,72],[74,88]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="1.8" fill="#d6ffe3" opacity=".8"/>)}<ellipse cx="44" cy="44" rx="14" ry="7" fill="#fff" opacity=".35" transform="rotate(-25 44 44)"/></g>,
tigers:<g><ellipse cx="60" cy="64" rx="44" ry="36" fill="url(#tg)"/><ellipse cx="44" cy="48" rx="14" ry="6" fill="#fff" opacity=".35" transform="rotate(-25 44 48)"/></g>,
selenite:<g><polygon points="44,108 40,20 60,8 80,20 76,108" fill="url(#sg)" stroke="#bdb6a8" strokeWidth="1.5" strokeLinejoin="round"/>{[50,60,70].map(x=><line key={x} x1={x} y1="14" x2={x} y2="106" stroke="#cfc8ba" strokeWidth="1"/>)}</g>};
const Gem=({k,className=""})=><svg viewBox="0 0 120 116" className={className} aria-hidden="true"><GemDefs/><ellipse cx="60" cy="110" rx="40" ry="5" fill="#000" opacity=".12"/>{GEMS[k]}</svg>;
const CrystalArt=({className=""})=><svg viewBox="0 0 400 400" className={className} role="img" aria-label="Crystals and lotus illustration"><GemDefs/><defs><radialGradient id="bgl" cx="50%" cy="45%" r="55%"><stop offset="0" stopColor="#fff6d6"/><stop offset=".6" stopColor="#e3f4ee"/><stop offset="1" stopColor="#e3f4ee" stopOpacity="0"/></radialGradient></defs>
<rect width="400" height="400" rx="40" fill="var(--card)" stroke="var(--line)"/><circle cx="200" cy="190" r="175" fill="url(#bgl)"/>
{[0,1,2,3,4].map(i=><ellipse key={i} cx="200" cy="300" rx="26" ry="80" fill="#f8bbd0" opacity=".8" stroke="#e57aa0" transform={`rotate(${(i-2)*28} 200 330)`}/>)}
<g transform="translate(110 70) scale(1.8)">{GEMS.clear}</g><g transform="translate(18 150) scale(1.35)">{GEMS.amethyst}</g><g transform="translate(236 150) scale(1.35)">{GEMS.citrine}</g>
<g transform="translate(140 236) scale(.9)">{GEMS.rose}</g><g transform="translate(40 250) scale(.8)">{GEMS.aventurine}</g><g transform="translate(262 252) scale(.8)">{GEMS.tigers}</g>
{[[70,70],[330,90],[300,40],[100,30],[350,200],[48,200]].map(([x,y],i)=><path key={i} className="tw" style={{animationDelay:(i*.6)+"s",transformOrigin:x+"px "+y+"px"}} d={`M${x} ${y-9}L${x+2.5} ${y-2.5}L${x+9} ${y}L${x+2.5} ${y+2.5}L${x} ${y+9}L${x-2.5} ${y+2.5}L${x-9} ${y}L${x-2.5} ${y-2.5}Z`} fill="#c9a227"/>)}</svg>;
const CH=["#e53935","#fb8c00","#fdd835","#43a047","#29b6f6","#3949ab","#8e24aa"];
const Mandala=({className=""})=><svg viewBox="0 0 400 400" className={className} aria-hidden="true"><defs><radialGradient id="mg" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#fff" stopOpacity=".95"/><stop offset="1" stopColor="#ffd9e6" stopOpacity="0"/></radialGradient><linearGradient id="mp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f48fb1"/><stop offset="1" stopColor="#fce4ec"/></linearGradient><linearGradient id="mt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6fcab9"/><stop offset="1" stopColor="#e0f5f0"/></linearGradient><radialGradient id="ms" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#fff3b0"/><stop offset="1" stopColor="#f2b01e"/></radialGradient></defs>
<circle cx="200" cy="200" r="195" fill="url(#mg)"/>
<g className="spin" style={{transformOrigin:"200px 200px"}}><circle cx="200" cy="200" r="180" fill="none" stroke="#c9a227" strokeWidth="1.5" strokeDasharray="3 9"/>{CH.map((c,i)=>{const a=i*2*Math.PI/7;return <circle key={i} cx={200+180*Math.cos(a)} cy={200+180*Math.sin(a)} r="9" fill={c}/>})}</g>
<g className="spin2" style={{transformOrigin:"200px 200px"}}>{[...Array(12)].map((_,i)=><ellipse key={i} cx="200" cy="106" rx="16" ry="52" fill="url(#mt)" opacity=".8" transform={`rotate(${i*30} 200 200)`}/>)}</g>
{[...Array(8)].map((_,i)=><ellipse key={i} cx="200" cy="128" rx="24" ry="62" fill="url(#mp)" stroke="#e57aa0" strokeWidth="1" opacity=".92" transform={`rotate(${i*45} 200 200)`}/>)}
<circle cx="200" cy="200" r="48" fill="#fff"/><circle cx="200" cy="200" r="36" fill="url(#ms)"/><circle cx="200" cy="200" r="36" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="3"/></svg>;
const useRoute=()=>{const g=()=>(location.hash.slice(1)||"home");const [r,s]=useState(g());useEffect(()=>{if('scrollRestoration' in history)history.scrollRestoration='manual';const f=()=>s(g());window.addEventListener("hashchange",f);return()=>window.removeEventListener("hashchange",f)},[]);useLayoutEffect(()=>{const el=document.documentElement;el.style.scrollBehavior='auto';window.scrollTo(0,0);el.style.scrollBehavior='';},[r]);return r};
const Reveal=({children,className=""})=>{const r=useRef();useEffect(()=>{const o=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&x.target.classList.add("in")),{threshold:.12});o.observe(r.current);return()=>o.disconnect()},[]);return <div ref={r} className={"rv "+className}>{children}</div>};
const Count=({to,suffix=""})=>{const [n,s]=useState(0);const r=useRef();useEffect(()=>{const o=new IntersectionObserver(([e])=>{if(!e.isIntersecting)return;o.disconnect();let t0=null;const st=t=>{t0=t0||t;const p=Math.min((t-t0)/1500,1);s(Math.round(to*p));p<1&&requestAnimationFrame(st)};requestAnimationFrame(st)});o.observe(r.current);return()=>o.disconnect()},[]);return <span ref={r}>{n}{suffix}</span>};
const Head=({k,t,s})=><Reveal className="text-center max-w-2xl mx-auto mb-10"><p className="text-sm font-semibold tracking-widest uppercase" style={{color:"var(--mag)"}}>{k}</p><h2 className="serif text-3xl md:text-4xl mt-2">{t}</h2><div className="chakra w-24 mx-auto rounded-full mt-4"/>{s&&<p className="mut mt-4">{s}</p>}</Reveal>;
const PageTitle=({t,s})=><section className="hero text-center py-14 px-4 relative overflow-hidden"><Petals/><h1 className="serif text-4xl md:text-5xl relative">{t}</h1><p className="mut mt-3 relative">{s}</p><div className="chakra absolute bottom-0 inset-x-0"/></section>;
const Petals=()=><div className="absolute inset-0 overflow-hidden pointer-events-none">{[8,22,38,55,70,86].map((l,i)=><span key={l} className="petal text-2xl" style={{left:l+"%",animationDuration:(9+i*2)+"s",animationDelay:(i*1.7)+"s"}}>🪷</span>)}</div>;

function Nav({route}){
  const {lang,setLang,t}=useContext(L);const [open,setOpen]=useState(false);
  useEffect(()=>setOpen(false),[route]);
  const links=c=>NAV.map(([k,e,m])=><a key={k} href={"#"+k} onClick={()=>window.scrollTo({top:0,behavior:"smooth"})} className={c+(route===k?" on":"")}>{t(e,m)}</a>);
  const tog=<button onClick={()=>setLang(lang==="en"?"mr":"en")} className="px-3 py-1.5 rounded-full text-sm font-semibold border" style={{borderColor:"var(--gold)",color:"var(--pur)",background:"#c9a22722"}} aria-label="Language">{lang==="en"?"मराठी":"English"}</button>;
  return <>
  <header className="sticky z-50 card border-x-0 border-t-0 backdrop-blur" style={{top:"env(safe-area-inset-top,0px)"}}>
    <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
      <a href="#home" className="flex items-center gap-2 min-w-0"><img src={IMG.icon} alt="" className="h-10 w-14 object-cover rounded-lg bg-white"/><span className="leading-tight min-w-0"><b className="serif block text-base md:text-lg truncate" style={{color:"var(--pur)"}}>{t("Shivchandraja Reiki","शिवचंद्रजा रेकी")}</b><small className="mut text-[11px] block truncate">{t("Healing Center · Vandana Sangolkar","हीलिंग सेंटर · वंदना सांगोलकर")}</small></span></a>
      <nav className="nav hidden lg:flex items-center gap-5 text-sm">{links("py-1 border-b-2 border-transparent font-medium hover:text-teal-700 transition")}{tog}<a href="#contact" className="btn btn-pri !py-2">{t("Book Session","सेशन बुक करा")}</a></nav>
      <div className="lg:hidden flex items-center gap-2">{tog}<button aria-label="Menu" onClick={()=>setOpen(true)} className="p-2 text-2xl">☰</button></div>
    </div></header>
  <div className={"fixed inset-0 z-[70] lg:hidden "+(open?"":"pointer-events-none")}>
    <div onClick={()=>setOpen(false)} className={"absolute inset-0 bg-black/50 transition-opacity "+(open?"opacity-100":"opacity-0")}/>
    <aside className={"nav absolute right-0 top-0 h-full w-72 card p-6 flex flex-col gap-1 overflow-auto transition-transform duration-300 "+(open?"translate-x-0":"translate-x-full")} style={{paddingTop:"calc(env(safe-area-inset-top,0px) + 1.5rem)"}}>
      <button onClick={()=>setOpen(false)} className="self-end text-2xl mb-2" aria-label="Close">✕</button>
      <img src={IMG.logo} alt="Shivchandraja Reiki Healing Center" className="rounded-xl bg-white mb-3"/>
      {links("py-3 px-3 rounded-xl font-medium border-l-4 border-transparent")}
      <a href="#contact" className="btn btn-pri mt-4">{t("Book Session","सेशन बुक करा")}</a>
    </aside></div></>;
}

const SCard=({s})=>{const {t}=useContext(L);return <Reveal><div className="card rounded-2xl p-6 hz h-full"><div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl" style={{background:"linear-gradient(135deg,#1f6f6222,#c23e6922)"}}>{s.ic}</div><h3 className="serif text-xl mt-4">{t(...s.n)}</h3><p className="mut text-sm mt-2">{t(...s.d)}</p><a href="#contact" className="inline-block mt-4 text-sm font-semibold" style={{color:"var(--mag)"}}>{t("Enquire →","चौकशी करा →")}</a></div></Reveal>};

function Home(){
  const {t}=useContext(L);
  return <div className="pg">
  <section className="hero relative overflow-hidden"><Petals/>
    <div className="max-w-6xl mx-auto px-4 py-14 md:py-20 grid md:grid-cols-2 gap-10 items-center relative">
      <div><span className="inline-block text-xs tracking-widest uppercase px-3 py-1 rounded-full" style={{background:"#1f6f6218",color:"var(--pur)"}}>{t("Holistic Reiki Healing & Meditation Center","होलिस्टिक रेकी हीलिंग & मेडिटेशन सेंटर")}</span>
      <h1 className="serif text-4xl md:text-6xl mt-5 leading-tight">{t("Heal. Balance.","उपचार. संतुलन.")}<br/><span className="gtext">{t("Awaken Within.","आतून जागृती.")}</span></h1>
      <p className="mt-5 mut max-w-lg">{t("Experience positivity, inner peace and energy balance through Reiki, crystals and meditation—guided by Vandana Sangolkar, Reiki Healer & Sujok Therapist.","रेकी, क्रिस्टल्स आणि मेडिटेशनद्वारे सकारात्मकता, मनःशांती आणि ऊर्जा संतुलन अनुभवा—रेकी हिलर व सुजोक थेरपिस्ट वंदना सांगोलकर यांच्या मार्गदर्शनाखाली.")}</p>
      <div className="flex flex-wrap gap-3 mt-8"><a href="#contact" className="btn btn-pri">{t("Book a Session","सेशन बुक करा")}</a><a href="#online" className="btn btn-line">{t("Join Online","ऑनलाइन सहभागी व्हा")}</a></div>
      <div className="flex flex-wrap gap-2 mt-6 text-sm">{[["🙌",["Usui & Karuna Reiki","ऊसुई व करूणा रेकी"]],["💎",["Crystal Guidance","क्रिस्टल मार्गदर्शन"]],["🎥",["Live Online","लाईव्ह ऑनलाइन"]]].map(([i,l])=><span key={l[0]} className="card rounded-full px-3 py-1.5">{i} {t(...l)}</span>)}</div></div>
      <div className="relative flex justify-center"><Mandala className="w-72 md:w-[26rem] max-w-full"/></div>
    </div><div className="chakra"/></section>
  <section className="max-w-6xl mx-auto px-4 -mt-0 py-10"><div className="card rounded-2xl shadow-xl grid grid-cols-2 md:grid-cols-4 text-center py-6">
    {[[1000,"+",["Healing Sessions","उपचार सत्रे"]],[500,"+",["Happy Clients","समाधानी क्लायंट्स"]],[50,"+",["Online Workshops","ऑनलाइन कार्यशाळा"]],[7,"",["Healing Modalities","उपचार पद्धती"]]].map(([n,s,l])=><div key={l[0]} className="p-2"><b className="serif text-3xl" style={{color:"var(--mag)"}}><Count to={n} suffix={s}/></b><p className="mut text-sm">{t(...l)}</p></div>)}</div>
    <p className="mut text-xs text-center mt-2">{t("Sample figures for demo purposes.","आकडे केवळ डेमोसाठी नमुना आहेत.")}</p></section>
  <section className="max-w-6xl mx-auto px-4 py-12"><Head k={t("What we offer","आमच्या सेवा")} t={t("Healing for Mind, Body & Spirit","मन, शरीर आणि आत्म्यासाठी उपचार")}/>
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">{SERVICES.slice(0,4).map(s=><SCard key={s.n[0]} s={s}/>)}</div>
    <div className="text-center mt-8"><a href="#services" className="btn text-white" style={{background:"#1f6f62"}}>{t("All Services →","सर्व सेवा →")}</a></div></section>
  <section style={{background:"var(--card)"}} className="py-16"><div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
    <Reveal><CrystalArt className="w-full max-w-md mx-auto drop-shadow-xl"/></Reveal>
    <Reveal><p className="text-sm font-semibold tracking-widest uppercase" style={{color:"var(--mag)"}}>{t("Crystal Energy","क्रिस्टल एनर्जी")}</p><h2 className="serif text-3xl md:text-4xl mt-2">{t("Every crystal holds a different energy","प्रत्येक क्रिस्टलमध्ये दडलेली आहे एक वेगळी ऊर्जा")}</h2>
    <p className="mut mt-4">{t("Want to experience positivity, peace of mind and energy balance in your life? Get guidance to choose the right crystal for your needs and begin a beautiful journey of crystal energy.","तुमच्या आयुष्यात सकारात्मकता, मनःशांती आणि ऊर्जा संतुलन अनुभवायचे आहे का? तुमच्या गरजेनुसार योग्य क्रिस्टल निवडण्यासाठी मार्गदर्शन मिळवा आणि क्रिस्टल एनर्जीचा सुंदर प्रवास सुरू करा.")}</p>
    <a href="#crystals" className="btn btn-pri mt-6">{t("Explore Crystals","क्रिस्टल्स पहा")}</a></Reveal></div></section>
  <section className="max-w-6xl mx-auto px-4 py-16"><Reveal><div className="band relative overflow-hidden rounded-3xl p-8 md:p-12 grid md:grid-cols-2 gap-6 items-center"><Petals/>
    <div className="relative"><span className="live inline-flex items-center gap-2 text-xs font-semibold px-3 py-1 rounded-full bg-red-500">● {t("LIVE ONLINE","लाईव्ह ऑनलाइन")}</span><h2 className="serif text-3xl mt-4">{t("Heal from anywhere","कुठूनही उपचार घ्या")}</h2><p className="text-white/85 mt-3">{t("Join live online sessions and revisit guided recordings anytime, at your own pace.","लाईव्ह ऑनलाइन सत्रात सहभागी व्हा आणि मार्गदर्शित रेकॉर्डिंग्ज कधीही आपल्या वेळेनुसार पाहा.")}</p><a href="#online" className="btn mt-5" style={{background:"#fff",color:"#145a4f"}}>{t("View Schedule","वेळापत्रक पहा")}</a></div>
    <div className="relative grid grid-cols-2 gap-3 text-center">{[["🎥",["Live Sessions","लाईव्ह सेशन्स"]],["▶️",["Recordings","रेकॉर्डिंग्ज"]],["🧘",["Meditation","मेडिटेशन"]],["🪷",["Reiki Healing","रेकी हीलिंग"]]].map(([i,l])=><div key={l[0]} className="rounded-2xl bg-white/15 p-4"><div className="text-3xl">{i}</div><p className="text-sm mt-1">{t(...l)}</p></div>)}</div></div></Reveal></section>
  <section style={{background:"var(--card)"}} className="py-16"><div className="max-w-6xl mx-auto px-4"><Head k={t("Kind words","अनुभव")} t={t("What clients say","क्लायंट्स काय म्हणतात")}/>
    <div className="grid md:grid-cols-3 gap-6">{REVIEWS.map(r=><Reveal key={r[0]}><div className="rounded-2xl p-6 h-full hz" style={{background:"var(--bg)",border:"1px solid var(--line)"}}><div style={{color:"var(--gold)"}}>★★★★★</div><p className="mt-3 italic">“{t(r[2],r[3])}”</p><p className="mt-4 font-semibold">{r[0]}</p><small className="mut">{r[1]}</small></div></Reveal>)}</div>
    <p className="mut text-xs text-center mt-6">{t("Sample testimonials for demo purposes.","नमुना प्रतिक्रिया केवळ डेमोसाठी.")}</p></div></section></div>;
}

function About(){const {t}=useContext(L);return <div className="pg">
  <PageTitle t={t("About Us","आमच्याबद्दल")} s={t("Shivchandraja Holistic Reiki Healing & Meditation Center","शिवचंद्रजा होलिस्टिक रेकी हीलिंग & मेडिटेशन सेंटर")}/>
  <section className="max-w-6xl mx-auto px-4 py-16 grid md:grid-cols-5 gap-10 items-center">
    <Reveal className="md:col-span-2"><img src={IMG.port} alt="Vandana Sangolkar" className="rounded-3xl shadow-xl w-full max-w-sm mx-auto"/></Reveal>
    <Reveal className="md:col-span-3"><p className="text-sm font-semibold tracking-widest uppercase" style={{color:"var(--mag)"}}>{t("Meet your healer","तुमच्या हिलरला भेटा")}</p><h2 className="serif text-3xl mt-1">{t("Mrs. Vandana Sangolkar","सौ. वंदना सांगोलकर")}</h2><p className="font-medium mt-1" style={{color:"var(--pur)"}}>{t("Reiki Healer & Sujok Therapist","रेकी हिलर आणि सुजोक थेरपिस्ट")}</p>
    <p className="mut mt-4">{t("Vandana guides people towards positivity, peace of mind and energy balance through Usui Reiki, Karuna Reiki, Angel Therapy, Mid Brain Activation, Sujok therapy and crystal guidance.","वंदना ऊसुई रेकी, करूणा रेकी, एंजल थेरपी, मिड ब्रेन ॲक्टिव्हेशन, सुजोक थेरपी आणि क्रिस्टल मार्गदर्शनाद्वारे लोकांना सकारात्मकता, मनःशांती आणि ऊर्जा संतुलनाकडे घेऊन जातात.")}</p>
    <p className="mut mt-3">{t("Sessions are offered in person and online, with live classes and recorded sessions so you can continue your practice wherever you are.","सत्रे प्रत्यक्ष आणि ऑनलाइन उपलब्ध आहेत; लाईव्ह क्लासेस आणि रेकॉर्डेड सेशन्समुळे तुम्ही कुठूनही सराव सुरू ठेवू शकता.")}</p>
    <div className="grid sm:grid-cols-3 gap-4 mt-6">{[["🌸",["Compassion","करुणा"]],["🌿",["Balance","संतुलन"]],["✨",["Positivity","सकारात्मकता"]]].map(([i,l])=><div key={l[0]} className="card rounded-2xl p-4 text-center hz"><div className="text-3xl">{i}</div><b>{t(...l)}</b></div>)}</div></Reveal></section>
  <section style={{background:"var(--card)"}} className="py-16"><div className="max-w-6xl mx-auto px-4"><Head k={t("Your journey","तुमचा प्रवास")} t={t("How a session works","सेशन कसे चालते")}/>
    <div className="grid sm:grid-cols-4 gap-5 text-center">{[["Connect","संपर्क"],["Understand your need","गरज समजून घेणे"],["Heal & guide","उपचार व मार्गदर्शन"],["Practise & grow","सराव व प्रगती"]].map((s,i)=><Reveal key={i}><div className="rounded-2xl p-6 hz" style={{background:"var(--bg)",border:"1px solid var(--line)"}}><b className="serif text-3xl" style={{color:"var(--gold)"}}>0{i+1}</b><p className="font-semibold mt-1">{t(...s)}</p></div></Reveal>)}</div></div></section></div>}

function Services(){const {t}=useContext(L);return <div className="pg"><PageTitle t={t("Our Services","आमच्या सेवा")} s={t("Reiki, angel therapy, Sujok, crystals & meditation","रेकी, एंजल थेरपी, सुजोक, क्रिस्टल्स आणि मेडिटेशन")}/>
  <section className="max-w-6xl mx-auto px-4 py-14"><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">{SERVICES.map(s=><SCard key={s.n[0]} s={s}/>)}</div>
  <p className="mut text-xs text-center mt-10">{t("Reiki and crystal healing are complementary practices and not a substitute for medical treatment.","रेकी आणि क्रिस्टल हीलिंग या पूरक पद्धती आहेत; वैद्यकीय उपचारांना पर्याय नाहीत.")}</p></section></div>}

function Crystals(){const {t}=useContext(L);return <div className="pg"><PageTitle t={t("Crystal Collection","क्रिस्टल संग्रह")} s={t("Choose the right crystal with personal guidance","वैयक्तिक मार्गदर्शनासह योग्य क्रिस्टल निवडा")}/>
  <section className="max-w-6xl mx-auto px-4 py-14"><div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">{CRYSTALS.map(c=><Reveal key={c.n[0]}><div className="card rounded-2xl overflow-hidden hz h-full"><div className="h-44 flex items-center justify-center" style={{background:c.bg}}><Gem k={c.k} className="h-32 fl"/></div><div className="p-5"><h3 className="serif text-lg">{t(...c.n)}</h3><p className="mut text-sm mt-1">{t(...c.b)}</p><a href="#contact" className="btn mt-4 text-white !py-2 !px-5 text-sm" style={{background:"#1f6f62"}}>{t("Enquire","चौकशी")}</a></div></div></Reveal>)}</div>
  <Reveal><div className="card rounded-3xl mt-12 p-6 md:p-8 grid md:grid-cols-2 gap-6 items-center"><CrystalArt className="w-full max-w-sm mx-auto"/><div><h3 className="serif text-2xl">{t("Not sure which crystal is right?","कोणता क्रिस्टल योग्य ते माहित नाही?")}</h3><p className="mut mt-3">{t("Get personal guidance to select crystals based on your needs and begin your journey of crystal energy.","तुमच्या गरजेनुसार क्रिस्टल निवडण्यासाठी वैयक्तिक मार्गदर्शन मिळवा आणि क्रिस्टल एनर्जीचा प्रवास सुरू करा.")}</p><a href={"tel:"+PH} className="btn btn-pri mt-5">📞 {PHD}</a></div></div></Reveal>
  <p className="mut text-xs text-center mt-8">{t("Crystal properties are traditional beliefs, shown for demo purposes.","क्रिस्टलचे गुणधर्म पारंपरिक श्रद्धेवर आधारित, डेमोसाठी दर्शविले आहेत.")}</p></section></div>}

function Online(){const {t}=useContext(L);return <div className="pg"><PageTitle t={t("Online Sessions","ऑनलाइन सेशन्स")} s={t("Live classes and session recordings, from anywhere","लाईव्ह क्लासेस आणि सेशन रेकॉर्डिंग्ज, कुठूनही")}/>
  <section className="max-w-6xl mx-auto px-4 py-14"><Head k={t("Live","लाईव्ह")} t={t("Upcoming live sessions","आगामी लाईव्ह सेशन्स")}/>
    <div className="grid md:grid-cols-3 gap-6">{LIVE.map(l=><Reveal key={l[0]}><div className="card rounded-2xl p-6 hz h-full"><span className="live inline-block text-[11px] font-bold text-white bg-red-500 px-2 py-1 rounded-full">● LIVE</span><h3 className="serif text-xl mt-3">{t(l[3],l[4])}</h3><p className="mut mt-1 text-sm">🗓️ {t(l[0],l[1])} · 🕒 {l[2]}</p><a href="#contact" className="btn btn-pri mt-4 !py-2">{t("Reserve a Seat","जागा राखून ठेवा")}</a></div></Reveal>)}</div></section>
  <section style={{background:"var(--card)"}} className="py-14"><div className="max-w-6xl mx-auto px-4"><Head k={t("Recordings","रेकॉर्डिंग्ज")} t={t("Practise anytime","कधीही सराव करा")} s={t("Registered clients get access to recorded sessions to revisit at their own pace.","नोंदणीकृत क्लायंट्सना रेकॉर्डेड सेशन्स आपल्या वेळेनुसार पाहण्याची सुविधा.")}/>
    <div className="grid sm:grid-cols-2 gap-5">{RECS.map(r=><Reveal key={r[0]}><div className="rounded-2xl p-4 flex items-center gap-4 hz" style={{background:"var(--bg)",border:"1px solid var(--line)"}}><div className="w-20 h-20 rounded-xl band flex items-center justify-center text-3xl text-white shrink-0">▶</div><div className="min-w-0"><h3 className="font-semibold">{t(r[0],r[1])}</h3><p className="mut text-sm">⏱ {r[2]} · 🔒 {t("Members","सदस्यांसाठी")}</p></div></div></Reveal>)}</div>
    <p className="mut text-xs text-center mt-6">{t("Sample schedule and recordings for demo purposes.","नमुना वेळापत्रक व रेकॉर्डिंग्ज केवळ डेमोसाठी.")}</p></div></section>
  <section className="max-w-6xl mx-auto px-4 py-14"><Head k={t("Simple steps","सोप्या पायऱ्या")} t={t("How to join","सहभागी कसे व्हावे")}/>
    <div className="grid sm:grid-cols-3 gap-5 text-center">{[["📝",["Book your seat","जागा बुक करा"]],["🔗",["Get the joining link","जॉइनिंग लिंक मिळवा"]],["🎞️",["Receive the recording","रेकॉर्डिंग मिळवा"]]].map(([i,s])=><Reveal key={s[0]}><div className="card rounded-2xl p-6 hz"><div className="text-4xl">{i}</div><p className="font-semibold mt-2">{t(...s)}</p></div></Reveal>)}</div></section></div>}

function Clients(){const {t}=useContext(L);return <div className="pg"><PageTitle t={t("Our Clients","आमचे क्लायंट्स")} s={t("Stories of calm, clarity and healing","शांतता, स्पष्टता आणि उपचाराच्या कहाण्या")}/>
  <section className="max-w-6xl mx-auto px-4 py-14"><Head k={t("Who we help","आम्ही कोणाला मदत करतो")} t={t("Healing for every stage of life","जीवनाच्या प्रत्येक टप्प्यासाठी उपचार")}/><div className="grid grid-cols-2 md:grid-cols-4 gap-5">{[["👩‍💼",["Working professionals","नोकरदार"]],["🎓",["Students","विद्यार्थी"]],["🏡",["Homemakers","गृहिणी"]],["👵",["Seniors","ज्येष्ठ नागरिक"]]].map(([i,l])=><Reveal key={l[0]}><div className="card rounded-2xl p-6 text-center hz"><div className="text-4xl">{i}</div><p className="font-semibold mt-2">{t(...l)}</p></div></Reveal>)}</div></section>
  <section style={{background:"var(--card)"}} className="py-14"><div className="max-w-6xl mx-auto px-4"><Head k={t("Testimonials","प्रतिक्रिया")} t={t("What clients say","क्लायंट्स काय म्हणतात")}/><div className="grid md:grid-cols-3 gap-6">{REVIEWS.map(r=><Reveal key={r[0]}><div className="rounded-2xl p-6 h-full hz" style={{background:"var(--bg)",border:"1px solid var(--line)"}}><div style={{color:"var(--gold)"}}>★★★★★</div><p className="mt-3 italic">“{t(r[2],r[3])}”</p><p className="mt-4 font-semibold">{r[0]}</p><small className="mut">{r[1]}</small></div></Reveal>)}</div><p className="mut text-xs text-center mt-6">{t("Sample testimonials for demo purposes.","नमुना प्रतिक्रिया केवळ डेमोसाठी.")}</p></div></section></div>}

function Contact(){
  const {t}=useContext(L);const [sent,setSent]=useState(false);
  return <div className="pg"><PageTitle t={t("Contact & Booking","संपर्क आणि बुकिंग")} s={t("Reach out today—we’ll guide you","आजच संपर्क साधा—आम्ही मार्गदर्शन करू")}/>
  <section className="max-w-6xl mx-auto px-4 py-14 grid md:grid-cols-5 gap-8">
    <div className="md:col-span-2 space-y-4">{[["👩",t("Healer","हिलर"),t("Mrs. Vandana Sangolkar","सौ. वंदना सांगोलकर")],["📞",t("Phone","फोन"),PHD],["📍",t("Address","पत्ता"),t("Your center address, City, Maharashtra","आपला पत्ता, शहर, महाराष्ट्र")],["🕘",t("Hours","वेळ"),t("By appointment · In person & online","अपॉइंटमेंटनुसार · प्रत्यक्ष व ऑनलाइन")]].map(([i,a,b])=><div key={a} className="card rounded-2xl p-4 flex gap-4 hz"><span className="text-2xl">{i}</span><div><b>{a}</b><p className="mut text-sm">{b}</p></div></div>)}
      <div className="flex flex-col gap-4 pt-4">
        <a href={"tel:"+PH} className="btn btn-pri block">📞 {t("Call Now","आत्ताच कॉल करा")}</a>
        <a href={"https://wa.me/91"+PH} target="_blank" rel="noreferrer" className="btn text-white block" style={{background:"#1f9d55"}}>{t("Chat on WhatsApp","WhatsApp वर चॅट करा")}</a></div></div>
    <div className="md:col-span-3 card rounded-3xl p-6 md:p-8">{sent?<div className="text-center py-16 pg"><div className="text-6xl">🪷</div><h3 className="serif text-2xl mt-3">{t("Thank you!","धन्यवाद!")}</h3><p className="mut mt-2">{t("Your request has been received (demo form—no data is sent).","तुमची विनंती मिळाली (डेमो फॉर्म—कोणताही डेटा पाठवला जात नाही).")}</p><button onClick={()=>setSent(false)} className="btn btn-pri mt-5">{t("New Request","नवी विनंती")}</button></div>:
    <form onSubmit={e=>{e.preventDefault();setSent(true)}} className="space-y-4"><h3 className="serif text-2xl">{t("Book a Session","सेशन बुक करा")}</h3>
      <div className="grid sm:grid-cols-2 gap-4"><input required placeholder={t("Your name","तुमचे नाव")}/><input required type="tel" placeholder={t("Phone number","फोन नंबर")}/></div>
      <div className="grid sm:grid-cols-2 gap-4"><select defaultValue=""><option value="">{t("Select service","सेवा निवडा")}</option>{SERVICES.map(s=><option key={s.n[0]}>{t(...s.n)}</option>)}<option>{t("Crystal guidance","क्रिस्टल मार्गदर्शन")}</option></select><select defaultValue="In person"><option>{t("In person","प्रत्यक्ष")}</option><option>{t("Online live session","ऑनलाइन लाईव्ह सेशन")}</option></select></div>
      <input type="date" aria-label="Preferred date"/>
      <textarea rows="4" placeholder={t("Tell us what you’d like help with","तुम्हाला कशासाठी मदत हवी आहे ते सांगा")}/>
      <button className="btn btn-pri w-full">{t("Submit Request","विनंती पाठवा")}</button></form>}</div></section></div>}

function Footer(){const {t}=useContext(L);return <footer className="text-white mt-auto" style={{background:"#10382f"}}><div className="chakra"/>
  <div className="max-w-6xl mx-auto px-4 py-10 grid sm:grid-cols-3 gap-8 text-sm">
    <div><img src={IMG.logo} alt="Shivchandraja Reiki Healing Center" className="w-44 rounded-xl bg-white"/><p className="text-white/70 mt-3">{t("Positivity, peace of mind and energy balance.","सकारात्मकता, मनःशांती आणि ऊर्जा संतुलन.")}</p></div>
    <div><b>{t("Quick Links","जलद दुवे")}</b><div className="mt-2 flex flex-col gap-1 text-white/70">{NAV.map(([k,e,m])=><a key={k} href={"#"+k} className="hover:text-white">{t(e,m)}</a>)}</div></div>
    <div><b>{t("Contact","संपर्क")}</b><p className="text-white/70 mt-2">{t("Mrs. Vandana Sangolkar","सौ. वंदना सांगोलकर")}<br/>📞 {PHD}</p></div></div>
  <div className="border-t border-white/15 text-center text-xs text-white/60 py-4 px-4">© 2026 Shivchandraja Reiki Healing Center. {t("Complementary practices, not a substitute for medical care.","पूरक पद्धती; वैद्यकीय उपचारांना पर्याय नाही.")} · Demo</div></footer>}

function App(){
  const route=useRoute();
  const [lang,setLang]=useState(()=>{try{return localStorage.getItem("lang")||"en"}catch(e){return "en"}});
  useEffect(()=>{try{localStorage.setItem("lang",lang)}catch(e){};document.documentElement.lang=lang},[lang]);
  const t=(a,b)=>lang==="mr"?b:a;
  const pages={home:<Home/>,about:<About/>,services:<Services/>,crystals:<Crystals/>,online:<Online/>,clients:<Clients/>,contact:<Contact/>};
  return <L.Provider value={{lang,setLang,t}}><div className="flex flex-col min-h-screen"><Nav route={route}/><main className="flex-1" key={route}>{pages[route]||pages.home}</main><Footer/></div></L.Provider>;
}
export default App;
