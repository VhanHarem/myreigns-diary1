import { useState, useEffect, useRef, useCallback } from "react";
import { supabase } from './supabaseClient';

/* ─── AFFIRMATIONS ─── */
const AFFIRMATIONS = [
  "You are allowed to take up space and bloom at your own pace.",
  "Every feeling you have deserves to be witnessed.",
  "Your story is still being written — and it is beautiful.",
  "Small moments of joy are worth planting and keeping.",
  "You are more resilient than you know.",
  "Being gentle with yourself is an act of courage.",
  "Today you showed up, and that is enough.",
  "Your inner world is rich, deep, and worth tending.",
  "Growth happens quietly, like roots finding water.",
  "You carry warmth wherever you go.",
  "Rest is not retreat — it is renewal.",
  "The way you care for things reflects how you love.",
  "Even the smallest entry today is a gift to your future self.",
  "You deserve the same compassion you give to others.",
  "There is beauty in your becoming.",
];

/* ─── MOODS ─── */
const MOODS = [
  { id:"joyful",   label:"Joyful",   color:"#F4788A", bg:"#FEF4F6", ring:"#F9C4CC" },
  { id:"calm",     label:"Calm",     color:"#5BAAA4", bg:"#EFF8F7", ring:"#A8D8D5" },
  { id:"grateful", label:"Grateful", color:"#8B78D0", bg:"#F5F2FC", ring:"#C4B8E8" },
  { id:"loved",    label:"Loved",    color:"#E87FA0", bg:"#FEF2F6", ring:"#F4C0D0" },
  { id:"excited",  label:"Excited",  color:"#E8953A", bg:"#FEF7EE", ring:"#F6CFA0" },
  { id:"sad",      label:"Sad",      color:"#6A9FC8", bg:"#EEF5FB", ring:"#B0CCDF" },
  { id:"anxious",  label:"Anxious",  color:"#A888C8", bg:"#F6F2FA", ring:"#D0BEE8" },
  { id:"tired",    label:"Tired",    color:"#9E9080", bg:"#F6F4F2", ring:"#CCC4B8" },
];

/* ─── HEALTH ─── */
function getHealthStage(lw) {
  if (!lw) return 3;
  const d = (Date.now() - lw) / 86400000;
  if (d < 1) return 0; if (d < 2) return 1; if (d < 3) return 2; return 3;
}
function mixColor(hex, sat, dead) {
  if (dead) return "#D0CCC8";
  const r=parseInt(hex.slice(1,3),16),g=parseInt(hex.slice(3,5),16),b=parseInt(hex.slice(5,7),16);
  const gr=r*.299+g*.587+b*.114;
  return `rgb(${Math.round(r*sat+gr*(1-sat))},${Math.round(g*sat+gr*(1-sat))},${Math.round(b*sat+gr*(1-sat))})`;
}

/* ─── STARS BACKGROUND ─── */
const STARS = [...Array(72)].map((_,i) => ({
  left: (i * 37.3) % 100,
  top:  (i * 17.7) % 92,
  size: i%7===0 ? 2.8 : i%3===0 ? 2 : 1.4,
  dur:  1.6 + (i%5)*0.28,
  delay:(i%7)*0.22,
  opacity: 0.18 + (i%5)*0.13,
}));

function NightStars() {
  return (
    <div style={{ position:"fixed", inset:0, pointerEvents:"none", zIndex:0 }}>
      {STARS.map((s,i) => (
        <div key={i} style={{
          position:"absolute", left:`${s.left}%`, top:`${s.top}%`,
          width:s.size, height:s.size, borderRadius:"50%", background:"white",
          opacity:s.opacity,
          animation:`starTwinkle ${s.dur}s ${s.delay}s ease-in-out infinite`,
        }}/>
      ))}
      {/* Soft moon */}
      <div style={{
        position:"absolute", top:22, right:52,
        width:28, height:28, borderRadius:"50%",
        background:"radial-gradient(circle at 38% 38%, #FEFDE8, #ECD980)",
        boxShadow:"0 0 18px rgba(255,240,100,0.22), 0 0 50px rgba(255,240,100,0.08)",
        opacity:0.65,
      }}/>
    </div>
  );
}

