
{
const LIMIT=30;
const H=[
 {name:"الصحاري",img:"img/desert.jpg",pos:"60% 50%",line:"رمل ذهبي وشمس قوية! هيا نتعرف على النباتات الشجاعة التي تعيش هنا.",kind:"ghaf",plant:"شجرة الغاف",
  sky:["#fde6bb","#f4b779"],far:"#dc9f63",mid:"#e9b472",near:"#f3cc8e",shape:"dunes",
  q:[{q:"كيف الجو في الصحراء؟",a:[["حار","sun"],["بارد","snow"],["ممطر","rain"]],c:0,f:"الصحراء حارة، ونباتاتها تعرف كيف تتحمل الحر."},
   {q:"ماذا يغطي أرض الصحراء؟",a:[["عشب","grass"],["رمل","sand"],["ماء","sea"]],c:1,f:"في الصحراء رمل كثير، وفوقه تنمو شجرة الغاف."},
   {q:"ماذا تحتاج النبتة لتكبر؟",a:[["حصى","rock"],["ماء","drop"]],c:1,f:"النبتة تشرب الماء مثلنا تمامًا!"}]},
 {name:"الوادي والأفلاج",img:"img/wadi.jpg",pos:"65% center",line:"هنا يجري الماء في الفلج، وتشرب منه الأشجار والنخيل.",kind:"sidr",plant:"شجرة السدر",
  sky:["#eef3e4","#cfe0c8"],far:"#a89580",mid:"#8f7a64",near:"#c9b28e",shape:"wadi",
  q:[{q:"ماذا يجري في الفلج؟",a:[["رمل","sand"],["ماء","drop"],["حصى","rock"]],c:1,f:"الفلج قناة يجري فيها الماء ليسقي النخيل والمزارع."},
   {q:"النخلة تعطينا…",a:[["تمر","dates"],["تفاح","apple"],["موز","banana"]],c:0,f:"التمر يأتي من النخلة، وهو حلو ومفيد."},
   {q:"ماذا يساعد النبتة على النمو؟",a:[["ضوء الشمس","sun"],["الظلام","moon"],["البرد الشديد","snow"]],c:0,f:"ضوء الشمس يعطي النبتة طاقة لتكبر."}]},
 {name:"جبال الحجر",img:"img/garden.jpg",pos:"72% 45%",wide:1,line:"الحديقة محاطة بجبال الحجر العالية، وفي الجبال ورد رائحته جميلة!",kind:"rose",plant:"الورد الجبلي",
  sky:["#e6edf3","#c5d4df"],far:"#8a8c93",mid:"#6f6a66",near:"#a28f7a",shape:"peaks",
  q:[{q:"ما لون الورد الجبلي؟",a:[["وردي","fl:#e07a9a"],["أزرق","fl:#3d78c9"],["أصفر","fl:#f2c230"]],c:0,f:"الورد الجبلي لونه وردي، ومنه يُصنع ماء الورد."},
   {q:"كلما صعدنا فوق الجبل، يصير الجو…",a:[["أبرد","snow"],["أحر","sun"]],c:0,f:"كلما صعدنا فوق الجبل، صار الجو أبرد."},
   {q:"كيف نتعامل مع النباتات؟",a:[["نحافظ عليها","heart"],["نقطف أغصانها","branch"],["نرمي النفايات حولها","trash"]],c:0,f:"النباتات صديقتنا، نسقيها ونحميها."}]},
 {name:"صوبة جبال ظفار",img:"img/dhofar.jpg",pos:"center 45%",line:"في الخريف ينزل الضباب على الجبال، فتصير كلها خضراء!",kind:"luban",plant:"شجرة اللبان",
  sky:["#e3ece6","#c7d9cd"],far:"#8fae8f",mid:"#6e9a6f",near:"#9cbd84",shape:"hills",
  q:[{q:"في الخريف، يصير لون جبال ظفار…",a:[["أخضر","sw:#4f9a52"],["بني","sw:#8a5a32"],["أصفر","sw:#e6c04a"]],c:0,f:"الرذاذ والضباب يجعلان الجبال خضراء."},
   {q:"الضباب هو…",a:[["غيم قريب من الأرض","cloud"],["غبار","sand"],["دخان","smoke"]],c:0,f:"الضباب غيم قريب من الأرض، نمشي في وسطه!"},
   {q:"أين نرمي النفايات في الحديقة؟",a:[["في السلة","bin"],["على الأرض","ground"],["في الفلج","sea"]],c:0,f:"النفايات مكانها السلة، لتبقى الحديقة نظيفة."}]}
];
const IC={
 grass:`<path d="M4 58h56" stroke="#7a5a3e" stroke-width="4"/><g stroke="#4f9a52" stroke-width="4" stroke-linecap="round" fill="none"><path d="M10 56q2-18 8-26M18 56q0-22-4-34M26 56q2-20 10-30M34 56q-2-24 2-38M42 56q2-16 10-24M50 56q-2-18-6-28"/></g>`,
 salt:`<path d="M20 24h24v30a4 4 0 0 1-4 4H24a4 4 0 0 1-4-4Z" fill="#eef2f5" stroke="#9fb3c8" stroke-width="3"/><path d="M22 24q0-14 10-14t10 14Z" fill="#9fb3c8"/><g fill="#9fb3c8"><circle cx="28" cy="16" r="1.5"/><circle cx="36" cy="16" r="1.5"/><circle cx="32" cy="13" r="1.5"/></g>`,
 moon:`<rect x="4" y="4" width="56" height="56" rx="14" fill="#2a3550"/><path d="M38 14a18 18 0 1 0 12 30 15 15 0 0 1-12-30Z" fill="#f4e3a1"/><circle cx="16" cy="18" r="1.5" fill="#fff"/><circle cx="22" cy="46" r="1.2" fill="#fff"/>`,
 smoke:`<g fill="#8d8d8d"><circle cx="24" cy="44" r="10"/><circle cx="36" cy="36" r="12"/><circle cx="28" cy="22" r="9" opacity=".7"/><circle cx="40" cy="14" r="6" opacity=".5"/></g>`,
 sun:`<circle cx="32" cy="32" r="13" fill="#ffc531"/><g stroke="#f39a2b" stroke-width="5" stroke-linecap="round"><path d="M32 6v7M32 51v7M6 32h7M51 32h7M13 13l5 5M46 46l5 5M51 13l-5 5M18 46l-5 5"/></g>`,
 snow:`<g stroke="#6fb6e6" stroke-width="5" stroke-linecap="round"><path d="M32 6v52M9 19l46 26M55 19 9 45"/><path d="M24 10l8 7 8-7M24 54l8-7 8 7" fill="none"/></g>`,
 rain:`<path d="M18 36a10 10 0 0 1 2-20 14 14 0 0 1 26 2 9 9 0 0 1 0 18Z" fill="#9fb3c8"/><g fill="#3a8fc4"><path d="M22 44l-3 8a3 3 0 0 0 6 0Z"/><path d="M34 44l-3 8a3 3 0 0 0 6 0Z"/><path d="M46 44l-3 8a3 3 0 0 0 6 0Z"/></g>`,
 cloud:`<path d="M16 46a12 12 0 0 1 2-24 16 16 0 0 1 30 3 10 10 0 0 1 0 21Z" fill="#dfe6ee" stroke="#9fb3c8" stroke-width="3"/>`,
 sand:`<path d="M2 44Q18 26 34 40T62 36V58H2Z" fill="#e9b472"/><path d="M2 52Q22 40 40 50T62 48V58H2Z" fill="#d99a4e"/><circle cx="48" cy="16" r="7" fill="#ffc531"/>`,
 sea:`<path d="M2 26q8-8 15 0t15 0 15 0 15 0V58H2Z" fill="#3a8fc4"/><path d="M2 40q8-8 15 0t15 0 15 0 15 0" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/>`,
 drop:`<path d="M32 4S12 28 12 40a20 20 0 0 0 40 0C52 28 32 4 32 4Z" fill="#3a8fc4"/><ellipse cx="24" cy="40" rx="4" ry="7" fill="#fff" opacity=".5"/>`,
 candy:`<path d="M6 22l12 10L6 42ZM58 22 46 32l12 10Z" fill="#f2a3bb"/><circle cx="32" cy="32" r="15" fill="#e0457b"/><path d="M22 26q10 6 20 0M22 38q10-6 20 0" stroke="#fff" stroke-width="3" fill="none"/>`,
 ball:`<circle cx="32" cy="32" r="24" fill="#fff" stroke="#333" stroke-width="3"/><path d="M32 20l10 7-4 12H26l-4-12Z" fill="#333"/>`,
 milk:`<path d="M18 10h28l-4 46H22Z" fill="#fff" stroke="#9fb3c8" stroke-width="3"/><path d="M19 22h26" stroke="#9fb3c8" stroke-width="2"/>`,
 juice:`<path d="M18 10h28l-4 46H22Z" fill="#ffa53d" stroke="#d17a12" stroke-width="3"/><path d="M40 4l-6 22" stroke="#3d7a4f" stroke-width="4"/>`,
 dates:`<g fill="#8a4a22"><ellipse cx="22" cy="38" rx="8" ry="13"/><ellipse cx="42" cy="38" rx="8" ry="13"/><ellipse cx="32" cy="30" rx="8" ry="13"/></g><path d="M32 6v12M22 12l10 8 10-8" stroke="#c4a06a" stroke-width="3" fill="none"/>`,
 apple:`<circle cx="32" cy="36" r="20" fill="#e0443a"/><path d="M32 16q2-8 8-10" stroke="#6b4a2a" stroke-width="3" fill="none"/><path d="M34 14q10-8 16 0-8 6-16 0Z" fill="#4f9a52"/>`,
 banana:`<path d="M12 18q4 30 40 30-26 14-44-14Z" fill="#ffd23f" stroke="#c9a10a" stroke-width="3"/>`,
 fire:`<path d="M32 4q16 18 16 34a16 16 0 0 1-32 0q0-10 8-16 0 8 6 10-4-16 2-28Z" fill="#f2672a"/><path d="M32 30q8 8 8 14a8 8 0 0 1-16 0q0-6 8-14Z" fill="#ffc531"/>`,
 rock:`<path d="M8 48q-2-14 10-22 8-12 22-8 16 4 16 20 2 10-8 12H14q-6 0-6-2Z" fill="#9a9590"/><path d="M20 30q8-6 16-4" stroke="#c9c4bf" stroke-width="3" fill="none"/>`,
 heart:`<path d="M32 54S8 40 8 24a12 12 0 0 1 24-4 12 12 0 0 1 24 4c0 16-24 30-24 30Z" fill="#e0457b"/><path d="M32 40V26M32 30q-8-8-12-2 6 6 12 2ZM32 28q8-8 12-2-6 6-12 2Z" stroke="#fff" stroke-width="2" fill="#fff"/>`,
 branch:`<path d="M8 40l20-6M36 30l20-10" stroke="#7a5a3e" stroke-width="7" stroke-linecap="round"/><path d="M28 34l4-8 4 4" stroke="#d8443a" stroke-width="3" fill="none"/><ellipse cx="52" cy="16" rx="7" ry="4" fill="#4f9a52"/>`,
 trash:`<path d="M16 22h32l-4 34H20Z" fill="#4b4b4b"/><path d="M24 22q0-12 8-12t8 12" stroke="#4b4b4b" stroke-width="4" fill="none"/><path d="M26 30v18M38 30v18" stroke="#777" stroke-width="3"/>`,
 bin:`<path d="M16 18h32l-4 38H20Z" fill="#3d7a4f"/><rect x="12" y="12" width="40" height="7" rx="3" fill="#285637"/><path d="M26 28l6 10 6-10" stroke="#fff" stroke-width="3" fill="none"/>`,
 ground:`<path d="M2 46q30-10 60 0v12H2Z" fill="#a2602f"/><path d="M22 44l6-12 8 4 4 8Z" fill="#888"/><circle cx="46" cy="44" r="4" fill="#d8443a"/>`};
const icon=k=>`<svg viewBox="0 0 64 64" aria-hidden="true">${k.startsWith("sw:")?`<rect x="8" y="8" width="48" height="48" rx="14" fill="${k.slice(3)}" stroke="#0002" stroke-width="2"/>`
 :k.startsWith("fl:")?`<g transform="translate(32 30)">${[0,72,144,216,288].map(r=>`<ellipse rx="9" ry="14" cy="-12" transform="rotate(${r})" fill="${k.slice(3)}"/>`).join("")}<circle r="7" fill="#ffc531"/></g><path d="M32 44v16" stroke="#4f9a52" stroke-width="4"/>`:IC[k]}</svg>`;

const app=document.getElementById('app'),ph=document.getElementById('ph'),sh=document.getElementById('sh'),view=document.getElementById('view');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
let S,sound=true,ac=null,raf=0;
const reset=()=>S={name:S?.name||"",h:0,qi:0,score:0,drops:[0,0,0,0],right:0,locked:true,t0:0,idle:0,stickers:[],caught:0};reset();
const buzz=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};

