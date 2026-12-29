/* VMC Card — heat recovery ventilation (MVHR / VMC) for Home Assistant.
 * Made for Prana recuperators (official Prana integration) but works with any unit: every reading is optional.
 * Styles: futuristic, industrial, sport, retro. */
const VMC_VERSION = "0.1.3";
(()=>{ if(!document.getElementById('hac-font-2')){ const l=document.createElement('link'); l.id='hac-font-2'; l.rel='stylesheet'; l.href='https://fonts.googleapis.com/css2?family=Orbitron:wght@500;700;900&family=Rajdhani:wght@500;700&family=Righteous&display=swap'; document.head.appendChild(l); } })();

const VMC_T = {
  it:{on:'In funzione',off:'Spenta',un:'Non disponibile',outdoor:'Aria esterna',supply:'Immessa',extract:'Ripresa',exhaust:'Espulsa',
    sfan:'Immissione',efan:'Estrazione',hum:'Umidità',pres:'Pressione',co2:'CO₂',voc:'VOC',pm:'PM2.5',eff:'Recupero',today:'Oggi',
    speed:'Velocità',pw_on:'Accendi',pw_off:'Spegni',sure:'Tocca di nuovo per confermare',q:['Aria ottima','Aria discreta','Aria scarsa','Aria pessima'],
    qs:['Ottima','Discreta','Scarsa','Pessima'],ext:'Esterno',int:'Interno',modes:'Modalità',err:'Comando non riuscito'},
  en:{on:'Running',off:'Off',un:'Unavailable',outdoor:'Outdoor air',supply:'Supply',extract:'Extract',exhaust:'Exhaust',
    sfan:'Supply fan',efan:'Extract fan',hum:'Humidity',pres:'Pressure',co2:'CO₂',voc:'VOC',pm:'PM2.5',eff:'Recovery',today:'Today',
    speed:'Speed',pw_on:'Turn on',pw_off:'Turn off',sure:'Tap again to confirm',q:['Excellent air','Fair air','Poor air','Bad air'],
    qs:['Excellent','Fair','Poor','Bad'],ext:'Outside',int:'Inside',modes:'Modes',err:'Command failed'}
};
const VMC_RIV = (c,i,o)=>['8px 8px','calc(100% - 8px) 8px','8px calc(100% - 8px)','calc(100% - 8px) calc(100% - 8px)'].map(p=>`radial-gradient(circle at ${p},${c} 0 ${i}px,#2a2b2e ${i+.6}px ${o}px,transparent ${o+.5}px)`).join(',');
const VMC_S = {
  futuristic:{f:'Orbitron,"Segoe UI",sans-serif',n:'Orbitron,"Segoe UI",monospace',t:'Rajdhani,"Segoe UI",sans-serif',tx:'#dff8ff',dim:'#86aec4',acc:'#00E5FF',acc2:'#C77DFF',fr:'#00E5FF',
    q:['#3DFFA8','#FFE14D','#FF9A3D','#FF4D6D'],
    bg:'radial-gradient(120% 90% at 0% 0%,#00E5FF22 0%,transparent 55%),radial-gradient(90% 80% at 100% 100%,#C77DFF1c 0%,transparent 60%),linear-gradient(160deg,#060d1f,#0a1530 60%,#050a18)',
    deco:'repeating-linear-gradient(0deg,#ffffff06 0 1px,transparent 1px 18px),repeating-linear-gradient(90deg,#ffffff06 0 1px,transparent 1px 18px)',
    bd:'1px solid #00E5FF66',r:'18px',sh:'0 0 14px #00E5FF2a'},
  industrial:{f:'"Arial Black","Arial Bold",Arial,sans-serif',n:'"Courier New",Courier,monospace',t:'Arial,sans-serif',tx:'#f3e7c4',dim:'#c2b48e',acc:'#E0A800',acc2:'#c0161c',fr:'#9fd0ff',
    q:['#5fc463','#E0A800','#ff8a1f','#ff3b30'],
    bg:'linear-gradient(160deg,#4a4d52,#2c2e32 60%,#1f2023)',
    deco:VMC_RIV('#9a9ea6',3,4.5)+',repeating-linear-gradient(90deg,#ffffff05 0 2px,transparent 2px 6px)',
    bd:'3px solid #6b6e74',r:'10px',sh:'0 4px 16px #0009'},
  sport:{f:'Rajdhani,"Segoe UI",sans-serif',n:'Orbitron,"Segoe UI",monospace',t:'Rajdhani,"Segoe UI",sans-serif',tx:'#ffffff',dim:'#a8a8a8',acc:'#FF2A2A',acc2:'#FF6A00',fr:'#4DB8FF',
    q:['#22DD5F','#FFD22A','#FF6A00','#FF2A2A'],
    bg:'linear-gradient(135deg,#151515,#0a0a0a)',
    deco:'repeating-linear-gradient(45deg,#ffffff07 0 4px,transparent 4px 8px),repeating-linear-gradient(-45deg,#00000040 0 4px,transparent 4px 8px),linear-gradient(180deg,transparent 0 calc(100% - 16px),#FF2A2A calc(100% - 16px) calc(100% - 12px),transparent calc(100% - 12px) calc(100% - 8px),#FF6A00 calc(100% - 8px) calc(100% - 5px),transparent calc(100% - 5px))',
    bd:'1px solid #FF2A2A88',r:'14px',sh:'0 0 14px #FF2A2A2a'},
  retro:{f:'Righteous,"Trebuchet MS",sans-serif',n:'Righteous,"Trebuchet MS",sans-serif',t:'Righteous,"Trebuchet MS",sans-serif',tx:'#3d2b1f',dim:'#7a6450',acc:'#2a9d8f',acc2:'#e76f51',fr:'#3d7ea6',
    q:['#2a9d8f','#d4962a','#e76f51','#c0392b'],
    bg:'linear-gradient(170deg,#f3e9d2,#e6d9bb)',deco:'radial-gradient(130% 70% at 50% -10%,#ffffff80,transparent 60%)',
    bd:'3px solid #c9ccd1',r:'22px',sh:'0 10px 26px #0000004d,inset 0 0 0 1px #ffffffb0'}
};
const VMC_I = {
  pw:'<path d="M12 3v8M6.6 6.6a7.5 7.5 0 1 0 10.8 0" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>',
  auto:'<path d="M5 20 12 4l7 16M8 14h8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',
  night:'<path d="M15 3a8.5 8.5 0 1 0 6 13.5A7 7 0 0 1 15 3z" fill="currentColor"/>',
  boost:'<path d="M4 6l7 6-7 6M12 6l7 6-7 6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',
  winter:'<path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 3.5l3 2.5 3-2.5M9 20.5l3-2.5 3 2.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  heat:'<path d="M7 21c-2-3 2-5 0-8.5S9 7 7 3.5M12 21c-2-3 2-5 0-8.5S14 7 12 3.5M17 21c-2-3 2-5 0-8.5S19 7 17 3.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
  eco:'<path d="M5 19C5 9 11 5 20 4c0 9-4 15-13 15M5 19l7-7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
  fan:'<path d="M12 12c0-4 1-8 4-8s3 4-4 8m0 0c4 0 8 1 8 4s-4 3-8-4m0 0c0 4-1 8-4 8s-3-4 4-8m0 0c-4 0-8-1-8-4s4-3 8 4" fill="currentColor"/>',
  dot:'<circle cx="12" cy="12" r="5" fill="currentColor"/>'
};
const vmcIco = n=>{ n=String(n||'').toLowerCase();
  return /auto/.test(n)?'auto':/night|notte|sleep|silen|quiet/.test(n)?'night':/boost|max|turbo|party/.test(n)?'boost':/winter|invern|frost|gelo|defrost/.test(n)?'winter':/heat|riscald|warm|calor/.test(n)?'heat':/eco|away|assen/.test(n)?'eco':/bound|vent|fan/.test(n)?'fan':'dot'; };