/* ─── FLOWER SVG ─── */
function FlowerSVG({ mood, entryId, stage, size=90, night=false }) {
  const m = MOODS.find(x=>x.id===mood)||MOODS[0];
  const variant = entryId % 7;
  const SAT = [1,.55,.22,0][stage];
  const dead = stage===3;
  const c  = mixColor(m.color, SAT, dead);
  const cr = mixColor(m.ring,  SAT, dead);
  const stem  = dead?"#D0CCC8":stage===2?"#B8A86A":"#74B87A";
  const leaf  = dead?"#D4D0CA":stage===2?"#C0A85A":"#8ECC94";
  const leafD = dead?"#CCCAC4":stage===2?"#A89048":"#68A870";
  const droop = stage>=1 ? stage*9 : 0;
  const ws = entryId%5; const wamp=1.6+(entryId%3)*0.5; const wdur=3+(entryId%4)*0.55; const wdel=(ws*0.4).toFixed(1);
  const animName = `wind${(entryId%3)+1}`;
  const stemSt = { transformOrigin:"44px 84px", animation:`${animName} ${wdur}s ${wdel}s ease-in-out infinite`, transform:`rotate(${droop}deg)`, transition:"transform 1.4s ease" };
  const sh = dead?0:0.28;

  const plants=[
    <g key="t" style={stemSt}>
      <line x1="44" y1="84" x2="44" y2="32" stroke={stem} strokeWidth="2.6" strokeLinecap="round"/>
      <path d="M44 54 Q32 47 30 36 Q39 31 44 45" fill={leaf} opacity=".88"/>
      <path d="M44 47 Q56 40 58 29 Q49 24 44 38" fill={leafD} opacity=".72"/>
      <ellipse cx="37" cy="19" rx="6" ry="12" fill={c} opacity=".92" transform="rotate(-13 37 19)"/>
      <ellipse cx="44" cy="15" rx="6.5" ry="13.5" fill={c}/>
      <ellipse cx="51" cy="19" rx="6" ry="12" fill={c} opacity=".92" transform="rotate(13 51 19)"/>
      <ellipse cx="44" cy="26" rx="9.5" ry="5.5" fill={cr} opacity=".8"/>
      {!dead&&<ellipse cx="40" cy="12" rx="2" ry="3.5" fill="white" opacity={sh} transform="rotate(-13 40 12)"/>}
    </g>,
    <g key="d" style={stemSt}>
      <line x1="44" y1="84" x2="44" y2="34" stroke={stem} strokeWidth="2.6" strokeLinecap="round"/>
      <path d="M44 60 Q32 51 28 39 Q37 36 44 52" fill={leaf} opacity=".88"/>
      {[0,40,80,120,160,200,240,280,320].map((deg,i)=>{
        const rad=deg*Math.PI/180,cx=44+Math.cos(rad)*13,cy=23+Math.sin(rad)*13;
        return <ellipse key={i} cx={cx} cy={cy} rx="4.5" ry="8" fill={i%2===0?c:cr} opacity=".9" transform={`rotate(${deg} ${cx} ${cy})`}/>;
      })}
      <circle cx="44" cy="23" r="7.5" fill={dead?"#E8E4E0":"#FFFDF8"}/><circle cx="44" cy="23" r="5" fill={c} opacity=".35"/><circle cx="44" cy="23" r="3" fill={c}/>
      {!dead&&<circle cx="41.5" cy="20.5" r="1.5" fill="white" opacity={sh}/>}
    </g>,
    <g key="r" style={stemSt}>
      <line x1="44" y1="84" x2="44" y2="31" stroke={stem} strokeWidth="2.6" strokeLinecap="round"/>
      <path d="M44 62 Q30 53 28 42 Q38 41 44 57" fill={leaf}/><path d="M44 55 Q58 46 60 35 Q51 34 44 49" fill={leafD} opacity=".78"/>
      <path d="M44 29 Q37 22 37 15 Q44 11 44 17 Q44 11 51 15 Q51 22 44 29Z" fill={c}/>
      <path d="M44 29 Q35 25 33 17 Q40 13 44 22 Q48 13 55 17 Q53 25 44 29Z" fill={cr} opacity=".82"/>
      {!dead&&<path d="M44 29 Q40 26 40 21 Q44 19 44 25 Q44 19 48 21 Q48 26 44 29Z" fill="white" opacity={sh}/>}
    </g>,
    <g key="w" style={stemSt}>
      <line x1="44" y1="84" x2="44" y2="24" stroke={stem} strokeWidth="2.3" strokeLinecap="round"/>
      <line x1="44" y1="56" x2="34" y2="46" stroke={stem} strokeWidth="1.7" strokeLinecap="round"/>
      <line x1="44" y1="48" x2="56" y2="39" stroke={stem} strokeWidth="1.7" strokeLinecap="round"/>
      {[0,60,120,180,240,300].map((deg,i)=>{
        const rad=deg*Math.PI/180;
        return <ellipse key={i} cx={44+Math.cos(rad)*10} cy={22+Math.sin(rad)*10} rx="4.5" ry="8.5" fill={i%2===0?c:cr} opacity=".9" transform={`rotate(${deg} ${44+Math.cos(rad)*10} ${22+Math.sin(rad)*10})`}/>;
      })}
      <circle cx="34" cy="46" r="4.5" fill={cr}/><circle cx="56" cy="39" r="4.5" fill={c} opacity=".78"/>
      <circle cx="44" cy="22" r="5.5" fill={dead?"#E8E4E0":"white"}/><circle cx="44" cy="22" r="3.5" fill={c} opacity=".48"/>
    </g>,
    <g key="p" style={stemSt}>
      <line x1="44" y1="84" x2="44" y2="35" stroke={stem} strokeWidth="2.6" strokeLinecap="round"/>
      <path d="M44 62 Q30 54 28 43 Q38 41 44 56" fill={leaf} opacity=".88"/>
      <path d="M44 58 Q58 50 60 39 Q50 37 44 52" fill={leafD} opacity=".72"/>
      {[0,51,102,153,204,255,306].map((deg,i)=>{const rad=deg*Math.PI/180;return <ellipse key={i} cx={44+Math.cos(rad)*14} cy={22+Math.sin(rad)*14} rx="7.5" ry="10" fill={c} opacity=".65" transform={`rotate(${deg} ${44+Math.cos(rad)*14} ${22+Math.sin(rad)*14})`}/>;  })}
      {[25,97,169,241,313].map((deg,i)=>{const rad=deg*Math.PI/180;return <ellipse key={i} cx={44+Math.cos(rad)*8} cy={22+Math.sin(rad)*8} rx="6" ry="8.5" fill={cr} opacity=".85" transform={`rotate(${deg} ${44+Math.cos(rad)*8} ${22+Math.sin(rad)*8})`}/>;  })}
      <circle cx="44" cy="22" r="6.5" fill={c}/>{!dead&&<circle cx="44" cy="22" r="4" fill="white" opacity={sh}/>}
    </g>,
    <g key="ca" style={stemSt}>
      <line x1="44" y1="84" x2="44" y2="33" stroke={stem} strokeWidth="2.6" strokeLinecap="round"/>
      <path d="M44 62 Q30 53 28 42 Q38 41 44 56" fill={leaf} opacity=".88"/>
      <path d="M44 56 Q58 47 60 36 Q50 35 44 50" fill={leafD} opacity=".72"/>
      {[0,36,72,108,144,180,216,252,288,324].map((deg,i)=>{const rad=deg*Math.PI/180,r=i%2===0?12:10;return <path key={i} d={`M44,22 Q${44+Math.cos(rad-.28)*r},${22+Math.sin(rad-.28)*r} ${44+Math.cos(rad)*(r+3.5)},${22+Math.sin(rad)*(r+3.5)} Q${44+Math.cos(rad+.28)*r},${22+Math.sin(rad+.28)*r} 44,22`} fill={i%3===0?c:i%3===1?cr:"white"} opacity={i%2===0?.88:.7}/>;  })}
      {[18,90,162,234,306].map((deg,i)=>{const rad=deg*Math.PI/180;return <path key={i} d={`M44,22 Q${44+Math.cos(rad-.22)*7},${22+Math.sin(rad-.22)*7} ${44+Math.cos(rad)*9.5},${22+Math.sin(rad)*9.5} Q${44+Math.cos(rad+.22)*7},${22+Math.sin(rad+.22)*7} 44,22`} fill={i%2===0?cr:c} opacity=".8"/>;  })}
      <circle cx="44" cy="22" r="4" fill={c}/>{!dead&&<circle cx="44" cy="22" r="2.2" fill="white" opacity={sh}/>}
    </g>,
    <g key="sf" style={stemSt}>
      <line x1="44" y1="84" x2="44" y2="30" stroke={stem} strokeWidth="3" strokeLinecap="round"/>
      <path d="M44 64 Q29 55 27 44 Q37 42 44 59" fill={leaf} opacity=".9"/>
      <path d="M44 56 Q59 47 61 36 Q51 35 44 51" fill={leafD} opacity=".8"/>
      {[0,22.5,45,67.5,90,112.5,135,157.5,180,202.5,225,247.5,270,292.5,315,337.5].map((deg,i)=>{const rad=deg*Math.PI/180;return <ellipse key={i} cx={44+Math.cos(rad)*15} cy={20+Math.sin(rad)*15} rx="3.5" ry="8" fill={dead?"#D4D0CA":i%2===0?"#F4C832":"#EAB420"} opacity=".92" transform={`rotate(${deg} ${44+Math.cos(rad)*15} ${20+Math.sin(rad)*15})`}/>;  })}
      <circle cx="44" cy="20" r="10" fill={dead?"#C8C4BE":"#7A4E2D"}/><circle cx="44" cy="20" r="8" fill={dead?"#C0BCB6":"#5C3317"}/>
      {[0,45,90,135,180,225,270,315].map((deg,i)=>{const rad=deg*Math.PI/180;return <circle key={i} cx={44+Math.cos(rad)*4.8} cy={20+Math.sin(rad)*4.8} r="1.3" fill={dead?"#B8B4AE":"#9A5E2A"} opacity=".7"/>;  })}
      {!dead&&<circle cx="41" cy="17" r="2" fill="white" opacity=".13"/>}
    </g>,
  ];
  return (
    <svg width={size} height={size} viewBox="0 0 88 88" fill="none" style={{display:"block",overflow:"visible"}}>
      {plants[variant]}
    </svg>
  );
}

/* ─── WATER DROPS ─── */
function WaterDroplets({ active }) {
  const drops = useRef([...Array(9)].map((_,i)=>({l:18+Math.floor((i*37.3)%64),t:5+Math.floor((i*19.7)%45),dl:i*.075}))).current;
  if (!active) return null;
  return (
    <div style={{position:"absolute",inset:0,pointerEvents:"none",zIndex:20,overflow:"visible"}}>
      {drops.map((d,i)=>(
        <div key={i} style={{position:"absolute",left:`${d.l}%`,top:`${d.t}%`,width:5,height:7,borderRadius:"50% 50% 50% 50%/60% 60% 40% 40%",background:"linear-gradient(180deg,#C0E8FF,#6BBCEC)",opacity:0,animation:`wDrop .85s ${d.dl}s ease-in forwards`}}/>
      ))}
    </div>
  );
}