/* sound effects: synthesized, soft */
function A(){if(!ac){try{ac=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(ac&&ac.state==="suspended")ac.resume();return ac}
function note(f,d=.35,v=.16,t0=0,type="sine"){if(!sound)return;const a=A();if(!a)return;const t=a.currentTime+t0,o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.value=f;
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(a.destination);o.start(t);o.stop(t+d+.05)}
const fx={ok:()=>[587,740,880,1175].forEach((f,i)=>note(f,.5,.15,i*.08)),bad:()=>{note(294,.4,.12);note(262,.5,.1,.18)},
 drip:()=>{note(1200,.12,.12);note(1800,.1,.08,.06)},bloom:()=>[523,659,784,988,1175,1319].forEach((f,i)=>note(f,.9,.1,i*.1)),
 tap:()=>note(660,.12,.07),end:()=>[523,659,784,1047,988,1047,1319].forEach((f,i)=>note(f,.6,.14,i*.14))};

/* voice: one reusable audio element, so phones keep playing after the first tap */
const VA=new Audio();VA.preload="auto";let VQ=[],VT=0;
VA.onended=()=>{clearTimeout(VT);VT=setTimeout(next,350)};
function play(list){clearTimeout(VT);try{VA.pause()}catch(e){}VQ=[].concat(list);next()}
function next(){if(!sound||!VQ.length)return;const n=VQ.shift();try{VA.src="voice/"+n+".mp3";const p=VA.play();if(p&&p.catch)p.catch(()=>{})}catch(e){}}
function hush(){VQ=[];clearTimeout(VT);try{VA.pause()}catch(e){}}
function prefetch(names){names.forEach(n=>{try{fetch("voice/"+n+".mp3").catch(()=>{})}catch(e){}})}
const snd=document.getElementById('snd');
const sndIc=()=>snd.innerHTML=`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 9h4l5-4v14l-5-4H4z"/>${sound?'<path d="M16 8a5 5 0 0 1 0 8" stroke="currentColor" stroke-width="2" fill="none"/>':'<path d="M17 9l5 6M22 9l-5 6" stroke="currentColor" stroke-width="2"/>'}</svg>`;
snd.onclick=()=>{sound=!sound;sndIc();if(!sound)hush()};sndIc();
const sayBtn=n=>`<button class="round" data-clip="${n}" aria-label="اسمع"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 8a5 5 0 0 1 0 8M18.5 5.5a8.5 8.5 0 0 1 0 13" stroke="currentColor" stroke-width="2" fill="none"/></svg></button>`;
view.addEventListener('click',e=>{const b=e.target.closest('[data-clip]');if(b){const o=sound;sound=true;play(b.dataset.clip);sound=o}});
const DROP=(c="#3a8fc4")=>`<path d="M12 1C12 1 2 13 2 19a10 10 0 0 0 20 0C22 13 12 1 12 1Z" fill="${c}"/><ellipse cx="8" cy="18" rx="2.5" ry="4" fill="#fff" opacity=".5"/>`;
const DROPE=`<path d="M12 2.5C12 2.5 3 13.5 3 19a9 9 0 0 0 18 0C21 13.5 12 2.5 12 2.5Z" fill="none" stroke="#ffffff99" stroke-width="2" stroke-dasharray="3 3"/>`;

/* guide: an original seed character who reacts to the child */
function seed(mood="calm"){const eyes=mood==="sad"?`<path d="M44 66q5-4 10 0M66 66q5-4 10 0" stroke="#2e241c" stroke-width="4" fill="none" stroke-linecap="round"/>`
 :`<ellipse cx="49" cy="66" rx="5" ry="${mood==="happy"?4:6}" fill="#2e241c"/><ellipse cx="71" cy="66" rx="5" ry="${mood==="happy"?4:6}" fill="#2e241c"/><circle cx="51" cy="63" r="1.8" fill="#fff"/><circle cx="73" cy="63" r="1.8" fill="#fff"/>`;
 const mouth=mood==="happy"?`<path d="M50 80q10 12 20 0Z" fill="#2e241c"/><path d="M54 84q6 4 12 0" fill="#e56b6b"/>`:mood==="sad"?`<path d="M52 84q8-6 16 0" stroke="#2e241c" stroke-width="4" fill="none" stroke-linecap="round"/>`
 :`<path d="M52 80q8 7 16 0" stroke="#2e241c" stroke-width="4" fill="none" stroke-linecap="round"/>`;
 return `<svg viewBox="0 0 120 130" aria-hidden="true"><path d="M60 40Q58 24 60 12" stroke="#50631f" stroke-width="6" fill="none" stroke-linecap="round"/>
 <path d="M60 22Q36 2 22 20Q40 32 60 22Z" fill="#7d9a35"/><path d="M60 16Q84-4 100 12Q80 28 60 16Z" fill="#50631f"/>
 <ellipse cx="60" cy="82" rx="40" ry="44" fill="#8a5a32"/><ellipse cx="60" cy="88" rx="40" ry="38" fill="#7a4d2a"/><ellipse cx="46" cy="58" rx="12" ry="8" fill="#fff" opacity=".15"/>
 ${eyes}<circle cx="40" cy="78" r="6" fill="#e88" opacity=".45"/><circle cx="80" cy="78" r="6" fill="#e88" opacity=".45"/>${mouth}</svg>`}
const guide=(mood,say)=>`<div class="guide ${mood}">${seed(mood)}</div>${say?`<div class="bubble">${say}</div>`:""}`;

/* leaf burst for celebrations */
function burst(x,y,n=18,spread=160){const cols=["#7d9a35","#50631f","#a9c25d","#ffd36b","#3a8fc4"];
 for(let i=0;i<n;i++){const l=document.createElement('i');l.className='leaf';l.style.left=x+"px";l.style.top=y+"px";l.style.background=cols[i%5];document.body.appendChild(l);
  const a=Math.random()*Math.PI*2,r=spread*(.4+Math.random()*.8),dx=Math.cos(a)*r,dy=Math.sin(a)*r-60;
  const an=l.animate([{transform:"translate(0,0) rotate(0)",opacity:1},{transform:`translate(${dx}px,${dy+120}px) rotate(${Math.random()*720-360}deg)`,opacity:0}],{duration:900+Math.random()*600,easing:"cubic-bezier(.2,.7,.4,1)"});
  an.onfinish=()=>l.remove()}}
const center=el=>{const r=el.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]};

/* photo backdrop: life = 0 (faded) .. 3 (full colour) */
let curSrc="";
function photo(src,pos="center",life=3,shade="linear-gradient(#0006,#0000 30%)",wide=0){
 if(src!==curSrc){curSrc=src;ph.classList.remove('swap');void ph.offsetWidth;ph.classList.add('swap')}
 ph.style.backgroundImage=`url(${src})`;ph.style.inset=wide?"0 0 40% 0":"0";ph.style.backgroundPosition=pos;app.style.background=wide?"#854981":"";
 ph.style.filter=`grayscale(${(3-life)/3*.95}) brightness(${.78+life*.08}) contrast(${.9+life*.04})`;sh.style.background=shade}
const hud=on=>{app.scrollTop=0;document.getElementById('albumBtn').hidden=!on;document.getElementById('albumN').textContent=S.stickers.length+"/4";document.getElementById('dropsChip').hidden=!on;document.getElementById('ptsChip').hidden=!on;
 document.getElementById('dropsN').textContent=S.drops.reduce((a,b)=>a+b,0);document.getElementById('ptsN').textContent=S.score};
const pips=()=>`<div class="pips" aria-label="المحطة ${S.h+1} من 4">${H.map((_,i)=>`<i class="${i<S.h?'d':i===S.h?'c':''}"></i>`).join("")}</div>`;
const slots=()=>`<div class="slots" aria-label="القطرات">${[0,1,2].map(i=>`<svg viewBox="0 0 24 30" class="${i<S.drops[S.h]?'on':''}">${i<S.drops[S.h]?DROP():DROPE}</svg>`).join("")}</div>`;

/* staff shortcut: hold the logo for 2 seconds to go back to the start */
{const lg=document.querySelector('.logo');let t=0;lg.addEventListener('pointerdown',()=>{t=setTimeout(()=>{hush();home()},2000)});['pointerup','pointerleave','pointercancel'].forEach(e=>lg.addEventListener(e,()=>clearTimeout(t)))}

function home(){reset();hud(false);clearTimeout(S.idle);photo("img/night.jpg","center",3,"linear-gradient(#0005,#0007)");
 view.innerHTML=`<div class="mid"><div class="card home"><img class="emblem" src="img/emblem.png" alt="">
 <h1>رحلة البذرة</h1><p class="muted center" style="margin:0">أهلًا وسهلًا بك في حديقة النباتات العُمانية! كل إجابة صحيحة قطرة ماء، والقطرات تعيد الحياة إلى النباتات.</p>
 <form id="f" style="display:grid;gap:12px;width:100%"><label class="center" for="nm" style="font-weight:600">ما اسمك أيها المستكشف؟ <span class="muted" style="font-weight:400;font-size:14px">(ليظهر في لوحة الأبطال)</span></label>
 <input id="nm" maxlength="14" autocomplete="off" placeholder="اكتب اسمك (اختياري)" value="${esc(S.name)}"><button class="btn" type="submit">ابدأ الرحلة</button></form><button class="lbBtn" id="lbHome" type="button">لوحة الأبطال</button></div></div>
 <button class="round fs" id="fsb" aria-label="ملء الشاشة"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button>`;
 const fsb=document.getElementById('fsb');if(!document.fullscreenEnabled||document.fullscreenElement)fsb.remove();
 else fsb.onclick=()=>{document.documentElement.requestFullscreen().then(()=>fsb.remove()).catch(()=>fsb.remove())};
 document.getElementById('lbHome').onclick=()=>{fx.tap();openBoard()};
 document.getElementById('f').onsubmit=e=>{e.preventDefault();const v=document.getElementById('nm').value.trim().replace(/\s+/g,' ');S.named=okName(v);S.name=v||"بطل";A();fx.bloom();map()}}

function map(){hud(true);photo("img/garden.jpg","72% 45%",3,"linear-gradient(#0004,#0000 40%)",1);
 const ok=`<svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg>`;
 view.innerHTML=`<div class="mid"></div><div class="band">${guide(S.h?"happy":"calm",S.h?"هيا!":"مرحبًا!")}<div class="inner">
 <h2 class="center">${S.h?"أحسنت يا "+esc(S.name)+"! هيا إلى المحطة التالية":"خريطة رحلتك في الحديقة"}</h2>
 <div class="map">${H.map((p,i)=>{const st=i<S.h?"done":i===S.h?"cur":"lock";return `<div class="stn ${st}" ${st==="cur"?'role="button" tabindex="0"':""} data-i="${i}" aria-label="${p.name}">
  <div class="ph" style="background-image:url(${p.img});background-position:${p.pos}">${st==="done"?`<span class="ok">${ok}</span>`:""}</div>
  <span class="n">محطة ${i+1}</span><span>${p.name}</span></div>`}).join("")}</div>
 <p class="center" style="margin:0;opacity:.85">اضغط على المحطة التي تلمع</p></div></div>`;
 play(S.h===0?['intro','map']:'map');const c=view.querySelector('.stn.cur');if(c){const go=()=>{fx.tap();buzz(15);intro()};c.onclick=go;c.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();go()}}}}