const vmcEsc = s=>String(s==null?'':s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const vmcOwn = (o,k)=>typeof k==='string'&&Object.prototype.hasOwnProperty.call(o,k)?o[k]:null; // config keys -> only real table entries
const vmcCl = (v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const VMC_BAD = ['unavailable','unknown','','none'];

/* Duct geometry (viewBox 360 x 150): supply = outdoor (top-left) -> room (bottom-right); extract = room (top-right) -> outside (bottom-left) */
const VMC_PS = 'M6 30H116L244 120H354', VMC_PE = 'M354 30H244L116 120H6';

const VMC_ART = {
futuristic:(d)=>`
<defs><clipPath id="vx"><path d="M180 30 225 75 180 120 135 75Z"/></clipPath></defs>
<path class="du" d="${VMC_PS}" stroke="#00E5FF" stroke-opacity=".13" stroke-width="12"/>
<path class="du" d="${VMC_PE}" stroke="${d.qc}" stroke-opacity=".13" stroke-width="12"/>
<path class="du" d="${VMC_PS}" stroke="#00E5FF" stroke-opacity=".45" stroke-width="1"/>
<path class="du" d="${VMC_PE}" stroke="${d.qc}" stroke-opacity=".45" stroke-width="1"/>
<path class="fl fs" d="${VMC_PS}" stroke="#00E5FF" stroke-width="3" stroke-dasharray="7 9"/>
<path class="fl fe" d="${VMC_PE}" stroke="${d.qc}" stroke-width="3" stroke-dasharray="7 9"/>
<path d="M180 30 225 75 180 120 135 75Z" fill="#071733" stroke="#00E5FF" stroke-width="1.6" style="filter:drop-shadow(0 0 6px #00E5FF)"/>
<g clip-path="url(#vx)" stroke-width=".8">${[...Array(11)].map((_,i)=>`<path d="M${120+i*10} 30l60 60" stroke="#00E5FF66"/><path d="M${240-i*10} 30l-60 60" stroke="#C77DFF66"/><path d="M${120+i*10} 60l60 60" stroke="#00E5FF44"/><path d="M${240-i*10} 60l-60 60" stroke="#C77DFF44"/>`).join('')}</g>
<path d="M180 44 211 75 180 106 149 75Z" fill="none" stroke="#C77DFF" stroke-width=".8" stroke-dasharray="2 3"/>
<circle cx="180" cy="75" r="3" fill="#C77DFF" style="filter:drop-shadow(0 0 4px #C77DFF)"/>
${[[296,120,'fs','#00E5FF'],[64,120,'fe',d.qc]].map(([x,y,k,c])=>`<circle cx="${x}" cy="${y}" r="15" fill="#06102a" stroke="${c}" stroke-width="1.4" style="filter:drop-shadow(0 0 4px ${c})"/>
<g class="rot r${k}" style="transform-origin:${x}px ${y}px">${[0,120,240].map(a=>`<path d="M${x} ${y}c-2-6 1-11 6-11 0 5-2 9-6 11z" fill="${c}" transform="rotate(${a} ${x} ${y})"/>`).join('')}</g><circle cx="${x}" cy="${y}" r="2.2" fill="#dff8ff"/>`).join('')}
<path d="M347 113l8 7-8 7M13 113l-8 7 8 7" fill="none" stroke="#dff8ff" stroke-opacity=".6" stroke-width="1.4"/>`,

industrial:(d)=>`
<path class="du" d="${VMC_PS}" stroke="#1a1b1d" stroke-width="19" stroke-linejoin="round"/><path class="du" d="${VMC_PE}" stroke="#1a1b1d" stroke-width="19" stroke-linejoin="round"/>
<path class="du" d="${VMC_PS}" stroke="url(#vst)" stroke-width="15" stroke-linejoin="round"/><path class="du" d="${VMC_PE}" stroke="url(#vst)" stroke-width="15" stroke-linejoin="round"/>
<path class="fl fs" d="${VMC_PS}" stroke="${d.fr}" stroke-width="4" stroke-dasharray="10 6" stroke-linejoin="round"/>
<path class="fl fe" d="${VMC_PE}" stroke="${d.qc}" stroke-width="4" stroke-dasharray="10 6" stroke-linejoin="round"/>
${[[40,30],[320,30],[40,120],[320,120]].map(([x,y])=>`<rect x="${x-3}" y="${y-11}" width="6" height="22" rx="1" fill="#b88a2a" stroke="#3d2c06" stroke-width=".8"/>`).join('')}
<rect x="141" y="36" width="78" height="78" rx="4" transform="rotate(45 180 75)" fill="#232427" stroke="#E0A800" stroke-width="3"/>
<g stroke="#5a5d63" stroke-width="2">${[150,160,170,180,190,200,210].map(x=>{ const hh=38-Math.abs(x-180); return `<path d="M${x} ${75-hh}v${2*hh}"/>`; }).join('')}</g>
${[[180,36],[219,75],[180,114],[141,75]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.6" fill="#d9c27a" stroke="#3d2c06" stroke-width=".8"/>`).join('')}
<rect x="164" y="68" width="32" height="14" rx="1.5" fill="#E0A800" stroke="#111"/><text x="180" y="78.5" text-anchor="middle" font-family="Arial Black,Arial" font-size="8" fill="#111">HRV</text>
${[[296,120,'fs'],[64,120,'fe']].map(([x,y,k])=>`<circle cx="${x}" cy="${y}" r="17" fill="url(#vbr)" stroke="#3d2c06" stroke-width="1.2"/><circle cx="${x}" cy="${y}" r="13" fill="#141517"/>
<g class="rot r${k}" style="transform-origin:${x}px ${y}px">${[0,90,180,270].map(a=>`<path d="M${x} ${y}l-3-11h6z" fill="#8d9199" transform="rotate(${a} ${x} ${y})"/>`).join('')}</g><circle cx="${x}" cy="${y}" r="3" fill="#E0A800" stroke="#111" stroke-width=".8"/>`).join('')}`,

sport:(d)=>`
<path class="du" d="${VMC_PS}" stroke="#2c2c2c" stroke-width="17" stroke-linejoin="bevel"/><path class="du" d="${VMC_PE}" stroke="#2c2c2c" stroke-width="17" stroke-linejoin="bevel"/>
<path class="du" d="${VMC_PS}" stroke="url(#vcf)" stroke-width="14" stroke-linejoin="bevel"/><path class="du" d="${VMC_PE}" stroke="url(#vcf)" stroke-width="14" stroke-linejoin="bevel"/>
<path class="fl fs" d="${VMC_PS}" stroke="${d.fr}" stroke-width="7" stroke-dasharray="4 10" stroke-linejoin="bevel"/>
<path class="fl fe" d="${VMC_PE}" stroke="${d.qc}" stroke-width="7" stroke-dasharray="4 10" stroke-linejoin="bevel"/>
<path d="M156 34h48l26 41-26 41h-48l-26-41z" fill="#141414" stroke="url(#vrd)" stroke-width="4"/>
<g stroke="#FF2A2A" stroke-opacity=".55" stroke-width="2.2">${[...Array(7)].map((_,i)=>`<path d="M${150+i*10} 52l-8 46"/>`).join('')}</g>
<path d="M156 34h48l26 41-26 41h-48l-26-41z" fill="none" stroke="#000" stroke-opacity=".35" stroke-width="1"/>
<text x="180" y="79" text-anchor="middle" font-family="Orbitron,sans-serif" font-weight="900" font-style="italic" font-size="10" fill="#fff" letter-spacing="1">HRV</text>
${[[296,120,'fs'],[64,120,'fe']].map(([x,y,k])=>`<circle cx="${x}" cy="${y}" r="17" fill="#0d0d0d" stroke="url(#vrd)" stroke-width="3"/>
<g class="rot r${k}" style="transform-origin:${x}px ${y}px">${[0,45,90,135,180,225,270,315].map(a=>`<path d="M${x} ${y-4}q5-5 3-10l-3 0q0 5 0 10z" fill="#d8d8d8" transform="rotate(${a} ${x} ${y})"/>`).join('')}</g><circle cx="${x}" cy="${y}" r="4" fill="#FF2A2A"/>`).join('')}`,

retro:(d)=>`
<path class="du" d="${VMC_PS}" stroke="#8e939b" stroke-width="17" stroke-linejoin="round" stroke-linecap="round"/><path class="du" d="${VMC_PE}" stroke="#8e939b" stroke-width="17" stroke-linejoin="round" stroke-linecap="round"/>
<path class="du" d="${VMC_PS}" stroke="#dfe2e6" stroke-width="14" stroke-linejoin="round" stroke-linecap="round"/><path class="du" d="${VMC_PE}" stroke="#dfe2e6" stroke-width="14" stroke-linejoin="round" stroke-linecap="round"/>
<path class="du" d="${VMC_PS}" stroke="#fff" stroke-opacity=".8" stroke-width="3" transform="translate(0 -3.5)" stroke-linejoin="round"/><path class="du" d="${VMC_PE}" stroke="#fff" stroke-opacity=".8" stroke-width="3" transform="translate(0 -3.5)" stroke-linejoin="round"/>
<path class="fl fs" d="${VMC_PS}" stroke="${d.fr}" stroke-width="6" stroke-dasharray=".1 16" stroke-linecap="round" stroke-linejoin="round"/>
<path class="fl fe" d="${VMC_PE}" stroke="${d.qc}" stroke-width="6" stroke-dasharray=".1 16" stroke-linecap="round" stroke-linejoin="round"/>
<rect x="138" y="33" width="84" height="84" rx="16" transform="rotate(45 180 75)" fill="#c9ccd1"/>
<rect x="142" y="37" width="76" height="76" rx="13" transform="rotate(45 180 75)" fill="#fbf4e2" stroke="#fff" stroke-width="1.5"/>
<g stroke="#2a9d8f" stroke-width="3" stroke-linecap="round">${[-24,-12,0,12,24].map(o=>{ const w=40-Math.abs(o)*1.1; return `<path d="M${180-w/2} ${75+o}h${w}"/>`; }).join('')}</g>
<circle cx="180" cy="40" r="4" fill="#e76f51"/>
${[[296,120,'fs'],[64,120,'fe']].map(([x,y,k])=>`<circle cx="${x}" cy="${y}" r="18" fill="url(#vch)"/><circle cx="${x}" cy="${y}" r="14.5" fill="#3d2b1f"/>
<g class="rot r${k}" style="transform-origin:${x}px ${y}px">${[0,90,180,270].map(a=>`<ellipse cx="${x}" cy="${y-7}" rx="3.6" ry="6.5" fill="#f3e9d2" transform="rotate(${a} ${x} ${y})"/>`).join('')}</g><circle cx="${x}" cy="${y}" r="3.4" fill="#e76f51" stroke="#fff" stroke-width="1"/>`).join('')}`
};
const VMC_DEFS = {
  futuristic:'',
  industrial:'<linearGradient id="vst" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a9ea6"/><stop offset=".5" stop-color="#5d6066"/><stop offset="1" stop-color="#3a3c40"/></linearGradient><linearGradient id="vbr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbe7a1"/><stop offset=".45" stop-color="#c9a03c"/><stop offset="1" stop-color="#6e5214"/></linearGradient>',
  sport:'<pattern id="vcf" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#161616"/><path d="M0 0h3v3H0zM3 3h3v3H3z" fill="#222"/></pattern><linearGradient id="vrd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FF2A2A"/><stop offset="1" stop-color="#FF6A00"/></linearGradient>',
  retro:'<radialGradient id="vch" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#c9ccd1"/><stop offset="1" stop-color="#7d838b"/></radialGradient>'
};

const VMC_CSS = {
futuristic:`
ha-card::after{content:'';position:absolute;left:0;right:0;height:40%;top:-40%;background:linear-gradient(180deg,transparent,#00E5FF10,transparent);animation:vscan 6s linear infinite;pointer-events:none}
@keyframes vscan{to{top:110%}}
.nm{color:#00E5FF;text-shadow:0 0 10px #00E5FF88;letter-spacing:2.5px;text-transform:uppercase;font-size:16px}
.ss{font:500 14px var(--t);color:#9fc6d8}
.bn{height:1px;background:linear-gradient(90deg,transparent,#00E5FF 20%,#C77DFF 80%,transparent);box-shadow:0 0 8px #00E5FF}
.qb{font:700 10px/1 var(--n);letter-spacing:1.4px;text-transform:uppercase;color:var(--q);border:1px solid var(--q);background:color-mix(in srgb,var(--q) 14%,transparent);padding:6px 11px;border-radius:20px;box-shadow:0 0 10px color-mix(in srgb,var(--q) 45%,transparent);text-shadow:0 0 6px var(--q)}
.lb .k{font:700 9px var(--n);letter-spacing:1.6px;color:#86aec4}
.lb .v{color:#f2fdff;text-shadow:0 0 10px #00E5FF99}
.lb .f{font:500 13px var(--t);color:#9fc6d8}
.tl{background:linear-gradient(160deg,#0d1f40cc,#08132bcc);border:1px solid #00E5FF3a;border-radius:10px;box-shadow:inset 0 0 14px #00E5FF12}
.tl .k{font:700 8.5px var(--n);letter-spacing:1.4px}
.tl .v{text-shadow:0 0 8px var(--c,#00E5FF)}
.btn{background:linear-gradient(160deg,#0d2448,#081530);border:1px solid #00E5FF77;border-radius:10px;color:#bff6ff;box-shadow:inset 0 0 12px #00E5FF22}
.btn.act{background:linear-gradient(160deg,#00E5FF33,#C77DFF33);border-color:#00E5FF;color:#fff;box-shadow:0 0 12px #00E5FF77,inset 0 0 10px #00E5FF44;text-shadow:0 0 6px #00E5FF}
.btn.arm,.cf{border-color:#FFE14D;color:#FFE14D;box-shadow:0 0 12px #FFE14D66}
.sb{height:8px;border-radius:4px;background:#0b1a36;border:1px solid #00E5FF33}
.sb i{background:linear-gradient(90deg,#00E5FF,#C77DFF);box-shadow:0 0 8px #00E5FF;border-radius:4px}
.sv{color:#f2fdff;text-shadow:0 0 10px #00E5FF}
.cf{background:#1d1a06cc;border:1px solid #FFE14D;border-radius:8px}`,
industrial:`
ha-card{padding:18px 18px 20px}
.nm{display:inline-block;background:linear-gradient(#f3d77f,#b88a2a);color:#1a1a1a;padding:5px 14px;border:1px solid #111;border-radius:3px;box-shadow:inset 0 1px 0 #fff9,inset 0 -2px 0 #0003,0 2px 0 #000a;font-size:14px;letter-spacing:2px;text-transform:uppercase;text-shadow:0 1px 0 #fff6;max-width:100%;box-sizing:border-box}
.ss{font:700 13px var(--n);color:#d2c6a2;margin-top:7px}
.bn{height:8px;border-radius:2px;background:linear-gradient(#111,#2a2b2e);box-shadow:inset 0 1px 2px #000,0 1px 0 #ffffff14}
.bn.al{background:repeating-linear-gradient(-45deg,#E0A800 0 7px,#111 7px 14px);box-shadow:inset 0 0 0 1px #000,0 1px 0 #ffffff14;background-size:20px 100%;animation:vhz 1.2s linear infinite}
@keyframes vhz{to{background-position:20px 0}}
.qb{font:900 10px/1 "Arial Black",Arial,sans-serif;letter-spacing:1px;text-transform:uppercase;color:#fff;background:linear-gradient(color-mix(in srgb,var(--q) 80%,#fff),var(--q) 45%,color-mix(in srgb,var(--q) 70%,#000));padding:7px 9px;border:1px solid #111;border-radius:2px;box-shadow:inset 0 1px 0 #ffffff55,0 2px 0 #000a;text-shadow:0 1px 0 #0009}
.art{background:#1b1c1f;border:1px solid #0b0b0c;border-radius:5px;box-shadow:inset 0 2px 8px #000d,0 1px 0 #ffffff1c;padding:10px 10px 8px}
.lb .k{font:900 9px "Arial Black",Arial,sans-serif;letter-spacing:1px;color:#E0A800}
.lb .v{font:700 20px/1.1 var(--n);color:#ffb000;text-shadow:0 0 6px #ffb00070}
.lb .f{font:700 12px var(--n);color:#d2c6a2}
.tl{background:repeating-linear-gradient(90deg,#ffffff06 0 2px,transparent 2px 5px),linear-gradient(165deg,#65686e,#46494e 55%,#36383c);border:1px solid #18191b;border-radius:4px;box-shadow:inset 0 1px 0 #ffffff30,0 3px 7px #000a}
.tl .k{color:#E0A800;font-size:9px;letter-spacing:1px}
.tl .v{font:700 18px/1.15 var(--n);color:var(--c,#ffb000);background:#111;border-radius:2px;padding:2px 5px;margin-top:3px;box-shadow:inset 0 2px 4px #000;display:inline-block}
.btn{background:linear-gradient(#f3d77f,#c9a03c 50%,#8a6a1f);color:#1a1a1a;border:1px solid #111;border-radius:4px;box-shadow:inset 0 1px 0 #fffa,inset 0 -2px 0 #0004,0 3px 0 #000b;font-family:"Arial Black",Arial,sans-serif;text-shadow:0 1px 0 #fff6}
.btn.act{background:linear-gradient(#ff5a5f,#c0161c 55%,#7d0b0f);color:#fff;text-shadow:0 1px 0 #000a;box-shadow:inset 0 2px 4px #0008,0 1px 0 #000b;transform:translateY(2px)}
.btn.arm{background:repeating-linear-gradient(-45deg,#E0A800 0 6px,#111 6px 12px);color:#fff;text-shadow:0 0 3px #000,0 0 3px #000}
.sb{height:12px;background:#111;border:1px solid #000;border-radius:2px;box-shadow:inset 0 2px 4px #000}
.sb i{background:repeating-linear-gradient(90deg,#ffb000 0 6px,#5a4500 6px 8px);box-shadow:0 0 6px #ffb00088}
.sv{font-family:var(--n);font-weight:700;color:#ffb000;background:#111;padding:3px 7px;border-radius:2px;box-shadow:inset 0 2px 4px #000}
.cf{background:#111;border:2px solid #E0A800;color:#E0A800;border-radius:3px;font-family:"Arial Black",Arial,sans-serif}`,
sport:`
ha-card{padding:16px 16px 28px}
.nm{font-weight:700;font-style:italic;font-size:23px;letter-spacing:1.5px;text-transform:uppercase;display:flex;align-items:center;gap:8px}
.nm::before{content:'';width:22px;height:18px;flex:none;background:linear-gradient(90deg,#FF2A2A 0 5px,transparent 5px 8px,#FF6A00 8px 13px,transparent 13px);transform:skewX(-18deg)}
.ss{font-weight:700;font-size:14px;color:#bdbdbd;letter-spacing:1px;text-transform:uppercase}
.bn{height:4px;background:linear-gradient(90deg,#FF2A2A,#FF6A00 var(--sp,0%),#ffffff26 calc(var(--sp,0%) + .4%),#ffffff08);transform:skewX(-30deg)}
.qb{font:700 13px/1 var(--f);letter-spacing:1.2px;text-transform:uppercase;color:#fff;background:linear-gradient(135deg,var(--q),color-mix(in srgb,var(--q) 55%,#000));padding:6px 11px 5px;transform:skewX(-12deg);border-radius:2px;box-shadow:0 0 12px color-mix(in srgb,var(--q) 50%,transparent)}
.lb .k{font-weight:700;font-size:12px;letter-spacing:1.4px;color:#9a9a9a}
.lb .v{font:italic 900 19px/1.1 var(--n)}
.lb .f{font-weight:700;font-size:13px;color:#d0d0d0}
.tl{background:linear-gradient(135deg,#222,#121212);border-left:3px solid var(--c,#FF2A2A);transform:skewX(-8deg);box-shadow:0 2px 6px #0009}
.tl>*{transform:skewX(8deg)}
.tl .k{font-weight:700;font-size:12px;letter-spacing:1.2px;color:#9a9a9a}
.tl .v{font-style:italic;font-weight:900;color:var(--c,#fff)}
.btn{background:linear-gradient(135deg,#262626,#121212);color:#fff;border:1px solid #3a3a3a;transform:skewX(-14deg);border-radius:3px;font-weight:700;letter-spacing:1px}
.btn>*{transform:skewX(14deg)}
.btn.act{background:linear-gradient(135deg,#FF2A2A,#FF6A00);border-color:#FF6A00;box-shadow:0 0 14px #FF2A2A88}
.btn.arm{background:#fff;color:#FF2A2A;border-color:#fff}
.sb{height:10px;background:#252525;transform:skewX(-20deg);border:1px solid #3a3a3a}
.sb i{background:linear-gradient(90deg,#FF2A2A,#FF6A00);box-shadow:0 0 10px #FF2A2A99}
.sv{font:italic 900 22px var(--n)}
.cf{background:#FF2A2A;color:#fff;transform:skewX(-10deg);font-weight:700;letter-spacing:1px}`,
retro:`
ha-card{padding:18px}
.nm{font-size:23px;letter-spacing:.5px}
.ss{font-size:14px;color:#7a6450}
.bn{height:7px;border-radius:4px;overflow:hidden;background:linear-gradient(#fff,#dfe2e6 35%,#9ea3aa 55%,#c9ccd1 75%,#f4f5f7);box-shadow:0 1px 2px #3d2b1f40}
.bn::after{content:'';position:absolute;top:0;bottom:0;width:70px;left:-70px;background:linear-gradient(90deg,transparent,#fff,transparent);animation:vgl 7s ease-in-out infinite}
@keyframes vgl{55%,100%{left:100%}}
.qd{width:84px;height:54px;flex:none;filter:drop-shadow(0 1px 2px #3d2b1f55)}
.art{background:linear-gradient(170deg,#fffaf0,#f3e8cf);border:2px solid #c9ccd1;border-radius:18px;box-shadow:inset 0 1px 0 #fff,inset 0 -3px 6px #3d2b1f12,0 3px 8px #3d2b1f2e;padding:10px 12px 8px}
.lb .k{font-size:11px;letter-spacing:.8px;color:#2a9d8f}
.lb .v{font-size:21px;line-height:1.1}
.lb .f{font-size:12.5px;color:#7a6450}
.tl{background:linear-gradient(#fffaf0,#f6edd6);border:2px solid #c9ccd1;border-radius:14px;box-shadow:inset 0 1px 0 #fff,0 2px 5px #3d2b1f26}
.tl .k{color:#2a9d8f;font-size:10.5px;letter-spacing:.8px}
.tl .v{font-size:19px;color:var(--c,#3d2b1f)}
.btn{background:radial-gradient(circle at 35% 30%,#6b4c37,#3d2b1f 60%,#24170f);color:#f3e9d2;border:2px solid #c9ccd1;border-radius:22px;box-shadow:0 2px 4px #3d2b1f66,inset 0 1px 0 #ffffff33}
.btn.act{background:radial-gradient(circle at 35% 30%,#4fc1b3,#2a9d8f 60%,#1d6f65);color:#fff}
.btn.arm{background:radial-gradient(circle at 35% 30%,#f59a80,#e76f51 60%,#b04a30);color:#fff}
.btn.rd{width:40px;height:40px;padding:0;border-radius:50%;justify-content:center}
.kn{width:64px;height:64px;flex:none;filter:drop-shadow(0 2px 3px #3d2b1f66)}
.sv{font-size:21px}
.cf{background:#e76f51;color:#fffaf0;border-radius:14px;box-shadow:inset 0 1px 0 #ffffff60}`
};

class VmcCard extends HTMLElement {
  static getStubConfig(h){
    const s=(h&&h.states)||{}, ids=Object.keys(s), f=ids.find(k=>k.startsWith('fan.'))||'fan.vmc';
    const t=ids.find(k=>k.startsWith('sensor.')&&/outside_temp|esterna|outdoor/.test(k));
    return t?{entity:f,outdoor_temperature:t}:{entity:f};
  }
  setConfig(c){
    if(!c||!(c.entity||c.supply_fan||c.extract_fan)) throw new Error('entity (the fan.* or climate.* of the ventilation unit) is required; supply_fan / extract_fan can replace it');
    if(!this.c||this.c.energy!==c.energy){ this._td=null; this._tf=0; }
    const m=Array.isArray(c.modes)?c.modes:c.modes?[c.modes]:[];
    this.c=Object.assign({style:'futuristic',lang:'it'},c,{modes:m.map(x=>typeof x==='string'?{entity:x}:x).filter(x=>x&&x.entity)});
    if(!this.shadowRoot){ this.attachShadow({mode:'open'});
      this.shadowRoot.addEventListener('click',e=>this._click(e));
      this.shadowRoot.addEventListener('keydown',e=>{ if((e.key==='Enter'||e.key===' ')&&e.target.closest&&e.target.closest('[data-e]')){ e.preventDefault(); this._click(e); } });
    }
    this._k=null; if(this._h) this._render();
  }
  getCardSize(){ return 7; }
  getGridOptions(){ return {columns:12,rows:'auto'}; }
  disconnectedCallback(){ clearTimeout(this._at); clearTimeout(this._et); this._at=this._et=null; this._arm=null; this._err=null; }
  set hass(h){
    this._h=h; const c=this.c; if(!c) return;
    if(c.energy&&Date.now()-(this._tf||0)>3e5){ this._tf=Date.now(); this._today(); }
    this._render();
  }

  /* ---- readings ---- */
  _s(id){ return id&&this._h.states[id]||null; }
  _ok(id){ const s=this._s(id); return !!s&&!VMC_BAD.includes(String(s.state).toLowerCase()); }
  _num(id){ const s=this._s(id), v=s?parseFloat(s.state):NaN; return isFinite(v)?v:null; }
  _u(id){ const s=this._s(id); return s&&s.attributes&&s.attributes.unit_of_measurement||''; }
  _pr(){ const p=this.c.price; if(p==null||p==='') return null; const n=Number(p); return isNaN(n)?this._num(p):n; }
  async _today(){
    let v=null;
    try{ const r=await this._h.callWS({type:'recorder/statistic_during_period',statistic_id:this.c.energy,calendar:{period:'day'},types:['change']});
      if(r&&r.change!=null&&isFinite(r.change)) { const u=this._u(this.c.energy); v=Number(r.change)*(u==='Wh'?1e-3:u==='MWh'?1e3:1); } }catch(e){}
    this._td=v; this._render();
  }
  /* fan-like reading of one entity: on, percentage, level text */
  _fan(id){
    const s=this._s(id); if(!s) return null;
    const a=s.attributes||{}, st=String(s.state).toLowerCase(), dom=String(id).split('.')[0];
    if(VMC_BAD.includes(st)) return {id,dom,un:1,on:0,p:0,a};
    if(dom==='climate'){
      const fm=Array.isArray(a.fan_modes)?a.fan_modes:[], i=fm.indexOf(a.fan_mode), on=st!=='off';
      const p=on?(fm.length>1&&i>=0?Math.round((i+1)/fm.length*100):100):0;
      return {id,dom,on,p,a,fm,fi:i,lv:a.fan_mode!=null?String(a.fan_mode):null};
    }
    if(dom==='fan'){
      const on=st==='on', p=on?(a.percentage!=null&&isFinite(a.percentage)?Number(a.percentage):100):0;
      const step=Number(a.percentage_step)>0?Number(a.percentage_step):null, n=step?Math.round(100/step):0;
      return {id,dom,on,p,a,step,n,pc:a.percentage!=null||(a.supported_features&1)};
    }
    const v=parseFloat(s.state); if(isFinite(v)) return {id,dom,on:v>0,p:vmcCl(v,0,100),a,ro:1};
    return {id,dom,on:st==='on',p:st==='on'?100:0,a,ro:1};
  }
  /* air quality level 0..3 from one sensor */
  _lvl(kind,id){
    const v=this._num(id); if(v==null) return null; const u=this._u(id).toLowerCase();
    const th=kind==='co2'?[800,1200,1600]:kind==='pm'?[12,35,55]:u==='ppb'?[220,660,2200]:u==='ppm'?[.22,.66,2.2]:u.includes('mg')?[.3,1,3]:/[µμu]g/.test(u)?[300,1000,3000]:[150,250,400];
    return v<th[0]?0:v<th[1]?1:v<th[2]?2:3;
  }

  /* ---- actions ---- */
  _more(id){ if(!id) return; const ev=new Event('hass-more-info',{bubbles:true,composed:true}); ev.detail={entityId:id}; this.dispatchEvent(ev); }
  _click(e){
    const b=e.target.closest&&e.target.closest('[data-a]');
    if(b){ e.stopPropagation(); if(!b.classList.contains('dis')) this._press(b.dataset.a); return; }
    const m=e.target.closest&&e.target.closest('[data-e]'); if(m) this._more(m.dataset.e);
  }
  _press(a){
    clearTimeout(this._at);
    if(this._arm!==a){ this._arm=a; this._at=setTimeout(()=>{ this._arm=null; this._render(); },3000); this._render(); return; }
    this._arm=null; this._err=null; clearTimeout(this._et); this._render();
    try{ this._do(a); }catch(e){ this._fail(e); }
  }
  _fail(e){ console.warn('vmc-card: command failed',e); this._err=(e&&e.message)||String(e||''); clearTimeout(this._et); this._et=setTimeout(()=>{ this._err=null; this._et=null; this._render(); },5500); this._render(); }
  _call(d,s,data){ try{ const r=this._h.callService(d,s,data); if(r&&r.catch) r.catch(e=>this._fail(e)); }catch(e){ this._fail(e); } }
  _do(a){
    const c=this.c, M=this._main(), tg=this._targets();
    const [k,v]=[a.slice(0,2),a.slice(3)];
    if(k==='pw'){ const on=tg.some(f=>f.on); tg.forEach(f=>this._call(f.dom==='climate'?'climate':f.dom==='fan'?'fan':'homeassistant',on?'turn_off':'turn_on',{entity_id:f.id})); }
    else if(k==='sp'){ const d=v==='+'?1:-1, ton=tg.filter(f=>f.on);
      (ton.length?ton:tg).forEach(f=>{
        if(f.dom==='climate'&&f.fm&&f.fm.length){ const i=vmcCl((f.fi<0?0:f.fi)+d,0,f.fm.length-1); this._call('climate','set_fan_mode',{entity_id:f.id,fan_mode:f.fm[i]}); }
        else if(f.dom==='fan'){ const st=f.step&&f.n<=20?f.step:10, p=Math.round(vmcCl(Math.round((f.on?f.p:0)/st)*st+d*st,st,100));
          if(!f.on) this._call('fan','turn_on',{entity_id:f.id,percentage:p}); else this._call('fan','set_percentage',{entity_id:f.id,percentage:p}); }
      }); }
    else if(k==='pr'){ this._pre().src.filter(f=>f.pm.includes(v)).forEach(f=>this._call(f.dom,'set_preset_mode',{entity_id:f.id,preset_mode:v})); }
    else if(k==='sl'&&c.mode_select){ this._call(c.mode_select.split('.')[0],'select_option',{entity_id:c.mode_select,option:v}); }
    else if(k==='md'){ const d=v.split('.')[0]; this._call(['switch','input_boolean','fan','light'].includes(d)?d:'homeassistant','toggle',{entity_id:v}); }
  }
  _main(){ return this.c.entity?this._fan(this.c.entity):null; }
  /* presets: from the main entity, else from supply/extract fans ("none" is never a button).
     With Bound on (a mode switch whose id contains "bound") the supply fan drives both; otherwise both fans that have the preset get it */
  _pre(){ const c=this.c, M=this._main(), lst=f=>f&&!f.un&&Array.isArray(f.a.preset_modes)?f.a.preset_modes.filter(p=>p!=null&&String(p).toLowerCase()!=='none'):[];
    let src=[];
    if(lst(M).length) src=[M];
    else { const cs=[c.supply_fan,c.extract_fan].filter(x=>x&&x!==c.entity).map(x=>this._fan(x)).filter(f=>f&&!f.ro&&lst(f).length);
      const bd=(c.modes||[]).some(x=>/bound/i.test(String(x.entity))&&(this._s(x.entity)||{}).state==='on');
      src=bd?cs.slice(0,1):cs; }
    src=src.map(f=>Object.assign({},f,{pm:lst(f)}));
    const pm=[]; src.forEach(f=>f.pm.forEach(p=>{ if(!pm.includes(p)) pm.push(p); }));
    const pa=pm.find(p=>src.filter(f=>f.pm.includes(p)).every(f=>f.a.preset_mode===p))||null;
    return {src,pm,pa}; }
  _targets(){ const c=this.c, M=this._main(), sep=[c.supply_fan,c.extract_fan].filter(x=>x&&x!==c.entity).map(x=>this._fan(x)).filter(x=>x&&!x.ro&&!x.un);
    /* Prana "not bound": the main (bound) fan is off while supply/extract run on their own -> drive those */
    if(M&&!M.ro&&!(!M.on&&sep.some(f=>f.on))) return [M]; return sep; }

  /* ---- view ---- */
  _render(){
    const h=this._h,c=this.c; if(!h||!c) return;
    const T=vmcOwn(VMC_T,c.lang)||VMC_T.it, st=vmcOwn(VMC_S,c.style)?c.style:'futuristic', S=VMC_S[st];
    const dec=c.lang==='en'?'.':',';
    const fx=(v,d)=>v==null?'—':(Math.round(v*Math.pow(10,d))/Math.pow(10,d)).toFixed(d).replace('.',dec);
    const M=this._main(), SF=c.supply_fan?this._fan(c.supply_fan):null, EF=c.extract_fan?this._fan(c.extract_fan):null;
    const mainId=c.entity||c.supply_fan||c.extract_fan, ms=this._s(mainId);
    const name=c.name||(ms&&ms.attributes&&ms.attributes.friendly_name&&(c.entity?ms.attributes.friendly_name:String(ms.attributes.friendly_name).replace(/\s+(supply|extract|immissione|estrazione)(\s+fan)?$/i,'')))||mainId;
    const fans=[M,SF,EF].filter(Boolean), un=fans.length&&fans.every(f=>f.un) || (!M&&!SF&&!EF);
    const ok=f=>f&&!f.un, on=fans.some(f=>!f.un&&f.on);
    /* each flow follows its own fan when configured, otherwise the main one */
    const sF=ok(SF)?SF:ok(M)?M:null, eF=ok(EF)?EF:ok(M)?M:null;
    const sOn=!!sF&&!!sF.on&&sF.p>0, eOn=!!eF&&!!eF.on&&eF.p>0;
    const ps=sF?sF.p:0, pe=eF?eF.p:0;
    // temperatures
    const tk=[['outdoor_temperature','outdoor'],['supply_temperature','supply'],['extract_temperature','extract'],['exhaust_temperature','exhaust']];
    const tv={}; tk.forEach(([k,n])=>{ if(c[k]) tv[n]={e:c[k],v:this._num(c[k])}; });
    const tu=(tv.outdoor&&this._u(tv.outdoor.e))||'°C';
    let eff=null; if(tv.outdoor&&tv.supply&&tv.extract&&tv.outdoor.v!=null&&tv.supply.v!=null&&tv.extract.v!=null){ const dd=tv.extract.v-tv.outdoor.v; if(Math.abs(dd)>=3&&sOn&&eOn) eff=vmcCl((tv.supply.v-tv.outdoor.v)/dd*100,0,100); }
    // air quality
    const aq=[['co2','co2',T.co2],['voc','voc',T.voc],['pm25','pm',T.pm]].filter(x=>c[x[0]]).map(([k,kind,l])=>({k,e:c[k],l,v:this._num(c[k]),u:this._u(c[k])||(kind==='co2'?'ppm':kind==='pm'?'µg/m³':''),q:this._lvl(kind,c[k])}));
    const ql=aq.reduce((m,x)=>x.q==null?m:Math.max(m==null?0:m,x.q),null), qc=ql==null?S.acc2:S.q[ql];
    // presets / select / modes
    const {pm,pa}=this._pre();
    const sel=c.mode_select?this._s(c.mode_select):null, so=sel&&!VMC_BAD.includes(String(sel.state).toLowerCase())&&Array.isArray(sel.attributes.options)?sel.attributes.options:[];
    const mds=c.modes.map(x=>{ const s=this._s(x.entity), fn=s&&s.attributes.friendly_name||String(x.entity).split('.').pop().replace(/_/g,' ');
      return {e:x.entity,n:x.name||fn,ic:vmcOwn(VMC_I,x.icon)?x.icon:null,on:!!s&&s.state==='on',un:!s||VMC_BAD.includes(String(s.state).toLowerCase()),ro:String(x.entity).startsWith('binary_sensor.')}; });
    { const un=mds.filter(x=>!c.modes.find(y=>y.entity===x.e).name), w=un.map(x=>x.n.split(' ')[0].toLowerCase()); if(un.length>1&&w.every(x=>x===w[0])&&un.every(x=>x.n.split(' ').length>1)) un.forEach(x=>x.n=x.n.slice(w[0].length+1)); }
    const tg=this._targets(), cl=tg.find(f=>f.dom==='climate'), canSp=tg.some(f=>(f.dom==='fan'&&f.pc)||(f.dom==='climate'&&f.fm&&f.fm.length>1));
    const lvF=tg[0]||M; let lv=null, lvn=null;
    if(lvF&&!lvF.un){ if(lvF.dom==='climate') lv=lvF.lv; else if(lvF.n>1&&lvF.n<=12){ lv=lvF.on?Math.round(lvF.p/lvF.step):0; lvn=lvF.n; } else lv=Math.round(lvF.on?lvF.p:0)+'%'; }
    const act=[]; if(pa&&pa!=='none') act.push(pa); if(sel&&so.length) act.push(sel.state); mds.filter(x=>x.on).forEach(x=>act.push(x.n));
    // energy
    const pr=this._pr(), td=c.energy?this._td:null;
    const D={st,name,un,on,ps:Math.round(ps),pe:Math.round(pe),sOn,eOn,tv,tu,eff,aq,ql,qc,pm,pa,so,sv:sel&&sel.state,mds,canSp,lv,lvn,
      hu:c.humidity?{e:c.humidity,v:this._num(c.humidity)}:null,pr:c.pressure?{e:c.pressure,v:this._num(c.pressure),u:this._u(c.pressure)||'hPa'}:null,
      td,pc:td!=null&&pr!=null?td*pr:null,arm:this._arm,err:this._err,act,hasPw:tg.length>0,cl:!!cl,sf:!!SF,ef:!!EF,lang:c.lang,mainId,
      tgun:!tg.length||tg.every(f=>f.un)};
    const k=JSON.stringify(D);
    if(k===this._k) return; this._k=k; this._paint(D,S,T,fx);
  }
  _paint(D,S,T,fx){
    const st=D.st, c=this.c, e=vmcEsc;
    const dur=p=>(p>0?(3.6-3.0*vmcCl(p/100)).toFixed(2):'0')+'s';
    const status=D.un?T.un:D.on?T.on+(D.act.length?' · '+D.act.slice(0,2).map(x=>this._cap(x)).join(' · '):''):T.off;
    // quality badge or dial
    let qb='';
    if(D.ql!=null){
      if(st==='retro'){ qb=`<svg class="qd" viewBox="0 0 84 54" role="img" aria-label="${e(T.q[D.ql])}"><path d="M6 46a36 36 0 0 1 72 0z" fill="#fffaf0" stroke="#c9ccd1" stroke-width="3"/>${S.q.map((q,i)=>{ const a0=(-170+i*40)*Math.PI/180,a1=(-170+(i+1)*40)*Math.PI/180,r=29; return `<path d="M${(42+r*Math.cos(a0)).toFixed(1)} ${(46+r*Math.sin(a0)).toFixed(1)}A${r} ${r} 0 0 1 ${(42+r*Math.cos(a1)).toFixed(1)} ${(46+r*Math.sin(a1)).toFixed(1)}" stroke="${q}" stroke-width="6" fill="none"/>`; }).join('')}
<g transform="rotate(${(-80+D.ql*40+20).toFixed(1)} 42 46)"><path d="M42 46V20" stroke="#3d2b1f" stroke-width="2.4" stroke-linecap="round"/></g><circle cx="42" cy="46" r="5" fill="#3d2b1f"/><circle cx="40.5" cy="44.5" r="1.5" fill="#fff8"/></svg><span class="qs" style="color:${S.q[D.ql]}">${e(T.qs[D.ql])}</span>`;
      } else qb=`<span class="qb" style="--q:${S.q[D.ql]}">${e(T.q[D.ql])}</span>`;
    }
    // temperature labels around the drawing
    const lab=(n,cls,fan)=>{ const t=D.tv[n]; if(!t&&!fan) return '<div class="lb"></div>';
      return `<div class="lb ${cls}"${t?` data-e="${e(t.e)}" tabindex="0" role="button"`:''}>${t?`<span class="k">${e(T[n])}</span><span class="v">${fx(t.v,1)}${t.v==null?'':'°'}</span>`:''}${fan?`<span class="f">${e(fan)}</span>`:''}</div>`; };
    const fs=D.sf||D.ef?`${T.sfan} ${D.sOn?D.ps+'%':'—'}`:'', fe=D.sf||D.ef?`${T.efan} ${D.eOn?D.pe+'%':'—'}`:'';
    const art=`<div class="art${D.on?' run':''}${D.sOn?' so':''}${D.eOn?' eo':''}" data-e="${e(D.mainId)}" tabindex="0" role="button" aria-label="${e(D.name)}" style="--ds:${dur(D.sOn?D.ps:0)};--de:${dur(D.eOn?D.pe:0)}">
<div class="lr">${lab('outdoor','l')}${lab('extract','r')}</div>
<svg class="sv2" viewBox="0 0 360 150" aria-hidden="true">${VMC_DEFS[st]?`<defs>${VMC_DEFS[st]}</defs>`:''}${VMC_ART[st]({qc:e(D.qc),fr:e(S.fr)})}
<text class="sd" x="8" y="62">${e(T.ext)}</text><text class="sd" x="352" y="62" text-anchor="end">${e(T.int)}</text></svg>
<div class="lr">${lab('exhaust','l',fe)}${lab('supply','r',fs)}</div></div>`;
    // tiles
    const tile=(k,v,u,ent,col)=>(tn++,`<div class="tl"${ent?` data-e="${e(ent)}" tabindex="0" role="button"`:''}${col?` style="--c:${col}"`:''}><span class="k">${e(k)}</span><span class="v">${e(v)}${u?`<small>${e(u)}</small>`:''}</span></div>`);
    let tl='', tn=0;
    if(D.hu) tl+=tile(T.hum,fx(D.hu.v,0),D.hu.v==null?'':'%',D.hu.e,D.hu.v!=null&&(D.hu.v<30||D.hu.v>65)?S.q[1]:null);
    D.aq.forEach(x=>{ tl+=tile(x.l,x.v==null?'—':fx(x.v,x.v<10&&x.k!=='co2'?(x.v<1?2:1):0),x.v==null?'':x.u,x.e,x.q==null?null:S.q[x.q]); });
    if(D.pr) tl+=tile(T.pres,fx(D.pr.v,D.pr.v!=null&&D.pr.v<100?1:0),D.pr.v==null?'':D.pr.u,D.pr.e);
    if(D.eff!=null) tl+=tile(T.eff,fx(D.eff,0),'%',null,S.q[0]);
    if(D.td!=null) tl+=tile(T.today,fx(D.td,2),'kWh'+(D.pc!=null?' · '+fx(D.pc,2)+' €':''),c.energy);
    // controls
    const A=D.arm, dis=D.tgun||D.un?' dis':'';
    const bt=(a,inner,cls,lbl)=>`<button class="btn${cls||''}${A===a?' arm':''}" data-a="${e(a)}"${lbl?` aria-label="${e(lbl)}"`:''}>${inner}</button>`;
    const ic=n=>`<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true">${vmcOwn(VMC_I,n)||VMC_I.dot}</svg>`;
    let ctl='';
    if(D.hasPw){
      const pw=bt('pw',`${ic('pw')}<span>${e(D.on?T.pw_off:T.pw_on)}</span>`,(D.on?' act':'')+dis);
      let sp='';
      if(D.canSp){
        const pct=D.on?(D.lvn?D.lv/D.lvn*100:D.cl?null:parseFloat(D.lv)):0, fill=pct==null?(D.on?D.ps:0):pct;
        const val=D.lv==null?'—':D.lvn?`${e(D.lv)}<small>/${e(D.lvn)}</small>`:e(this._cap(D.lv));
        const mid=st==='retro'?`<svg class="kn" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="url(#vk)" stroke="#c9ccd1" stroke-width="3"/>${[...Array(11)].map((_,i)=>{ const a=(-135+i*27)*Math.PI/180; return `<path d="M${(32+26*Math.sin(a)).toFixed(1)} ${(32-26*Math.cos(a)).toFixed(1)}L${(32+23*Math.sin(a)).toFixed(1)} ${(32-23*Math.cos(a)).toFixed(1)}" stroke="#f3e9d2" stroke-width="1.5" opacity=".7"/>`; }).join('')}<circle cx="32" cy="32" r="19" fill="#3d2b1f" stroke="#24170f"/><g transform="rotate(${(-135+vmcCl(fill/100)*270).toFixed(1)} 32 32)"><path d="M32 15v11" stroke="#e76f51" stroke-width="4" stroke-linecap="round"/></g><circle cx="27" cy="26" r="5" fill="#fff" opacity=".12"/></svg><div class="spv"><span class="sl2">${e(T.speed)}</span><span class="sv">${val}</span></div>`
          :`<div class="spv"><span class="sl2">${e(T.speed)}</span><span class="sv">${val}</span><div class="sb"><i style="width:${vmcCl(fill/100)*100}%"></i></div></div>`;
        sp=`<div class="sp">${bt('sp:-','<span>−</span>',' rd'+(dis||(!D.on?' dis':'')),T.speed+' −')}${mid}${bt('sp:+','<span>+</span>',' rd'+dis,T.speed+' +')}</div>`;
      }
      ctl=`<div class="ctl">${pw}${sp}</div>`;
    }
    const chips=[];
    D.pm.forEach(p=>chips.push(bt('pr:'+p,`${ic(vmcIco(p))}<span>${e(this._cap(p))}</span>`,(D.pa===p?' act':'')+(D.un||!D.on?' dis':''))));
    D.so.forEach(o=>chips.push(bt('sl:'+o,`${ic(vmcIco(o))}<span>${e(this._cap(o))}</span>`,(D.sv===o?' act':''))));
    D.mds.forEach(m=>chips.push(m.ro?`<span class="btn ro${m.on?' act':''}${m.un?' dis':''}" data-e="${e(m.e)}" role="button" tabindex="0">${ic(m.ic||vmcIco(m.n+' '+m.e))}<span>${e(this._cap(m.n))}</span></span>`
      :bt('md:'+m.e,`${ic(m.ic||vmcIco(m.n+' '+m.e))}<span>${e(this._cap(m.n))}</span>`,(m.on?' act':'')+(m.un?' dis':''))));
    const kdef=st==='retro'?'<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><radialGradient id="vk" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#c9ccd1"/><stop offset="1" stop-color="#8e939b"/></radialGradient></defs></svg>':'';
    const _cm=[...this.shadowRoot.children].filter(n=>n.localName==='card-mod');
    this.shadowRoot.innerHTML=`<style>${this._css(S)}${VMC_CSS[st]}</style><ha-card class="${st}${D.on?' on':''}${D.un?' un':''}">${kdef}
<div class="hd"><div class="tt" data-e="${e(D.mainId)}" tabindex="0" role="button"><div class="nm">${e(D.name)}</div><div class="ss">${e(status)}</div></div><div class="qw">${qb}</div></div>
<div class="bn${D.on?' al':''}" style="--sp:${D.on?Math.max(D.ps,D.pe):0}%"></div>
${art}
${tl?`<div class="tls" style="grid-template-columns:repeat(${tn<=3?tn:tn===4?2:3},minmax(0,1fr))">${tl}</div>`:''}
${ctl}
${chips.length?`<div class="md">${chips.join('')}</div>`:''}
${A?`<div class="cf" role="status">${e(T.sure)}</div>`:D.err!=null?`<div class="cf er" role="alert" title="${e(D.err)}">${e(T.err)}${D.err?': '+e(D.err.slice(0,80)):''}</div>`:''}
</ha-card>`;
    _cm.forEach(n=>this.shadowRoot.appendChild(n));
  }
  _cap(s){ s=String(s==null?'':s).replace(/_/g,' '); return s.charAt(0).toUpperCase()+s.slice(1); }
  _css(S){ return `:host{display:block}
ha-card{display:block;position:relative;overflow:hidden;padding:16px;box-sizing:border-box;color:${S.tx};font-family:${S.f};background:${S.bg};border:${S.bd};border-radius:${S.r};box-shadow:${S.sh};--acc:${S.acc};--dim:${S.dim};--n:${S.n};--t:${S.t}}
ha-card::before{content:'';position:absolute;inset:0;background:${S.deco};pointer-events:none}
ha-card>*{position:relative;z-index:1}
.hd{display:flex;align-items:center;justify-content:space-between;gap:12px}
.tt{min-width:0;flex:1;cursor:pointer;outline:none}
.nm{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:1.2}
.ss{margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.qw{flex:none;display:flex;align-items:center;gap:6px}
.qs{font-size:15px}
.bn{margin:12px 0}
.art{cursor:pointer;outline:none;-webkit-tap-highlight-color:transparent}
.lr{display:flex;justify-content:space-between;gap:10px;min-height:8px}
.lb{display:flex;flex-direction:column;min-width:0;max-width:50%}
.lb.r{align-items:flex-end;text-align:right}
.lb .k,.lb .f{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-transform:uppercase}
.lb .f{text-transform:none}
.lb .v{font-family:var(--n);font-weight:700;font-size:20px;line-height:1.15;white-space:nowrap}
.sv2{display:block;width:100%;height:auto;margin:2px 0;overflow:visible}
.sv2 path.du,.sv2 path.fl{fill:none}
.sd{font:700 9px var(--t);letter-spacing:1.5px;text-transform:uppercase;fill:${S.dim};opacity:.85}
.fl{opacity:0}
.run .fl{opacity:1}
.run:not(.so) .fs,.run:not(.eo) .fe{opacity:0}
.run .fs{animation:vfl var(--ds) linear infinite}.run .fe{animation:vfl var(--de) linear infinite}
.sv2 .fl[stroke-dasharray="7 9"]{--o:-32px}.sv2 .fl[stroke-dasharray="10 6"]{--o:-32px}.sv2 .fl[stroke-dasharray="4 10"]{--o:-28px}.sv2 .fl[stroke-dasharray=".1 16"]{--o:-32.2px}
@keyframes vfl{to{stroke-dashoffset:var(--o,-32px)}}
.rot{transform-box:view-box}
.run .rfs{animation:vrot var(--ds) linear infinite}.run .rfe{animation:vrot var(--de) linear infinite}
@keyframes vrot{to{transform:rotate(360deg)}}
.tls{display:grid;grid-template-columns:repeat(auto-fit,minmax(92px,1fr));gap:8px;margin-top:12px}
.tl{position:relative;min-width:0;padding:7px 10px 8px;box-sizing:border-box;outline:none}
.tl[data-e]{cursor:pointer}
.tl .k{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-transform:uppercase;color:var(--dim)}
.tl .v{display:block;font-family:var(--n);font-weight:700;font-size:19px;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tl .v small,.sv small{font-size:.58em;opacity:.8;margin-left:3px;font-weight:400}
.ctl{display:flex;align-items:center;gap:12px;margin-top:14px;flex-wrap:wrap}
.ctl>.btn{flex:1 1 120px}
.sp{display:flex;align-items:center;gap:10px;flex:2 1 220px}
.spv{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px}
.sl2{font-size:10px;letter-spacing:1.3px;text-transform:uppercase;color:var(--dim)}
.sv{font-size:20px;line-height:1.1;white-space:nowrap;align-self:flex-start}
.sb{position:relative;overflow:hidden}.sb i{position:absolute;left:0;top:0;bottom:0}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:38px;padding:7px 13px;box-sizing:border-box;font:inherit;font-size:13px;cursor:pointer;-webkit-tap-highlight-color:transparent;white-space:nowrap;transition:filter .15s}
.btn:hover{filter:brightness(1.12)}
.btn.rd{width:42px;flex:none;padding:0;font-size:22px;line-height:1}
.btn svg{flex:none}
.btn.dis{opacity:.4;pointer-events:none}
.btn.ro{cursor:pointer}
.btn:focus-visible,.tl:focus-visible,.lb:focus-visible,.tt:focus-visible{outline:2px solid var(--acc);outline-offset:2px}
.md{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
.md .btn{flex:1 1 auto;min-height:34px;font-size:12.5px}
.cf{margin-top:12px;padding:8px 12px;text-align:center;font-size:13px;letter-spacing:.5px;animation:vcf 1s ease-in-out infinite}
@keyframes vcf{50%{opacity:.75}}
.un .art{opacity:.55;filter:grayscale(.6)}
.cf.er{animation:none;background:#c0392b;color:#fff;border:1px solid #ff8a80;border-radius:8px;transform:none;font-family:inherit;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
@media (prefers-reduced-motion:reduce){ha-card *,ha-card *::before,ha-card *::after,ha-card::after{animation:none!important;transition:none!important}}
@container (max-width:340px){.lb .v{font-size:17px}}`; }
}
if(!customElements.get('vmc-card')) customElements.define('vmc-card',VmcCard);
window.customCards=window.customCards||[];
if(!window.customCards.find(x=>x.type==='vmc-card')) window.customCards.push({type:'vmc-card',name:'VMC Card',description:'Heat recovery ventilation (VMC / MVHR, e.g. Prana): animated air flows through the exchanger, four temperatures, humidity, pressure, CO2/VOC/PM2.5, fan speeds, modes. Styles: futuristic, industrial, sport, retro.',preview:true});
console.info('%c VMC-CARD %c '+VMC_VERSION+' ','background:#00E5FF;color:#000;font-weight:700','background:#222;color:#fff');