/* ─── FLOWER PLOT ─── */
function FlowerPlot({ entry, onTap, onWater, wateringMode, night }) {
  const [watering, setWatering] = useState(false);
  const [floatLabel, setFloatLabel] = useState(false);
  const [hovered, setHovered] = useState(false);
  const mood = MOODS.find(m=>m.id===entry.mood)||MOODS[0];
  const stage = getHealthStage(entry.lastWatered);
  const isHidden = stage === 3;

  const handleClick = () => {
    if (wateringMode) {
      setWatering(true); setFloatLabel(true);
      setTimeout(()=>setWatering(false),1000);
      setTimeout(()=>setFloatLabel(false),1800);
      onWater(entry.id);
    } else if (!isHidden) {
      onTap(entry);
    }
  };

  const soilBg = isHidden
    ? "radial-gradient(ellipse at 40% 35%,#C8C2B8,#B8B0A4)"
    : stage===2 ? "radial-gradient(ellipse at 40% 35%,#C8A86A,#A88848)"
    : stage===1 ? "radial-gradient(ellipse at 40% 35%,#C4A060,#A07840)"
    : "radial-gradient(ellipse at 40% 35%,#C09060,#8C6030)";

  return (
    <div
      onMouseEnter={()=>setHovered(true)}
      onMouseLeave={()=>setHovered(false)}
      onClick={handleClick}
      style={{position:"relative",display:"flex",flexDirection:"column",alignItems:"center",cursor:wateringMode?"crosshair":isHidden?"default":"pointer",transition:"transform .28s cubic-bezier(.34,1.56,.64,1)",transform:hovered&&!isHidden?"translateY(-6px)":"translateY(0)"}}
    >
      <WaterDroplets active={watering}/>
      {floatLabel&&(
        <div style={{position:"absolute",top:-4,left:"50%",zIndex:30,fontSize:12,color:"#6BBCEC",fontWeight:600,fontFamily:"system-ui,sans-serif",animation:"floatUp 1.6s ease forwards",whiteSpace:"nowrap",pointerEvents:"none"}}>watered</div>
      )}
      {!isHidden && stage>0 && (
        <div style={{position:"absolute",top:-2,right:6,zIndex:10,width:7,height:7,borderRadius:"50%",background:stage===1?"#F4C060":"#E88A7A",border:"1.5px solid white",boxShadow:"0 1px 4px rgba(0,0,0,.12)"}}/>
      )}
      {wateringMode&&hovered&&(
        <div style={{position:"absolute",inset:-6,borderRadius:"50%",border:"1.5px dashed rgba(107,188,236,.5)",animation:"spinSlow 3s linear infinite",pointerEvents:"none"}}/>
      )}
      {isHidden ? (
        <div style={{width:80,height:84,display:"flex",alignItems:"flex-end",justifyContent:"center"}}>
          <svg width="88" height="88" viewBox="0 0 88 88" fill="none" style={{overflow:"visible"}}>
            <line x1="44" y1="84" x2="44" y2="72" stroke="#C8C2B8" strokeWidth="2" strokeLinecap="round"/>
            <line x1="44" y1="72" x2="40" y2="66" stroke="#C8C2B8" strokeWidth="1.4" strokeLinecap="round"/>
            <line x1="44" y1="72" x2="48" y2="68" stroke="#C8C2B8" strokeWidth="1.4" strokeLinecap="round"/>
          </svg>
        </div>
      ) : (
        <FlowerSVG mood={entry.mood} entryId={entry.id} stage={stage} size={84} night={night}/>
      )}
      <div style={{width:72,marginTop:-2,position:"relative"}}>
        <div style={{width:72,height:17,borderRadius:"50%",background:soilBg,position:"relative",zIndex:2,boxShadow:"0 2px 0 rgba(0,0,0,.08)",transition:"background 1.2s ease"}}>
          {!isHidden&&stage<2&&(<>
            <div style={{position:"absolute",top:5,left:13,width:4,height:3,borderRadius:"50%",background:"rgba(0,0,0,.1)"}}/>
            <div style={{position:"absolute",top:8,left:29,width:3,height:2,borderRadius:"50%",background:"rgba(0,0,0,.08)"}}/>
            <div style={{position:"absolute",top:5,right:13,width:3,height:3,borderRadius:"50%",background:"rgba(0,0,0,.1)"}}/>
          </>)}
          {watering&&<div style={{position:"absolute",inset:0,borderRadius:"50%",background:"radial-gradient(ellipse,rgba(107,188,236,.3),transparent)",animation:"fadeIn .3s ease"}}/>}
        </div>
        <div style={{width:72,height:8,background:"linear-gradient(180deg,rgba(0,0,0,.06),rgba(0,0,0,.14))",borderRadius:"0 0 8px 8px",marginTop:-1}}/>
      </div>
    </div>
  );
}

/* ─── MOOD CHIP ─── */
function MoodChip({ mood, selected, onClick, night }) {
  return (
    <button onClick={onClick} style={{display:"flex",alignItems:"center",gap:8,padding:"9px 16px",borderRadius:100,border:selected?`1.5px solid ${mood.color}`:`1.5px solid ${night?"#2E3040":"#E8E4E0"}`,background:selected?mood.bg:night?"#1E2030":"white",cursor:"pointer",transition:"all .18s ease",outline:"none"}}>
      <span style={{width:7,height:7,borderRadius:"50%",background:selected?mood.color:night?"#3A3C50":"#D4D0CC",flexShrink:0}}/>
      <span style={{fontFamily:"system-ui,-apple-system,sans-serif",fontSize:13,fontWeight:selected?500:400,color:selected?mood.color:night?"#8A8CA0":"#9A948E"}}>{mood.label}</span>
    </button>
  );
}

/* ─── SHARED STYLES ─── */
const lbl = (night) => ({fontFamily:"system-ui,sans-serif",fontSize:12,fontWeight:600,color:night?"#5A5C70":"#A8A4A0",letterSpacing:"0.07em",textTransform:"uppercase",display:"block"});
const inp = (night) => ({display:"block",width:"100%",marginTop:10,padding:"13px 16px",borderRadius:14,border:`1.5px solid ${night?"#2E3040":"#E8E4E0"}`,background:night?"#1A1C2A":"#FAFAF8",fontFamily:"system-ui,sans-serif",fontSize:15,color:night?"#E8EAF0":"#1C1A18",outline:"none",transition:"border-color .18s"});