function intro(){const p=H[S.h];S.qi=0;photo(p.img,p.pos,0,"linear-gradient(#0005,#0000 40%)",p.wide);
 view.innerHTML=`<div class="mid"></div><div class="band">${guide("calm")}<div class="inner center" style="justify-items:center">
 ${pips()}<h1 style="color:#fff;font-size:clamp(32px,5.4vw,48px)">${p.name}</h1>
 <div class="qrow" style="max-width:640px"><p style="margin:0;font-size:19px;flex:1">${p.line}</p>${sayBtn("st"+S.h)}</div>
 <p style="margin:0;opacity:.85">النباتات هنا عطشى… أجب إجابة صحيحة، واجمع القطرات لتعود إليها ألوانها!</p>
 <button class="btn light" id="go">هيا!</button></div></div>`;
 play("st"+S.h);{const b=S.h*3;prefetch([0,1,2].flatMap(i=>["q"+(b+i),"f"+(b+i)]).concat(["ok0","ok1","ok2","ok3","no0","no1","no2","timeout","magic","bloom"]))}
 document.getElementById('go').onclick=()=>{fx.tap();buzz(15);ask()}}

function ask(){const p=H[S.h],q=p.q[S.qi],clip="q"+(S.h*3+S.qi);S.locked=false;photo(p.img,p.pos,S.drops[S.h],"linear-gradient(#0005,#0000 40%)",p.wide);
 view.innerHTML=`<div class="sun" id="sun"></div><div class="mid" id="after"></div>
 <div class="band">${guide("calm")}<div class="inner"><div class="hdr"><span class="small">${p.name} · السؤال ${S.qi+1} من 3</span>${slots()}</div>
 <div class="qrow"><h2>${q.q}</h2>${sayBtn(clip)}</div>
 <div class="answers" style="--n:${q.a.length}">${q.a.map(([t,ic],k)=>`<button class="ans" data-k="${k}" aria-label="${t}">${icon(ic)}<span>${t}</span></button>`).join("")}</div></div></div>`;
 view.querySelectorAll('.ans').forEach(b=>b.onclick=()=>pick(+b.dataset.k,b));play(clip);
 clearTimeout(S.idle);S.idle=setTimeout(()=>{if(S.locked)return;play(clip);view.querySelectorAll('.ans').forEach((b,i)=>setTimeout(()=>b.classList.add('hint'),i*150))},13000);
 const sun=document.getElementById('sun');S.t0=performance.now();
 const run=now=>{if(S.locked)return;const left=Math.max(0,LIMIT-(now-S.t0)/1000);sun.style.left=(12+(innerWidth-80)*(left/LIMIT))+"px";
  if(left<=0)return pick(-1);raf=requestAnimationFrame(run)};raf=requestAnimationFrame(run)}