/* ─── NEW ENTRY SHEET ─── */
function NewEntrySheet({ onSave, onClose, night }) {
  const [date,setDate]=useState(new Date().toISOString().split("T")[0]);
  const [mood,setMood]=useState("joyful");
  const [note,setNote]=useState("");
  const [img,setImg]=useState(null);
  const [imgPrev,setImgPrev]=useState(null);
  const fileRef=useRef();
  const sel=MOODS.find(m=>m.id===mood);
  const handleFile=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=ev=>{setImg(ev.target.result);setImgPrev(ev.target.result);};r.readAsDataURL(f);};
  const sheetBg = night ? "#14161F" : "white";
  const pillBg  = night ? "#20222E" : "#F4F0EC";
  const pillColor= night ? "#6A6C80" : "#8A847E";

  return (
    <div style={{position:"fixed",inset:0,zIndex:500,background:"rgba(0,0,0,.35)",backdropFilter:"blur(18px) saturate(1.6)",WebkitBackdropFilter:"blur(18px)",display:"flex",alignItems:"flex-end",justifyContent:"center",animation:"fadeIn .2s ease"}} onClick={onClose}>
      <div onClick={e=>e.stopPropagation()} style={{width:"100%",maxWidth:560,background:sheetBg,borderRadius:"28px 28px 0 0",boxShadow:"0 -2px 48px rgba(0,0,0,.15)",maxHeight:"93vh",overflowY:"auto",scrollbarWidth:"none",animation:"sheetUp .38s cubic-bezier(.32,.72,0,1)"}}>
        <div style={{display:"flex",justifyContent:"center",paddingTop:14}}>
          <div style={{width:34,height:4,borderRadius:2,background:night?"#2E3040":"#E4E0DC"}}/>
        </div>
        <div style={{padding:"16px 26px 0",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <h2 style={{fontFamily:"'Playfair Display',Georgia,serif",fontSize:22,fontWeight:600,color:night?"#E8EAF0":"#1C1A18",letterSpacing:"-0.03em"}}>New Entry</h2>
          <button onClick={onClose} style={{width:30,height:30,borderRadius:"50%",background:pillBg,border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",color:pillColor,fontSize:13}}>✕</button>
        </div>
        <div style={{padding:"22px 26px 48px",display:"flex",flexDirection:"column",gap:24}}>
          <div>
            <label style={lbl(night)}>Date</label>
            <input type="date" value={date} onChange={e=>setDate(e.target.value)} style={{...inp(night),colorScheme:night?"dark":"light"}}/>
          </div>
          <div>
            <label style={lbl(night)}>How are you feeling?</label>
            <div style={{display:"flex",flexWrap:"wrap",gap:8,marginTop:10}}>
              {MOODS.map(m=><MoodChip key={m.id} mood={m} selected={mood===m.id} onClick={()=>setMood(m.id)} night={night}/>)}
            </div>
          </div>
          <div>
            <label style={lbl(night)}>Write it out</label>
            <textarea value={note} onChange={e=>setNote(e.target.value)} placeholder="Dear diary…" rows={5} style={{...inp(night),resize:"none",lineHeight:"1.78",fontStyle:note?"normal":"italic"}}/>
          </div>
          <div>
            <label style={lbl(night)}>Photo <span style={{color:night?"#3A3C50":"#C8C4C0",fontWeight:400}}>— optional</span></label>
            <div onClick={()=>fileRef.current.click()} style={{marginTop:10,height:imgPrev?"auto":92,borderRadius:16,border:`1.5px dashed ${night?"#2A2C3C":"#E0DCD8"}`,background:imgPrev?"transparent":night?"#181A26":"#FAFAF8",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",overflow:"hidden"}}>
              {imgPrev
                ?<img src={imgPrev} alt="" style={{width:"100%",maxHeight:200,objectFit:"cover",borderRadius:14}}/>
                :<div style={{textAlign:"center"}}>
                  <div style={{width:38,height:38,borderRadius:11,background:night?"#20222E":"#F0ECE8",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 8px"}}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke={night?"#4A4C60":"#B8B4B0"} strokeWidth="2.2" strokeLinecap="round"/></svg>
                  </div>
                  <span style={{fontSize:12,color:night?"#4A4C60":"#B8B4B0",fontFamily:"system-ui,sans-serif"}}>Upload photo</span>
                </div>
              }
            </div>
            <input ref={fileRef} type="file" accept="image/*" style={{display:"none"}} onChange={handleFile}/>
          </div>
          <button onClick={()=>{if(note.trim()) onSave({date,mood,note,image:img,id:Date.now()});}}
            style={{width:"100%",padding:"16px",borderRadius:16,border:"none",background:note.trim()?`linear-gradient(135deg,${sel.color},${sel.ring})`:(night?"#20222E":"#F0ECE8"),color:note.trim()?"white":(night?"#3A3C50":"#C0BCB8"),fontFamily:"system-ui,sans-serif",fontSize:15,fontWeight:600,cursor:note.trim()?"pointer":"default",transition:"all .22s ease",boxShadow:note.trim()?`0 6px 22px ${sel.color}40`:"none"}}>
            Plant this memory
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─── ENTRY DETAIL ─── */
function EntryDetail({ entry, onClose, night }) {
  const mood=MOODS.find(m=>m.id===entry.mood)||MOODS[0];
  const d=new Date(entry.date+"T12:00:00");
  const dateStr=d.toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric",year:"numeric"});
  const names=["Tulip","Daisy","Rose","Wildflower","Peony","Carnation","Sunflower"];
  const stage=getHealthStage(entry.lastWatered);
  const stageLabel=["Thriving","Thirsty","Wilting","Withered"][stage];
  const stageColor=["#74B87A","#E8B040","#E07070","#A8A8A8"][stage];
  const sheetBg=night?"#14161F":"white";

  return (
    <div style={{position:"fixed",inset:0,zIndex:500,background:"rgba(0,0,0,.35)",backdropFilter:"blur(18px)",WebkitBackdropFilter:"blur(18px)",display:"flex",alignItems:"flex-end",justifyContent:"center",animation:"fadeIn .2s ease"}} onClick={onClose}>
      <div onClick={e=>e.stopPropagation()} style={{width:"100%",maxWidth:560,background:sheetBg,borderRadius:"28px 28px 0 0",boxShadow:"0 -2px 48px rgba(0,0,0,.15)",maxHeight:"88vh",overflowY:"auto",scrollbarWidth:"none",animation:"sheetUp .38s cubic-bezier(.32,.72,0,1)"}}>
        <div style={{display:"flex",justifyContent:"center",paddingTop:14}}>
          <div style={{width:34,height:4,borderRadius:2,background:night?"#2E3040":"#E4E0DC"}}/>
        </div>
        <div style={{margin:"18px 26px 0",borderRadius:20,background:night?`${mood.color}15`:mood.bg,border:`1px solid ${mood.ring}40`,padding:"16px 20px",display:"flex",alignItems:"center",gap:16}}>
          <div style={{width:44,height:44,borderRadius:12,background:`linear-gradient(135deg,${mood.color}20,${mood.color}40)`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
            <div style={{width:13,height:13,borderRadius:"50%",background:mood.color}}/>
          </div>
          <div>
            <div style={{fontFamily:"'Playfair Display',serif",fontSize:17,fontWeight:600,color:night?"#E8EAF0":"#1C1A18"}}>{mood.label} · {names[entry.id%7]}</div>
            <div style={{fontSize:12,color:night?"#5A5C70":"#9A948E",marginTop:2}}>{dateStr}</div>
          </div>
          <button onClick={onClose} style={{marginLeft:"auto",width:28,height:28,borderRadius:"50%",background:night?"#20222E":"#F4F0EC",border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",color:night?"#6A6C80":"#8A847E",flexShrink:0}}>✕</button>
        </div>
        <div style={{padding:"20px 26px 52px",display:"flex",flexDirection:"column",gap:18}}>
          <div style={{display:"flex",justifyContent:"center",padding:"10px 0"}}>
            <div style={{animation:"bloomIn .85s cubic-bezier(.34,1.4,.64,1) both"}}>
              <FlowerSVG mood={entry.mood} entryId={entry.id} stage={stage} size={110} night={night}/>
            </div>
          </div>
          <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:8}}>
            <div style={{width:8,height:8,borderRadius:"50%",background:stageColor,boxShadow:`0 0 6px ${stageColor}80`}}/>
            <span style={{fontSize:13,color:night?"#6A6C80":"#7A7470",fontFamily:"system-ui,sans-serif"}}>{stageLabel}{stage>0?" · water to help it recover":" · healthy"}</span>
          </div>
          {entry.image&&<img src={entry.image} alt="" style={{width:"100%",borderRadius:20,maxHeight:230,objectFit:"cover",boxShadow:"0 2px 20px rgba(0,0,0,.08)"}}/>}
          <div style={{background:night?"#1A1C2A":"#FAFAF8",borderRadius:18,padding:"20px 22px",border:`1px solid ${night?"#2A2C3C":"#F0ECE8"}`}}>
            <p style={{fontFamily:"'Playfair Display',Georgia,serif",fontSize:16,lineHeight:"1.85",color:night?"#C8CAD8":"#2C2A28",letterSpacing:"-0.01em",margin:0,fontStyle:"italic"}}>{entry.note}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── SETTINGS PAGE ─── */
function SettingsPage({ entries, onClose, night, onSignOut, user }) {
  const stages=[
    {label:"Normal",  desc:"Watered today — lush and full color",    color:"#74B87A",bar:"100%"},
    {label:"Thirsty", desc:"1 day without water — slightly faded",    color:"#E8B040",bar:"66%"},
    {label:"Wilting", desc:"2 days without water — drooping, pale",   color:"#E07070",bar:"33%"},
    {label:"Withered",desc:"3+ days — flower disappears until revived",color:"#A8A8A8",bar:"8%"},
  ];
  const sheetBg=night?"#14161F":"white";
  const cardBg=night?"#1A1C2A":"#F8F6F3";
  const cardBorder=night?"#2A2C3C":"#EDE9E4";
  const textMain=night?"#E8EAF0":"#1C1A18";
  const textSub=night?"#5A5C70":"#9A948E";
  const totalHealthy=entries.filter(e=>getHealthStage(e.lastWatered)===0).length;

  return (
    <div style={{position:"fixed",inset:0,zIndex:500,background:"rgba(0,0,0,.35)",backdropFilter:"blur(18px)",WebkitBackdropFilter:"blur(18px)",display:"flex",alignItems:"flex-end",justifyContent:"center",animation:"fadeIn .2s ease"}} onClick={onClose}>
      <div onClick={e=>e.stopPropagation()} style={{width:"100%",maxWidth:560,background:sheetBg,borderRadius:"28px 28px 0 0",boxShadow:"0 -2px 48px rgba(0,0,0,.15)",maxHeight:"90vh",overflowY:"auto",scrollbarWidth:"none",animation:"sheetUp .38s cubic-bezier(.32,.72,0,1)"}}>
        <div style={{display:"flex",justifyContent:"center",paddingTop:14}}>
          <div style={{width:34,height:4,borderRadius:2,background:night?"#2E3040":"#E4E0DC"}}/>
        </div>
        <div style={{padding:"16px 26px 0",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <h2 style={{fontFamily:"'Playfair Display',Georgia,serif",fontSize:22,fontWeight:600,color:textMain,letterSpacing:"-0.03em"}}>Garden Guide</h2>
          <button onClick={onClose} style={{width:30,height:30,borderRadius:"50%",background:night?"#20222E":"#F4F0EC",border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",color:night?"#6A6C80":"#8A847E",fontSize:13}}>✕</button>
        </div>
        <div style={{padding:"22px 26px 52px",display:"flex",flexDirection:"column",gap:28}}>
          {/* User info */}
          {user && (
            <div style={{background:cardBg,borderRadius:20,padding:"16px 20px",border:`1px solid ${cardBorder}`,display:"flex",alignItems:"center",gap:14,justifyContent:"space-between"}}>
              <div style={{display:"flex",alignItems:"center",gap:12}}>
                <div style={{width:40,height:40,borderRadius:"50%",background:`linear-gradient(135deg,#F4788A,#8B78D0)`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                  <span style={{fontSize:16,color:"white",fontWeight:600}}>{user.email?.[0]?.toUpperCase()||"R"}</span>
                </div>
                <div>
                  <div style={{fontSize:14,fontWeight:600,color:textMain}}>{user.email}</div>
                  <div style={{fontSize:12,color:textSub,marginTop:1}}>Signed in</div>
                </div>
              </div>
              <button onClick={onSignOut} style={{padding:"7px 14px",borderRadius:100,background:"transparent",border:`1px solid ${night?"#2E3040":"#E8E4E0"}`,color:textSub,fontFamily:"system-ui,sans-serif",fontSize:12,fontWeight:500,cursor:"pointer"}}>Sign out</button>
            </div>
          )}

          {/* Garden snapshot */}
          <div style={{background:cardBg,borderRadius:20,padding:"18px 20px",border:`1px solid ${cardBorder}`}}>
            <p style={{fontSize:11,fontWeight:600,letterSpacing:"0.08em",color:night?"#3A3C50":"#B8B0A8",textTransform:"uppercase",marginBottom:14}}>Your Garden</p>
            <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
              {[{label:"Total flowers",val:entries.length,color:"#7A6E64"},{label:"Healthy today",val:totalHealthy,color:"#74B87A"},{label:"With photos",val:entries.filter(e=>e.image).length,color:"#8B78D0"}].map(s=>(
                <div key={s.label} style={{flex:"1 1 80px",background:night?"#20222E":"white",borderRadius:14,padding:"12px 16px",boxShadow:`0 1px 8px rgba(0,0,0,${night?.1:.05})`}}>
                  <div style={{fontSize:22,fontWeight:600,color:s.color,fontFamily:"'Playfair Display',serif",letterSpacing:"-0.03em"}}>{s.val}</div>
                  <div style={{fontSize:11,color:textSub,marginTop:2}}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* How it works */}
          <div>
            <p style={{fontSize:11,fontWeight:600,letterSpacing:"0.08em",color:night?"#3A3C50":"#B8B0A8",textTransform:"uppercase",marginBottom:14}}>How It Works</p>
            <div style={{display:"flex",flexDirection:"column",gap:10}}>
              {[{s:"1",t:"Write an entry",b:"Each journal entry plants a flower in your garden."},{s:"2",t:"Water daily",b:"Tap the water button each day to keep your flowers alive."},{s:"3",t:"Tap to remember",b:"Tap any flower to read the memory it holds."},{s:"4",t:"Revive withered flowers",b:"If a flower disappears, water it daily over 3 days to bring it back."}].map(s=>(
                <div key={s.s} style={{display:"flex",gap:14,alignItems:"flex-start",background:cardBg,borderRadius:16,padding:"14px 16px",border:`1px solid ${cardBorder}`}}>
                  <div style={{width:28,height:28,borderRadius:"50%",background:night?"#20222E":"#EDE9E4",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                    <span style={{fontSize:12,fontWeight:700,color:textSub}}>{s.s}</span>
                  </div>
                  <div>
                    <div style={{fontSize:14,fontWeight:600,color:textMain,marginBottom:3}}>{s.t}</div>
                    <div style={{fontSize:13,color:textSub,lineHeight:1.55}}>{s.b}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Health stages */}
          <div>
            <p style={{fontSize:11,fontWeight:600,letterSpacing:"0.08em",color:night?"#3A3C50":"#B8B0A8",textTransform:"uppercase",marginBottom:14}}>Plant Health Stages</p>
            <div style={{display:"flex",flexDirection:"column",gap:10}}>
              {stages.map(s=>(
                <div key={s.label} style={{background:cardBg,borderRadius:16,padding:"14px 16px",border:`1px solid ${cardBorder}`}}>
                  <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:8}}>
                    <div style={{width:9,height:9,borderRadius:"50%",background:s.color,boxShadow:`0 0 5px ${s.color}80`}}/>
                    <span style={{fontSize:14,fontWeight:600,color:textMain}}>{s.label}</span>
                  </div>
                  <div style={{height:4,background:night?"#20222E":"#EDE9E4",borderRadius:4,marginBottom:8,overflow:"hidden"}}>
                    <div style={{height:"100%",width:s.bar,background:s.color,borderRadius:4}}/>
                  </div>
                  <div style={{fontSize:12,color:textSub}}>{s.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


/* ─── MAIN APP ─── */
export default function ReignDiary({ userId, onSignOut, user }) {
  const [entries,setEntries]         = useState([]);
  const [showNew,setShowNew]         = useState(false);
  const [detail,setDetail]           = useState(null);
  const [loaded,setLoaded]           = useState(false);
  const [freshIds,setFreshIds]       = useState(new Set());
  const [wateringMode,setWateringMode]=useState(false);
  const [showSettings,setShowSettings]=useState(false);
  const [toast,setToast]             = useState(null);
  const [night,setNight]             = useState(false);
  const [affirmation]                = useState(()=>AFFIRMATIONS[Math.floor(Math.random()*AFFIRMATIONS.length)]);
  const toastRef = useRef(null);



  // Load entries for user from Supabase
  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from('entries')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: true });
      if (data) setEntries(data.map(e => ({ ...e, lastWatered: e.last_watered })));
      setLoaded(true);
    })();
  }, [userId]);



  const showToast=(msg)=>{
    setToast(msg); clearTimeout(toastRef.current);
    toastRef.current=setTimeout(()=>setToast(null),2600);
  };



  const toggleNight=()=>{
    setNight(p=>{localStorage.setItem("reign_night",p?"0":"1");return !p;});
  };

  const handleSave = async (entry) => {
    const { data } = await supabase.from('entries').insert({
      user_id: userId,
      date: entry.date,
      mood: entry.mood,
      note: entry.note,
      image: entry.image,
      last_watered: Date.now(),
    }).select().single();
    if (data) {
      const newEntry = { ...data, lastWatered: data.last_watered };
      setEntries(prev => [...prev, newEntry]);
      setFreshIds(p => new Set([...p, data.id]));
      setTimeout(() => setFreshIds(p => { const x=new Set(p); x.delete(data.id); return x; }), 1500);
    }
    setShowNew(false);
  };

  const handleWater = useCallback(async (id) => {
    const now = Date.now();
    await supabase.from('entries').update({ last_watered: now }).eq('id', id).eq('user_id', userId);
    setEntries(prev => {
      const cur = prev.find(e => e.id === id);
      const ps = getHealthStage(cur?.lastWatered);
      const u = prev.map(e => e.id===id ? { ...e, lastWatered: now, last_watered: now } : e);
      if(ps===3) showToast("Reviving — water every day to bring it back");
      else if(ps===2) showToast("Getting better — keep watering tomorrow");
      else if(ps===1) showToast("Looking much better already");
      else showToast("Already thriving — come back tomorrow");
      return u;
    });
  }, [userId]);

  const needsWater=entries.some(e=>getHealthStage(e.lastWatered)>0);

  // ── Theme tokens ──
  const bg = night
    ? "linear-gradient(160deg,#0A0C18 0%,#0C0E1C 50%,#080A14 100%)"
    : "linear-gradient(160deg,#FDFCFA 0%,#FAF8F5 50%,#F8FAF8 100%)";
  const navBg = night ? "rgba(10,12,24,.9)" : "rgba(253,252,250,.88)";
  const navBorder = night ? "rgba(255,255,255,.06)" : "rgba(0,0,0,.05)";
  const textMain = night ? "#E8EAF0" : "#1C1A18";
  const textSub  = night ? "#4A4C60" : "#B8B4B0";
  const cardBg   = night ? "#12141E" : "white";
  const cardBorder = night ? "#1E2030" : "rgba(0,0,0,.04)";
  const groundTop  = night ? "#1A1C28" : "#F0ECE4";
  const groundMid  = night ? "#141620" : "#E8E0D4";
  const groundBot  = night ? "#0E1018" : "#DED6C8";
  const groundFace = night ? "#0A0C16" : "#CBC3B4";


  if (!loaded) return (
    <div style={{minHeight:"100vh",background:bg,display:"flex",alignItems:"center",justifyContent:"center"}}>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
      {night && <NightStars/>}
      <div style={{textAlign:"center",position:"relative",zIndex:10}}>
        <div style={{width:40,height:40,borderRadius:"50%",border:`2px solid ${night?"#2E3040":"#E0DCD8"}`,borderTopColor:night?"#6A6C80":"#B8B0A8",animation:"spin .8s linear infinite",margin:"0 auto 14px"}}/>
        <p style={{fontFamily:"system-ui,sans-serif",fontSize:13,color:textSub,letterSpacing:"0.04em"}}>Growing your garden</p>
      </div>
    </div>
  );

  return (
    <div style={{minHeight:"100vh",background:bg,fontFamily:"system-ui,-apple-system,sans-serif",overflowX:"hidden",transition:"background 0.6s ease"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;1,400;1,600&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        @keyframes fadeIn{from{opacity:0}to{opacity:1}}
        @keyframes sheetUp{from{transform:translateY(100%)}to{transform:translateY(0)}}
        @keyframes spin{to{transform:rotate(360deg)}}
        @keyframes bloomIn{0%{transform:scale(.2) translateY(18px) rotate(-8deg);opacity:0}62%{transform:scale(1.1) translateY(-4px) rotate(2deg);opacity:1}82%{transform:scale(.96) rotate(-.5deg)}100%{transform:scale(1) translateY(0) rotate(0deg);opacity:1}}
        @keyframes fadeUp{from{transform:translateY(18px);opacity:0}to{transform:translateY(0);opacity:1}}
        @keyframes floatUp{0%{opacity:1;transform:translateX(-50%) translateY(0)}100%{opacity:0;transform:translateX(-50%) translateY(-36px)}}
        @keyframes wDrop{0%{opacity:0;transform:translateY(-6px) scaleY(.8)}25%{opacity:1}100%{opacity:0;transform:translateY(42px) scaleY(1.2)}}
        @keyframes toastIn{from{opacity:0;transform:translateX(-50%) translateY(-8px)}to{opacity:1;transform:translateX(-50%) translateY(0)}}
        @keyframes spinSlow{to{transform:rotate(360deg)}}
        @keyframes wind1{0%,100%{transform:rotate(0deg)}50%{transform:rotate(1.4deg)}}
        @keyframes wind2{0%,100%{transform:rotate(0deg)}33%{transform:rotate(1.8deg)}66%{transform:rotate(-.8deg)}}
        @keyframes wind3{0%,100%{transform:rotate(0deg)}40%{transform:rotate(-1.2deg)}80%{transform:rotate(1.6deg)}}
        @keyframes starTwinkle{0%,100%{opacity:.2;transform:scale(1)}50%{opacity:.9;transform:scale(1.4)}}
        @keyframes nightFade{from{opacity:0}to{opacity:1}}
        ::-webkit-scrollbar{width:0}
        input[type='date']::-webkit-calendar-picker-indicator{opacity:.35;cursor:pointer}
      `}</style>

      {/* Night stars */}
      {night && <NightStars/>}

      {/* ── NAV ── */}
      <nav style={{position:"sticky",top:0,zIndex:200,background:navBg,backdropFilter:"blur(24px) saturate(1.8)",WebkitBackdropFilter:"blur(24px)",borderBottom:`1px solid ${navBorder}`,padding:"0 22px",height:60,display:"flex",alignItems:"center",justifyContent:"space-between",transition:"background .5s ease"}}>
        <div style={{display:"flex",alignItems:"center",gap:9}}>
          <svg width="16" height="13" viewBox="0 0 18 14" fill="none">
            <path d="M1 13 L3 5 L7 9 L9 2 L11 9 L15 5 L17 13Z" fill="none" stroke="#C8908A" strokeWidth="1.6" strokeLinejoin="round"/>
          </svg>
          <span style={{fontFamily:"'Playfair Display',Georgia,serif",fontSize:17,fontWeight:600,color:textMain,letterSpacing:"-0.01em",transition:"color .4s ease"}}>Reign</span>
        </div>

        <div style={{display:"flex",gap:8,alignItems:"center"}}>
          {entries.length>0&&(
            <button onClick={()=>setWateringMode(p=>!p)} style={{display:"flex",alignItems:"center",gap:6,padding:"7px 14px",borderRadius:100,background:wateringMode?(night?"rgba(107,188,236,.18)":"#EEF7FF"):"transparent",border:wateringMode?(night?"1.5px solid rgba(107,188,236,.4)":"1.5px solid #B8D8F0"):`1.5px solid ${night?"#2A2C3C":"#E8E4E0"}`,color:wateringMode?"#6AACE0":(night?"#5A5C70":"#9A948E"),fontFamily:"system-ui,sans-serif",fontSize:13,fontWeight:500,cursor:"pointer",transition:"all .2s ease",position:"relative"}}>
              <svg width="13" height="13" viewBox="0 0 20 20" fill="none">
                <path d="M10 2C10 2 4 8 4 13a6 6 0 0012 0C16 8 10 2 10 2Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
                <path d="M10 17v-4M7 15l3 2 3-2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Water
              {needsWater&&!wateringMode&&<div style={{position:"absolute",top:5,right:8,width:6,height:6,borderRadius:"50%",background:"#F4A860",boxShadow:"0 0 5px #F4A86088"}}/>}
            </button>
          )}

          {/* Night mode toggle */}
          <button onClick={toggleNight} style={{width:34,height:34,borderRadius:"50%",background:night?"rgba(255,255,255,.08)":"#F4F0EC",border:`1px solid ${night?"rgba(255,255,255,.1)":"transparent"}`,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",color:night?"#8A8CA0":"#9A948E",transition:"all .3s ease"}}>
            {night ? (
              /* Sun */
              <svg width="15" height="15" viewBox="0 0 20 20" fill="none">
                <circle cx="10" cy="10" r="4" stroke="currentColor" strokeWidth="1.6"/>
                <path d="M10 1v2M10 17v2M1 10h2M17 10h2M3.5 3.5l1.4 1.4M15.1 15.1l1.4 1.4M3.5 16.5l1.4-1.4M15.1 4.9l1.4-1.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            ) : (
              /* Moon */
              <svg width="14" height="14" viewBox="0 0 20 20" fill="none">
                <path d="M17 12A7 7 0 0 1 8 3a7 7 0 1 0 9 9z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
              </svg>
            )}
          </button>

          <button onClick={()=>setShowNew(true)} style={{display:"flex",alignItems:"center",gap:6,padding:"7px 16px",borderRadius:100,background:night?"rgba(255,255,255,.1)":"#1C1A18",border:night?"1px solid rgba(255,255,255,.12)":"none",color:night?"#E8EAF0":"white",cursor:"pointer",fontFamily:"system-ui,sans-serif",fontSize:13,fontWeight:500}}>
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none"><path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
            New entry
          </button>

          <button onClick={()=>setShowSettings(true)} style={{width:34,height:34,borderRadius:"50%",background:night?"rgba(255,255,255,.08)":"#F4F0EC",border:`1px solid ${night?"rgba(255,255,255,.1)":"transparent"}`,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",color:night?"#6A6C80":"#9A948E"}}>
            <svg width="15" height="15" viewBox="0 0 20 20" fill="none">
              <circle cx="10" cy="10" r="3" stroke="currentColor" strokeWidth="1.6"/>
              <path d="M10 1v2M10 17v2M1 10h2M17 10h2M3.5 3.5l1.4 1.4M15.1 15.1l1.4 1.4M3.5 16.5l1.4-1.4M15.1 4.9l1.4-1.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
            </svg>
          </button>
          <button onClick={onSignOut} style={{fontSize:13,padding:"7px 12px",borderRadius:100,background:"transparent",border:`1px solid ${night?"rgba(255,255,255,.1)":"#E8E4E0"}`,color:night?"#C8908A":"#9A948E",cursor:"pointer",fontFamily:"system-ui,sans-serif"}}>
            Sign out
          </button>
        </div>
      </nav>

      {/* Watering banner */}
      {wateringMode&&(
        <div style={{background:night?"rgba(107,188,236,.1)":"#F0F8FF",borderBottom:`1px solid ${night?"rgba(107,188,236,.15)":"#D8EDF8"}`,padding:"10px 22px",display:"flex",alignItems:"center",justifyContent:"center",gap:12,animation:"fadeIn .25s ease",position:"relative",zIndex:180}}>
          <span style={{fontSize:13,color:"#6AACE0",fontFamily:"system-ui,sans-serif"}}>Tap any flower to water it</span>
          <button onClick={()=>setWateringMode(false)} style={{background:night?"rgba(107,188,236,.15)":"white",border:"1px solid #C8DFF0",color:"#6AACE0",padding:"3px 12px",borderRadius:100,fontSize:11,fontWeight:500,cursor:"pointer",fontFamily:"system-ui,sans-serif"}}>Done</button>
        </div>
      )}

      {/* Toast */}
      {toast&&(
        <div style={{position:"fixed",top:72,left:"50%",zIndex:700,background:night?"rgba(14,16,24,.96)":"rgba(28,26,24,.92)",color:night?"#C8CAD8":"#FAF8F5",padding:"11px 22px",borderRadius:100,fontFamily:"system-ui,sans-serif",fontSize:13,boxShadow:"0 6px 28px rgba(0,0,0,.18)",animation:"toastIn .28s ease",backdropFilter:"blur(12px)",whiteSpace:"nowrap"}}>
          {toast}
        </div>
      )}

      {/* ── AFFIRMATION ── */}
      <div style={{maxWidth:640,margin:"30px auto 0",padding:"0 22px",animation:"fadeUp .5s ease both",position:"relative",zIndex:10}}>
        <div style={{background:cardBg,borderRadius:24,padding:"20px 24px",boxShadow:night?"0 1px 24px rgba(0,0,0,.25)":"0 1px 20px rgba(0,0,0,.05)",border:`1px solid ${cardBorder}`,position:"relative",overflow:"hidden",transition:"background .5s ease"}}>
          <div style={{position:"absolute",top:0,right:0,width:120,height:100,background:`radial-gradient(circle at top right,${night?"rgba(248,162,138,.06)":"#FEF0F4"},transparent)`,pointerEvents:"none"}}/>
          <p style={{fontSize:10,fontWeight:600,letterSpacing:"0.1em",color:night?"#3A3C50":"#C8A8A4",textTransform:"uppercase",marginBottom:10}}>Today's affirmation</p>
          <p style={{fontFamily:"'Playfair Display',Georgia,serif",fontSize:16,color:night?"#B8BAC8":"#2C2A28",lineHeight:1.65,letterSpacing:"-0.01em",fontStyle:"italic"}}>"{affirmation}"</p>
        </div>
      </div>

      {/* ── HERO ── */}
      <div style={{maxWidth:640,margin:"26px auto 0",padding:"0 22px",animation:"fadeUp .5s .08s ease both",position:"relative",zIndex:10}}>
        <p style={{fontSize:11,fontWeight:500,letterSpacing:"0.1em",color:night?"#3A3C50":"#C8A8A4",textTransform:"uppercase",marginBottom:10}}>Your garden</p>
        <h1 style={{fontFamily:"'Playfair Display',Georgia,serif",fontSize:"clamp(1.7rem,4.5vw,2.4rem)",fontWeight:600,color:textMain,lineHeight:1.2,letterSpacing:"-0.03em",transition:"color .4s ease"}}>
          {entries.length===0
            ?<>Every memory<br/><em style={{fontStyle:"italic",color:"#C8908A"}}>deserves to bloom.</em></>
            :<>{entries.length} {entries.length===1?"flower":"flowers"}<br/><em style={{fontStyle:"italic",color:"#C8908A"}}>growing with you.</em></>
          }
        </h1>
        {entries.length>0&&(
          <p style={{marginTop:10,fontSize:13,color:textSub,letterSpacing:"-0.01em",transition:"color .4s ease"}}>
            {wateringMode?"Tap a flower to water it":needsWater?"Some flowers are thirsty — tap Water to tend them":"All flowers are healthy today"}
          </p>
        )}
      </div>

      {/* ── 3D GARDEN ── */}
      <div style={{maxWidth:680,margin:"26px auto 0",padding:"0 18px 110px",animation:"fadeUp .5s .14s ease both",position:"relative",zIndex:10}}>
        {entries.length===0 ? (
          <div style={{border:`1.5px dashed ${night?"rgba(255,255,255,.08)":"#E8E4DE"}`,borderRadius:28,padding:"56px 24px",textAlign:"center",background:night?"rgba(255,255,255,.02)":"rgba(255,255,255,.6)"}}>
            <div style={{width:64,height:64,borderRadius:20,background:night?"rgba(255,255,255,.05)":"linear-gradient(135deg,#FEF4F0,#F5F0F8)",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 20px",border:`1px solid ${night?"rgba(255,255,255,.08)":"#EDEAE6"}`}}>
              <svg width="26" height="32" viewBox="0 0 26 36" fill="none">
                <line x1="13" y1="33" x2="13" y2="9" stroke="#8ECC94" strokeWidth="2" strokeLinecap="round"/>
                <path d="M13 20 Q7 17 6 10 Q12 9 13 17" fill="#74B87A" opacity=".65"/>
                <path d="M13 16 Q19 13 20 6 Q14 5 13 13" fill="#68A870" opacity=".55"/>
                <circle cx="13" cy="7" r="5" fill="#C8908A" opacity=".8"/>
                <circle cx="13" cy="7" r="2.8" fill="white" opacity=".4"/>
              </svg>
            </div>
            <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:19,fontWeight:600,color:textMain,letterSpacing:"-0.02em",marginBottom:10}}>Your garden is waiting</h3>
            <p style={{fontSize:14,color:textSub,lineHeight:1.65}}>Each entry you write blooms into a flower.<br/>Tap any flower to read the memory inside.</p>
            <button onClick={()=>setShowNew(true)} style={{marginTop:24,padding:"12px 28px",borderRadius:100,background:night?"rgba(255,255,255,.1)":"#1C1A18",border:night?"1px solid rgba(255,255,255,.12)":"none",color:night?"#E8EAF0":"white",fontFamily:"system-ui,sans-serif",fontSize:14,fontWeight:500,cursor:"pointer",boxShadow:night?"none":"0 4px 16px rgba(0,0,0,.12)"}}>
              Plant your first memory
            </button>
          </div>
        ) : (
          <div style={{perspective:"900px"}}>
            <div style={{height:32,background:`linear-gradient(180deg,transparent,${night?"rgba(14,16,26,.4)":"rgba(220,215,210,.15)"})`,borderRadius:"20px 20px 0 0"}}/>
            <div style={{transform:"rotateX(16deg)",transformOrigin:"top center",transformStyle:"preserve-3d",background:`linear-gradient(175deg,${groundTop} 0%,${groundMid} 45%,${groundBot} 100%)`,borderRadius:"0 0 28px 28px",padding:"28px 16px 44px",boxShadow:`0 28px 80px rgba(0,0,0,${night?.35:.1}), inset 0 1px 0 rgba(255,255,255,${night?.05:.5}), inset 0 -1px 0 rgba(0,0,0,.05)`,position:"relative",border:`1px solid ${night?"rgba(255,255,255,.06)":"rgba(200,195,185,.5)"}`,borderTop:"none",transition:"background .5s ease"}}>
              <div style={{position:"absolute",inset:0,borderRadius:"0 0 28px 28px",overflow:"hidden",pointerEvents:"none"}}>
                {[14,27,41,55,69,83].map(p=><div key={p} style={{position:"absolute",top:`${p}%`,left:0,right:0,height:1,background:`rgba(${night?"255,255,255":"180,170,158"},.08)`}}/>)}
              </div>
              <div style={{position:"absolute",top:0,left:"50%",transform:"translateX(-50%)",width:"80%",height:24,background:`radial-gradient(ellipse,rgba(255,255,255,${night?.04:.35}),transparent)`,pointerEvents:"none"}}/>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(108px,1fr))",gap:"18px 8px",position:"relative",zIndex:2}}>
                {entries.map((entry,i)=>{
                  const isFresh=freshIds.has(entry.id);
                  return (
                    <div key={entry.id} style={{animation:isFresh?"bloomIn .9s cubic-bezier(.34,1.4,.64,1) both":`fadeUp .5s ${Math.min(i*.065,.75)}s ease both`}}>
                      <FlowerPlot entry={entry} onTap={setDetail} onWater={handleWater} wateringMode={wateringMode} night={night}/>
                    </div>
                  );
                })}
              </div>
              <div style={{position:"absolute",bottom:0,left:0,right:0,height:44,background:"linear-gradient(180deg,transparent,rgba(0,0,0,.05))",borderRadius:"0 0 28px 28px",pointerEvents:"none"}}/>
            </div>
            <div style={{height:18,background:`linear-gradient(180deg,${groundFace},${night?"#080A12":"#B8B0A4"})`,borderRadius:"0 0 18px 18px",marginTop:-2,boxShadow:`0 12px 40px rgba(0,0,0,${night?.25:.08})`}}/>
          </div>
        )}
      </div>

      {/* FAB */}
      <button onClick={()=>setShowNew(true)}
        onMouseEnter={e=>{e.currentTarget.style.transform="scale(1.08) translateY(-2px)";e.currentTarget.style.boxShadow=`0 12px 32px rgba(28,26,24,${night?.4:.22})`;}}
        onMouseLeave={e=>{e.currentTarget.style.transform="scale(1)";e.currentTarget.style.boxShadow=`0 6px 22px rgba(28,26,24,${night?.3:.14})`;}}
        style={{position:"fixed",bottom:32,right:24,zIndex:200,width:54,height:54,borderRadius:"50%",background:night?"rgba(255,255,255,.12)":"#1C1A18",border:night?"1px solid rgba(255,255,255,.15)":"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:`0 6px 22px rgba(28,26,24,${night?.3:.14})`,transition:"transform .22s ease,box-shadow .22s ease,background .4s ease"}}>
        <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
          <path d="M10 3v14M3 10h14" stroke={night?"#E8EAF0":"white"} strokeWidth="2.2" strokeLinecap="round"/>
        </svg>
      </button>

      {showNew&&<NewEntrySheet onSave={handleSave} onClose={()=>setShowNew(false)} night={night}/>}
      {detail&&<EntryDetail entry={detail} onClose={()=>setDetail(null)} night={night}/>}
      {showSettings && <SettingsPage entries={entries} onClose={()=>setShowSettings(false)} night={night} onSignOut={onSignOut} />}
    </div>
  );
}