function pick(k,btn){if(S.locked)return;S.locked=true;cancelAnimationFrame(raf);clearTimeout(S.idle);
 const p=H[S.h],q=p.q[S.qi],good=k===q.c,el=Math.min(LIMIT,(performance.now()-S.t0)/1000);let pts=0;
 view.querySelectorAll('.ans').forEach(b=>{b.disabled=true;b.classList.remove('hint');const j=+b.dataset.k;b.classList.add(j===q.c?'ok':j===k?'bad':'fade')});
 const praise=["أحسنت يا بطل!","رائع!","ممتاز!","إجابة صحيحة!"],cheer=["لا بأس، نتعلم معًا!","قريب! الإجابة الصحيحة باللون الأخضر","لا بأس يا بطل، ستنجح في المرة القادمة!"],fi=S.h*3+S.qi;
 const g=view.querySelector('.guide');g.className="guide "+(good?"happy":"sad");g.innerHTML=seed(good?"happy":"sad");
 if(good){pts=500+Math.round(500*(1-el/LIMIT));S.score+=pts;S.right++;S.drops[S.h]++;fx.ok();buzz(30);burst(...center(btn));flyDrop(btn);
  setTimeout(()=>{photo(p.img,p.pos,S.drops[S.h],"linear-gradient(#0005,#0000 40%)",p.wide);const s=view.querySelector('.slots');if(s)s.outerHTML=slots()},600)}
 else{fx.bad();buzz([20,60,20])}
 setTimeout(()=>hud(true),good?900:0);
 document.getElementById('after').innerHTML=`<div class="card fact"><div class="v ${good?'ok':'bad'}">${good?praise[(S.h+S.qi)%4]+" +"+pts:k<0?"انتهى الوقت!":cheer[S.qi%3]}</div>
 <p style="margin:0">${q.f}</p><button class="btn" id="nx">${S.qi<2?"السؤال التالي":"تابع"}</button></div>`;
 play([good?"ok"+((S.h+S.qi)%4):k<0?"timeout":"no"+(S.qi%3),"f"+fi]);const nx=document.getElementById('nx');nx.focus({preventScroll:true});
 nx.onclick=()=>{fx.tap();hush();if(S.qi<2){S.qi++;ask()}else bloom()}}

function flyDrop(from){const r=from.getBoundingClientRect(),t=document.getElementById('dropsChip').getBoundingClientRect();
 const d=document.createElement('div');d.className='flydrop';d.innerHTML=`<svg viewBox="0 0 24 30">${DROP()}</svg>`;
 d.style.left=(r.left+r.width/2-17)+"px";d.style.top=(r.top-10)+"px";document.body.appendChild(d);
 requestAnimationFrame(()=>requestAnimationFrame(()=>{d.style.transform=`translate(${t.left+t.width/2-(r.left+r.width/2)}px,${t.top-r.top}px) scale(.5)`;d.style.opacity=".2"}));
 setTimeout(()=>{d.remove();fx.drip()},900)}

function plant(kind,g){ /* origin at ground, grows up; g = 0..3 */
 if(g<=0)return `<g><path d="M0 0 Q2 -18 0 -30" stroke="#5f8a3c" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M0 -24 Q-22 -38 -26 -22 Q-12 -16 0 -24Z" fill="#7fb04e"/><path d="M0 -28 Q20 -44 26 -28 Q12 -20 0 -28Z" fill="#5f8a3c"/></g>`;
 const s=[0,.5,.75,1][g],T="#7a5a3e";let o="";
 if(kind==="ghaf"){o=`<path d="M-8 0 Q-4 -70 -2 -120 M8 0 Q4 -70 2 -120" stroke="${T}" stroke-width="10" fill="${T}"/><path d="M0 -100 L-60 -150 M0 -110 L55 -160" stroke="${T}" stroke-width="7" stroke-linecap="round"/>`;
  for(const[x,y,r]of[[-90,-160,50],[-30,-185,60],[40,-180,58],[95,-155,45],[0,-150,55]])o+=`<ellipse cx="${x}" cy="${y}" rx="${r*1.25}" ry="${r*.7}" fill="#9ab85a"/><ellipse cx="${x-8}" cy="${y-8}" rx="${r*.9}" ry="${r*.45}" fill="#b4cf73"/>`}
 if(kind==="sidr"){o=`<path d="M-10 0 Q-6 -60 -4 -100 L4 -100 Q6 -60 10 0Z" fill="${T}"/>`;
  for(const[x,y,r]of[[-60,-130,55],[50,-135,58],[0,-170,65],[-20,-110,50],[30,-105,48]])o+=`<circle cx="${x}" cy="${y}" r="${r}" fill="#4f7d3a"/><circle cx="${x-10}" cy="${y-12}" r="${r*.6}" fill="#67964a"/>`;
  if(g>=2)for(const[x,y]of[[-70,-120],[-20,-160],[30,-140],[70,-120],[0,-110],[45,-175],[-45,-150]])o+=`<circle cx="${x}" cy="${y}" r="7" fill="#e39a2a"/>`}
 if(kind==="rose"){for(const[x,y,r]of[[-55,-40,42],[50,-45,45],[0,-70,52],[-20,-30,40],[25,-28,40]])o+=`<circle cx="${x}" cy="${y}" r="${r}" fill="#55803f"/><circle cx="${x-8}" cy="${y-8}" r="${r*.55}" fill="#6f9a52"/>`;
  const fl=[[-60,-60],[40,-80],[0,-105],[60,-35],[-30,-25],[15,-50],[-80,-30],[80,-70],[-35,-90]].slice(0,g*3);for(const[x,y]of fl)o+=`<g transform="translate(${x} ${y})"><circle r="13" fill="#e07a9a"/><circle r="8" fill="#f2a3bb"/><circle r="4" fill="#c4466e"/></g>`}
 if(kind==="luban"){o=`<path d="M0 0 Q-10 -40 -6 -70 Q-40 -110 -70 -120 M-6 -70 Q20 -110 10 -150 M-6 -70 Q40 -90 70 -125" stroke="#c4ad8c" stroke-width="12" fill="none" stroke-linecap="round"/>`;
  for(const[x,y]of[[-75,-128],[10,-160],[75,-132],[-40,-110],[40,-105]])o+=`<ellipse cx="${x}" cy="${y}" rx="30" ry="16" fill="#7f9c4a"/><ellipse cx="${x+6}" cy="${y-5}" rx="18" ry="8" fill="#a2bd66"/>`;
  if(g>=3)for(const[x,y]of[[-20,-60],[5,-90]])o+=`<circle cx="${x}" cy="${y}" r="5" fill="#f4e7c4"/>`}
 return `<g transform="scale(${s})">${o}</g>`}

/* end of station: catch the falling drops to bring the place back to life */
const STK={ghaf:"جذورها تنزل عميقًا جدًا في الأرض لتصل إلى الماء.",sidr:"ثمرتها الصغيرة اللذيذة اسمها النبق.",rose:"منه يُصنع ماء الورد في الجبل الأخضر.",luban:"من صمغها يُصنع البخور العُماني."};
const stkSvg=k=>`<svg viewBox="-150 -255 300 290" aria-hidden="true"><ellipse cx="0" cy="8" rx="120" ry="18" fill="#d9c29b"/>${plant(k,3)}</svg>`;
const CLOUD=`<svg class="cloud" viewBox="0 0 300 120" aria-hidden="true"><path d="M60 110a40 40 0 0 1 6-80 56 56 0 0 1 104-14 44 44 0 0 1 76 28 34 34 0 0 1-6 66Z" fill="#f4f7fa"/><path d="M60 110a40 40 0 0 1 6-80" fill="none"/><ellipse cx="150" cy="104" rx="110" ry="10" fill="#dfe6ee"/></svg>`;
function bloom(){const p=H[S.h],n=S.drops[S.h],DUR=10000;let caught=0,alive=true,spawnT=0,lastSpawn=0,t0=performance.now();
 const life=()=>Math.min(3,n+caught*(3-n)/8);
 photo(p.img,p.pos,n,"linear-gradient(#0005,#0000 40%)",p.wide);
 view.innerHTML=`<div class="mid rain" id="rain">${CLOUD}<div class="ctr" id="ctr">0</div></div><div class="band">${guide("happy","التقط القطرات!")}<div class="inner center" style="justify-items:center">
 <h2>التقط القطرات قبل أن تصل إلى الأرض!</h2><div class="tbar"><i id="tb"></i></div></div></div>`;
 const rain=document.getElementById('rain'),ctr=document.getElementById('ctr'),tb=document.getElementById('tb'),drops=[];
 const spawn=()=>{const W=rain.clientWidth,d=document.createElement('button');d.className='fall';d.setAttribute('aria-label','قطرة');d.innerHTML=`<svg viewBox="0 0 24 30">${DROP()}</svg>`;
  const o={el:d,x:20+Math.random()*(W-110),y:120,v:(rain.clientHeight-120)/(2300+Math.random()*900)};d.style.left=o.x+"px";d.style.transform=`translateY(${o.y}px)`;
  d.addEventListener('pointerdown',e=>{e.preventDefault();if(!alive||o.dead)return;o.dead=1;caught++;d.classList.add('got');fx.drip();buzz(12);const c=center(d);burst(c[0],c[1],8,70);
   ctr.textContent=caught;S.score+=50;photo(p.img,p.pos,life(),"linear-gradient(#0005,#0000 40%)",p.wide);setTimeout(()=>d.remove(),350)});
  rain.appendChild(d);drops.push(o)};
 let prev=t0;const loop=now=>{if(!alive)return;const dt=now-prev;prev=now;const el=now-t0;tb.style.width=Math.max(0,100-el/DUR*100)+"%";
  if(el<DUR-1500&&now-lastSpawn>520){lastSpawn=now;spawn()}
  for(const o of drops){if(o.dead)continue;o.y+=o.v*dt;o.el.style.transform=`translateY(${o.y}px)`;if(o.y>rain.clientHeight){o.dead=1;o.el.remove()}}
  if(el>=DUR){alive=false;return done()}requestAnimationFrame(loop)};requestAnimationFrame(loop);
 function done(){drops.forEach(o=>o.el.remove());S.caught+=caught;hud(true);fx.bloom();buzz(40);burst(innerWidth/2,innerHeight*.3,40,innerWidth*.4);
  photo(p.img,p.pos,3,"linear-gradient(#0003,#0000 40%)",p.wide);play("bloom");
  view.querySelector('.band').innerHTML=`${guide("happy","رائع!")}<div class="inner center" style="justify-items:center;animation:up .5s">
  <h2>رائع! عادت الحياة إلى النباتات!</h2><p style="margin:0;opacity:.9">التقطت ${caught} ${caught===1?"قطرة":"قطرات"}… وربحت ملصقًا جديدًا!</p>
  <button class="btn light" id="cont">خذ ملصقك</button></div>`;
  document.getElementById('cont').onclick=()=>{fx.tap();hush();sticker()}}}

function sticker(){const p=H[S.h];
 view.innerHTML=`<div class="mid"><div class="sticker" id="stk">${stkSvg(p.kind)}</div></div><div class="band">${guide("happy")}<div class="inner center" style="justify-items:center">
 <span class="small">ملصق جديد لألبومك</span><h1 style="color:#fff;font-size:clamp(30px,5vw,44px)">${p.plant}</h1>
 <p style="margin:0;font-size:18px;max-width:520px">${STK[p.kind]}</p>
 <button class="btn light" id="put">ألصقه في ألبومي</button></div></div>`;
 fx.bloom();const s=document.getElementById('stk');setTimeout(()=>{const c=center(s);burst(c[0],c[1],24,170)},350);
 document.getElementById('put').onclick=e=>{e.currentTarget.disabled=true;fx.tap();buzz(20);
  const r=s.getBoundingClientRect(),ab=document.getElementById('albumBtn').getBoundingClientRect(),f=document.createElement('div');f.className='flysticker';f.innerHTML=stkSvg(p.kind);
  f.style.left=(r.left+r.width/2-60)+"px";f.style.top=(r.top+r.height/2-60)+"px";document.body.appendChild(f);s.style.visibility="hidden";
  requestAnimationFrame(()=>requestAnimationFrame(()=>{f.style.transform=`translate(${ab.left+ab.width/2-(r.left+r.width/2)}px,${ab.top+ab.height/2-(r.top+r.height/2)}px) scale(.2) rotate(360deg)`;f.style.opacity=".3"}));
  setTimeout(()=>{f.remove();if(!S.stickers.includes(p.kind))S.stickers.push(p.kind);hud(true);const a=document.getElementById('albumBtn');a.classList.remove('pulse');void a.offsetWidth;a.classList.add('pulse');fx.drip();
   S.h++;S.h<4?map():water()},950)}}

function openAlbum(){hush();const ov=document.createElement('div');ov.className='ov';
 ov.innerHTML=`<div class="album" role="dialog" aria-label="ألبوم الملصقات"><h2 class="center" style="color:var(--brown)">ألبوم نباتاتي</h2>
 <div class="agrid">${H.map(p=>{const has=S.stickers.includes(p.kind);return `<div class="aslot ${has?'':'no'}"><div class="sticker">${stkSvg(p.kind)}</div><span>${has?p.plant:"؟"}</span>${has?`<small>${STK[p.kind]}</small>`:`<small>${p.name}</small>`}</div>`}).join("")}</div>
 <button class="btn" id="closeA" style="justify-self:center">رجوع</button></div>`;
 document.body.appendChild(ov);const close=()=>{fx.tap();ov.remove()};ov.querySelector('#closeA').onclick=close;ov.onclick=e=>{if(e.target===ov)close()}}
document.getElementById('albumBtn').onclick=()=>{fx.tap();openAlbum()};

/* finale: the child waters the ground with the water they collected, and their own plant grows */
const CAN=`<svg viewBox="0 0 160 120" aria-hidden="true"><path d="M40 40h70v60a10 10 0 0 1-10 10H50a10 10 0 0 1-10-10Z" fill="#50631f"/><path d="M40 52h70" stroke="#7d9a35" stroke-width="6"/>
 <path d="M110 58 L150 30" stroke="#50631f" stroke-width="12" stroke-linecap="round"/><ellipse cx="152" cy="28" rx="9" ry="6" fill="#3a4916" transform="rotate(-35 152 28)"/><circle id="tip" cx="154" cy="27" r="1" fill="none"/>
 <path d="M48 40q27-30 54 0" stroke="#3a4916" stroke-width="8" fill="none"/><path d="M40 70q-24 0-24 18t24 18" stroke="#3a4916" stroke-width="8" fill="none"/></svg>`;
function water(){const total=S.drops.reduce((a,b)=>a+b,0)+S.caught,STEPS=4;let g=-1,busy=false;
 hud(true);photo("img/garden.jpg","72% 45%",2,"linear-gradient(#0006,#0002 60%)",0);
 view.innerHTML=`<div class="mid" style="justify-content:flex-end"><div class="plot"><button class="can wait" id="can" aria-label="اسقِ الأرض">${CAN}</button>
 <svg class="scene" viewBox="-200 -330 400 380" aria-hidden="true"><defs><radialGradient id="sg" cx="50%" cy="30%"><stop offset="0" stop-color="#c49a6a"/><stop offset="1" stop-color="#8a6440"/></radialGradient></defs>
 <ellipse cx="0" cy="22" rx="185" ry="42" fill="#00000030"/><ellipse class="soil" id="soil" cx="0" cy="10" rx="170" ry="38" fill="url(#sg)"/><ellipse id="wet" cx="0" cy="8" rx="0" ry="0" fill="#5a3d22" opacity=".85"/>
 <g class="gp" id="gp" transform="translate(0 6) scale(1.25)"><g><ellipse cx="0" cy="-4" rx="14" ry="10" fill="#7a4d2a"/><path d="M0 -12q4-10 12-12" stroke="#50631f" stroke-width="4" fill="none" stroke-linecap="round"/></g></g></svg></div></div>
 <div class="band">${guide("calm","اسقِ الأرض!")}<div class="inner center" style="justify-items:center">
 <h2>اسقِ الأرض بالماء الذي جمعته!</h2><p style="margin:0;opacity:.9">جمعت ${total} ${total===1?"قطرة":"قطرات"} في رحلتك. اضغط على الإبريق لتسقي البذرة.</p>
 <div class="dots" id="dots">${Array.from({length:STEPS},()=>"<i></i>").join("")}</div></div></div>`;
 const can=document.getElementById('can'),gp=document.getElementById('gp'),wet=document.getElementById('wet');
 can.onclick=()=>{if(busy||g>=STEPS-1)return;busy=true;can.classList.remove('wait');can.classList.add('pour');buzz(15);
  const sr=document.getElementById('soil').getBoundingClientRect();
  for(let i=0;i<14;i++)setTimeout(()=>{const tr=document.getElementById('tip').getBoundingClientRect(),sx=tr.left,sy=tr.top;const d=document.createElement('i');d.className='wdrop';d.style.left=sx+"px";d.style.top=sy+"px";document.body.appendChild(d);
   const tx=(sr.left+sr.width*(.4+Math.random()*.2))-sx,ty=(sr.top+sr.height*.4)-sy;
   const an=d.animate([{transform:"translate(0,0)",opacity:1},{transform:`translate(${tx}px,${ty}px)`,opacity:.9}],{duration:520,easing:"cubic-bezier(.4,0,1,1)"});an.onfinish=()=>d.remove()},300+i*45);
  for(let i=0;i<5;i++)note(900+Math.random()*900,.08,.05,.3+i*.09);
  setTimeout(()=>{g++;const k=g;wet.setAttribute('rx',40+k*40);wet.setAttribute('ry',10+k*8);
   gp.innerHTML=`<g>${plant("sidr",k)}</g>`;document.querySelectorAll('#dots i').forEach((d,i)=>d.classList.toggle('on',i<=k));fx.drip();
   can.classList.remove('pour');busy=false;
   if(k<STEPS-1){can.classList.add('wait');return}
   can.style.opacity=0;fx.bloom();buzz([30,50,30]);const c=center(gp);burst(c[0],c[1],40,240);photo("img/garden.jpg","72% 45%",3,"linear-gradient(#0004,#0000 50%)",0);play("bloom");
   const gd=view.querySelector('.guide');gd.className="guide happy";gd.innerHTML=seed("happy");{const bb=view.querySelector('.bubble');if(bb)bb.textContent="رائع!"}
   view.querySelector('.band .inner').innerHTML=`<h2>رائع! نبتت شجرتك وكبرت!</h2><p style="margin:0;opacity:.9">بالماء الذي جمعته في رحلتك، نبتت شجرة جديدة في الحديقة.</p><button class="btn light" id="cert">شهادتك</button>`;
   document.getElementById('cert').onclick=()=>{fx.tap();hush();finish()}},1100)}}

/* leaderboard: shared high scores (works when the game is served with its /api/scores endpoint) */
const API=(location.protocol.startsWith("http")?location.origin:"")+"/api/scores";
const BAD=["كلب","حمار","غبي","حيوان","زق","تبا","تافه","fuck","shit","sex","bitch","ass"];
const okName=n=>n.length>=2&&n.length<=14&&/^[؀-ۿa-zA-Z ]+$/.test(n)&&!BAD.some(w=>n.toLowerCase().includes(w));
function lbHTML(top,meId,rank,total){
 if(!top||!top.length)return `<p class="note">كن أول بطل في اللوحة!</p>`;
 const rows=top.slice(0,10).map((s,i)=>`<li class="${s.id===meId?'me':''}"><b>${i+1}</b><span>${esc(s.name)}</span><em>${Number(s.score)||0}</em></li>`).join("");
 const mine=rank&&rank>10?`<p class="note">ترتيبك ${rank} من ${total}</p>`:"";
 return `<ol>${rows}</ol>${mine}`}
async function lbLoad(el){el.innerHTML=`<h3>لوحة الأبطال</h3><p class="note">جارٍ التحميل…</p>`;
 try{const r=await fetch(API,{cache:"no-store"});if(!r.ok)throw 0;const d=await r.json();el.innerHTML=`<h3>لوحة الأبطال</h3>`+lbHTML(d.top)}
 catch(e){el.innerHTML=`<h3>لوحة الأبطال</h3><p class="note">لوحة الأبطال غير متاحة الآن.</p>`}}
async function lbSubmit(el){el.innerHTML=`<h3>لوحة الأبطال</h3><p class="note">جارٍ تسجيل نتيجتك…</p>`;
 try{const r=await fetch(API,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:S.name,score:S.score,right:S.right})});
  if(!r.ok)throw 0;const d=await r.json();el.innerHTML=`<h3>لوحة الأبطال</h3>`+lbHTML(d.top,d.id,d.rank,d.total)}
 catch(e){lbLoad(el)}}
function openBoard(){const ov=document.createElement('div');ov.className='ov';
 ov.innerHTML=`<div class="album" role="dialog" aria-label="لوحة الأبطال"><div class="lb" id="lbo"></div><button class="btn" id="closeB" style="justify-self:center">رجوع</button></div>`;
 document.body.appendChild(ov);lbLoad(ov.querySelector('#lbo'));const close=()=>{fx.tap();ov.remove()};ov.querySelector('#closeB').onclick=close;ov.onclick=e=>{if(e.target===ov)close()}}

function finish(){hud(false);fx.end();const n=12,r=S.right,st=r>=10?3:r>=6?2:1;
 const title=st===3?"مستكشف ذهبي":st===2?"مستكشف فضّي":"مستكشف صغير";photo("img/night.jpg","center",3,"linear-gradient(#0004,#0006)");
 const star=on=>`<svg class="${on?'':'off'}" viewBox="0 0 24 24"><path d="M12 2l3 6.6 7 .8-5.2 4.8 1.4 7L12 17.8 5.8 21.2l1.4-7L2 9.4l7-.8z" fill="#e7b33a" stroke="#a87a10"/></svg>`;
 view.innerHTML=`<div class="mid"><div class="card cert"><img class="lg" src="img/logo.png" alt="حديقة النباتات العُمانية">
 <h1 style="font-size:clamp(28px,5vw,42px)">أحسنت يا ${esc(S.name)}!</h1>
 <div class="stars">${[0,1,2].map(i=>star(i<st)).join("")}</div>
 <div><b style="color:var(--olive);font-size:20px">لقبك: ${title}</b><br><span class="muted">${S.score} نقطة · ${r} إجابات صحيحة من ${n}</span></div>
 <div class="certStk">${H.map(p=>`<div class="sticker" title="${p.plant}">${stkSvg(p.kind)}</div>`).join("")}</div>
 <span class="muted">أعدت الحياة إلى أربع محطات، وجمعت ${S.stickers.length} ملصقات</span>
 <div class="facts"><div><strong>+1,457</strong><span>نوعًا من النباتات العُمانية</span></div><div><strong>8</strong><span>بيئات نباتية</span></div><div><strong>+75</strong><span>نوعًا مستوطنًا</span></div><div><strong>496</strong><span>هكتارًا محمية طبيعية</span></div></div>
 <div class="lb" id="lbf"></div>
 <button class="btn" id="again">رحلة جديدة</button></div></div>`;
 {const el=document.getElementById('lbf');S.named?lbSubmit(el):lbLoad(el)}
 play("ok0");buzz([30,50,30]);[0,500,1000].forEach(t=>setTimeout(()=>burst(innerWidth/2,innerHeight*.35,40,innerWidth*.45),t));
 document.getElementById('again').onclick=()=>{fx.tap();home()}}

/* preload the photos behind a short splash so nothing pops in */
{const imgs=["img/night.jpg","img/garden.jpg",...H.map(p=>p.img),"img/logo.png"],lb=document.getElementById('lb'),ld=document.getElementById('loader');let done=0;const t0=Date.now();
 const fin=()=>{setTimeout(()=>{ld.style.opacity=0;setTimeout(()=>ld.remove(),500)},Math.max(0,700-(Date.now()-t0)))};
 const step=()=>{done++;lb.style.width=(done/imgs.length*100)+"%";if(done===imgs.length)fin()};
 imgs.forEach(s=>{const i=new Image();i.onload=i.onerror=step;i.src=s});setTimeout(()=>{if(document.getElementById('loader'))fin()},6000);home()}
}
