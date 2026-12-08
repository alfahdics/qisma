{
const FACES=['😀','😎','🤠','🥳','😇','🤓','🧐','😏','🤩','😴','🧔','👳‍♂️','👨','👩','🧕','👦','👧','👴','👵','🦁','🐯','🐼','🐵','🦊','🐸','🐱','🐶','🦅','🐪','🐢','🦈','👻'];
const MCOL=['#ff6b5b','#0e9f9a','#ffb627','#2f80ed','#e5487f','#7cb518','#ff8c42','#00a6d6','#c2185b','#5c6bc0','#8d6e63','#26a69a'];
const GEMO=['✈️','🏖️','🏕️','🚗','🏠','🍽️','🎉','⛰️','🌴','🕌','⚽','🎮','🛒','👨‍👩‍👧‍👦','💼','🎓','🐫','🌙'];
const GCOL=['#0e9f9a','#2f80ed','#ff6b5b','#ffb627','#e5487f','#7cb518','#a0522d','#5c6bc0','#ff8c42','#00a6d6'];
const THEMES={
 lagoon:{n:['بحر','Lagoon'],l:['#eaf7f5','#ffffff','#0f2a2e','#5b7377','#d3e7e4'],d:['#0b1d20','#13292d','#e8f6f4','#8fb0b3','#22403f'],p:'#0e9f9a',t:['#0e9f9a','#2f80ed','#ff6b5b','#ffb627','#e5487f']},
 sunset:{n:['غروب','Sunset'],l:['#fff1e8','#ffffff','#2e1610','#7d5a4f','#f3dccf'],d:['#1d110d','#2a1913','#fbeae2','#b8968a','#45291f'],p:'#ff5a36',t:['#ff5a36','#e5487f','#ffb627','#c2185b','#ff8c42']},
 dates:{n:['تمر','Dates'],l:['#f6efe6','#fffaf3','#2b1a10','#7c6352','#e7d8c6'],d:['#1a120c','#251a12','#f5e9dc','#b39a86','#3b2a1d'],p:'#a0522d',t:['#a0522d','#d98e04','#6b8e23','#c0392b','#8d6e63']},
 mint:{n:['نعناع','Mint'],l:['#ecf8ef','#ffffff','#10281a','#567262','#d2eadb'],d:['#0c1a12','#13261b','#e6f6ec','#8fb39d','#21402d'],p:'#1f9d55',t:['#1f9d55','#00a6d6','#7cb518','#ff8c42','#26a69a']},
 rose:{n:['ورد','Rose'],l:['#fdeef3','#ffffff','#2e1020','#7f5468','#f3d6e1'],d:['#1d0d15','#2a1420','#fbe7ef','#bd8fa4','#45213a'],p:'#e5487f',t:['#e5487f','#ff6b5b','#ff8fb1','#ffb627','#c2185b']},
 ocean:{n:['محيط','Ocean'],l:['#eaf2fd','#ffffff','#0d1f36','#566a83','#d3e1f3'],d:['#0a1424','#111f33','#e6eefa','#8ea3bd','#22344f'],p:'#2f80ed',t:['#2f80ed','#00a6d6','#0e9f9a','#ffb627','#ff6b5b']},
 candy:{n:['حلاوة','Candy'],l:['#fff8e6','#ffffff','#2b2200','#7a6a3a','#f2e6c2'],d:['#17140a','#221e10','#fff6d8','#bfb08a','#3d3620'],p:'#ff6b5b',t:['#ff6b5b','#2f80ed','#7cb518','#ffb627','#e5487f']},
 night:{n:['ليل','Night'],l:['#10131a','#181c26','#eef1f8','#97a0b5','#2a3040'],d:['#0a0c12','#141822','#eef1f8','#97a0b5','#262c3b'],p:'#4fc1c6',t:['#4fc1c6','#7aa2ff','#ff7a70','#f7c948','#ff7ab6']}
};
const DEFCATS=[['food','🍔','#ff8c42'],['trans','🚗','#2f80ed'],['fuel','⛽','#5c6bc0'],['stay','🏨','#0e9f9a'],['shop','🛍️','#e5487f'],['fun','🎡','#ffb627'],['bills','🧾','#7cb518'],['other','📦','#8d99ae']];
const LKEYS=['app','home','bal','log','stats','set','add','pay','settle'];
const OLD_AR={app:'قسمة',home:'مجموعاتي',bal:'الأرصدة',log:'السجل',stats:['الرسوم','الإحصائيات'],set:'الإعدادات',add:'مصروف جديد',pay:'تسديد',settle:'التسوية'};
const KID='_k';
const ICON={bal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3v18M5 7h14M5 7l-3 7a3 3 0 006 0zM19 7l-3 7a3 3 0 006 0zM8 21h8"/></svg>',log:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>',stats:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',set:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/></svg>',back:'<svg class="flip" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M9 6l6 6-6 6"/></svg>'};

const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const col=c=>/^#[0-9a-f]{3,8}$/i.test(c||'')?c:'#8d99ae';
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const pad=n=>String(n).padStart(2,'0');
const dkey=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const today=()=>dkey(new Date());
const pD=s=>{const [y,m,d]=String(s).split('-').map(Number);return new Date(y,(m||1)-1,d||1)};
const addD=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);
const num=s=>{const v=parseFloat(String(s??'').replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/[٫,]/g,'.').replace(/[^\d.\-]/g,''));return isFinite(v)?v:NaN};
const clone=o=>JSON.parse(JSON.stringify(o));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const genCode=()=>{const A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';const r=new Uint32Array(10);crypto.getRandomValues(r);return Array.from(r,x=>A[x%A.length]).join('')};

/* ---------- state ---------- */
function defSettings(){const l=(navigator.language||'ar').toLowerCase().startsWith('ar')?'ar':'en';return{lang:l,myName:'',theme:'lagoon',mode:'auto',accent:'',anim:true,labels:{},cats:DEFCATS.map(([k,e,c])=>({id:k,k,name:'',emoji:e,color:c})),lastBackup:0}}
let S={groups:{},settings:defSettings(),cloud:{}};
let R={g:null,tab:'bal'},statRange='30',SEL=-1,DAYS=[],logQ='',logCat='',F=null;
let FB=null,pendingJoin=null;
const UNS={},ROLES={},PRIV={};

const lang=()=>S.settings.lang==='en'?'en':'ar';
function t(k,...a){const D=QI18N[lang()];let s=D[k]!==undefined?D[k]:(QI18N.ar[k]!==undefined?QI18N.ar[k]:k);if(typeof s!=='string')return s;return s.replace(/\{(\d)\}/g,(_,i)=>a[+i]??'')}
const L=k=>S.settings.labels[k]||(k==='app'?t('app'):t('L_'+k));
const cname=c=>c.name||t('cat_'+(c.k||'other'));

function normS(s){const d=defSettings();s=Object.assign(d,s||{});s.lang=s.lang==='en'?'en':'ar';s.labels=Object.assign({},s.labels||{});
 for(const k of LKEYS){const v=s.labels[k];const o=OLD_AR[k];if(!v||(Array.isArray(o)?o.includes(v):o===v))delete s.labels[k]}
 if(!Array.isArray(s.cats)||!s.cats.length)s.cats=d.cats;
 s.cats=s.cats.map(c=>{const df=DEFCATS.find(x=>x[0]===c.id);const k=c.k||(df?df[0]:'');let name=String(c.name||'');if(df&&QI18N.ar['cat_'+df[0]]===name)name='';return{id:String(c.id||uid()),k,name,emoji:String(c.emoji||'📦'),color:col(c.color)}});
 if(!s.cats.some(c=>c.id==='other'))s.cats.push({id:'other',k:'other',name:'',emoji:'📦',color:'#8d99ae'});
 if(!THEMES[s.theme])s.theme='lagoon';s.myName=String(s.myName||'').slice(0,30);return s}
function normG(g,id){g.id=id||g.id;g.name=String(g.name||'—');g.emoji=String(g.emoji||'✈️');g.color=col(g.color);
 g.base=g.base&&g.base.name?{name:String(g.base.name),dec:Math.min(3,Math.max(0,+g.base.dec||0))}:{name:'ر.ع.',dec:3};
 g.curs=(g.curs||[]).map(c=>({id:String(c.id),name:String(c.name),rate:+c.rate||1}));
 g.members=(g.members||[]).map(m=>({id:String(m.id),name:String(m.name||'?'),face:String(m.face||'😀'),color:col(m.color)}));
 g.kitty={on:!!(g.kitty&&g.kitty.on),name:String((g.kitty&&g.kitty.name)||'')};
 g.exps=(g.exps||[]).map(e=>({id:String(e.id),desc:String(e.desc||''),amt:+e.amt||0,cn:String(e.cn||''),rate:+e.rate||1,base:+e.base||0,payer:String(e.payer||''),shares:e.shares||{},cat:String(e.cat||'other'),date:String(e.date||today()),ts:+e.ts||0}));
 g.pays=(g.pays||[]).map(p=>({id:String(p.id),from:String(p.from||''),to:String(p.to||''),amt:+p.amt||0,cn:String(p.cn||''),rate:+p.rate||1,base:+p.base||0,date:String(p.date||today()),ts:+p.ts||0}));
 g.created=+g.created||Date.now();g.updated=+g.updated||g.created;g.cloud=!!g.cloud;g.role=g.role||(g.cloud?'viewer':'owner');return g}
const toMap=a=>{const m={};a.forEach(x=>m[x.id]=x);return m};
function toCloud(g){const d=clone(g);delete d.cloud;delete d.role;delete d.id;d.exps=toMap(d.exps);d.pays=toMap(d.pays);return d}
function fromCloud(d,gid){d=clone(d);d.exps=Object.values(d.exps||{}).sort((a,b)=>(a.ts||0)-(b.ts||0));d.pays=Object.values(d.pays||{}).sort((a,b)=>(a.ts||0)-(b.ts||0));d.cloud=true;d.role=(S.cloud[gid]||{}).role||'viewer';return normG(d,gid)}

function lsLoad(){try{let x=JSON.parse(localStorage.getItem('qisma.v3')||'null');if(!x)x=JSON.parse(localStorage.getItem('qisma.v2')||'null');
 if(x){S.settings=normS(x.settings);S.cloud=x.cloud&&typeof x.cloud==='object'?x.cloud:{};S.groups={};for(const k in x.groups||{}){const g=normG(x.groups[k],k);if(g.cloud&&!S.cloud[k])continue;if(g.cloud)g.role=S.cloud[k].role;S.groups[k]=g}}}catch(e){console.warn(e)}}
function lsSave(){try{localStorage.setItem('qisma.v3',JSON.stringify(S))}catch(e){}}
function commit(g,patch){g.updated=Date.now();S.groups[g.id]=g;lsSave();
 if(!g.cloud)return;if(!FB){toast(t('fbErr'),'⚠️');return}
 const p={updated:g.updated};for(const k in patch){const v=patch[k];p[k]=v===null?FB.deleteField():clone(v)}
 FB.updateDoc(FB.doc(FB.db,'groups',g.id),p).catch(e=>{console.warn(e);toast(t(e&&e.code==='permission-denied'?'viewOnly':'saveFail'),'⚠️')})}
const canEdit=g=>!g.cloud||g.role==='owner'||g.role==='editor';

/* ---------- theme & language ---------- */
function isDark(){const m=S.settings.mode;if(S.settings.theme==='night'||m==='dark')return true;if(m==='light')return false;return matchMedia('(prefers-color-scheme: dark)').matches}
function applyTheme(){const T=THEMES[S.settings.theme]||THEMES.lagoon,dk=isDark(),c=dk?T.d:T.l,r=document.documentElement,st=r.style;st.colorScheme=dk?'dark':'light';
 ['--bg','--card','--ink','--mut','--line'].forEach((k,i)=>st.setProperty(k,c[i]));st.setProperty('--p',col(S.settings.accent||T.p));T.t.forEach((x,i)=>st.setProperty('--t'+(i+1),x));
 st.setProperty('--ok',dk?'#4ade80':'#1f9d55');st.setProperty('--bad',dk?'#ff7a70':'#e0413a');document.body.classList.toggle('noanim',!S.settings.anim);
 const tc=document.querySelector('meta[name=theme-color]');if(tc)tc.content=c[0];
 r.lang=lang();r.dir=lang()==='ar'?'rtl':'ltr';document.title=L('app')}

/* ---------- money & math ---------- */
const p10=g=>Math.pow(10,g.base.dec);
const rnd=(g,v)=>Math.round(v*p10(g))/p10(g);
const eps=g=>0.5/p10(g);
const fmt=(g,v)=>{const d=g.base.dec;const s=Math.abs(v)<eps(g)?0:v;return(s<0?'−':'')+Math.abs(s).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d})};
const isOMR=g=>/^(ر\.?\s?ع\.?|omr|r\.?o\.?|ريال(\s?عماني)?|rial)$/i.test(String(g.base.name).trim());
const sym=g=>isOMR(g)?'<i class="omr" role="img" aria-label="OMR"></i>':' '+esc(g.base.name);
const money=(g,v)=>'<span class="num">'+fmt(g,v)+'</span>'+sym(g);
const curT=g=>isOMR(g)?(lang()==='ar'?'ر.ع.':'OMR'):g.base.name;
const moneyT=(g,v)=>fmt(g,v)+' '+curT(g);
const short=v=>v>=1e6?(v/1e6).toFixed(1)+'M':v>=1e3?(v/1e3).toFixed(v>=1e4?0:1)+'k':String(+v.toFixed(v<10?1:0));
const kName=g=>g.kitty.name||t('kitty');
const kMem=g=>({id:KID,name:kName(g),face:'💰',color:'#e8a317'});
const hasK=g=>g.kitty.on||g.exps.some(e=>e.payer===KID)||g.pays.some(p=>p.from===KID||p.to===KID);
const parties=g=>hasK(g)?g.members.concat([kMem(g)]):g.members;
function mem(g,id){if(id===KID)return kMem(g);return g.members.find(m=>m.id===id)||{id,name:'?',face:'❔',color:'#8d99ae'}}
function cat(id){const c=S.settings.cats;return c.find(x=>x.id===id)||c.find(x=>x.id==='other')||{id:'other',k:'other',name:'',emoji:'📦',color:'#8d99ae'}}
function calc(g){const b={};parties(g).forEach(m=>b[m.id]={paid:0,share:0,sent:0,recv:0,net:0});
 for(const e of g.exps){if(b[e.payer])b[e.payer].paid+=e.base;let s=0;for(const k in e.shares)if(b[k]&&k!==KID)s+=+e.shares[k]||0;if(!s)continue;for(const k in e.shares)if(b[k]&&k!==KID)b[k].share+=e.base*(+e.shares[k]||0)/s}
 for(const p of g.pays){if(b[p.from])b[p.from].sent+=p.base;if(b[p.to])b[p.to].recv+=p.base}
 for(const k in b){const x=b[k];x.net=x.paid-x.share+x.sent-x.recv}return b}
function settle(g,b){const e=eps(g),cr=[],dr=[];for(const m of parties(g)){const n=b[m.id].net;if(n>e)cr.push({id:m.id,v:n});else if(n<-e)dr.push({id:m.id,v:-n})}
 cr.sort((a,c)=>c.v-a.v);dr.sort((a,c)=>c.v-a.v);const out=[];let i=0,j=0;
 while(i<dr.length&&j<cr.length){const x=Math.min(dr[i].v,cr[j].v);if(x>e)out.push({from:dr[i].id,to:cr[j].id,v:rnd(g,x)});dr[i].v-=x;cr[j].v-=x;if(dr[i].v<=e)i++;if(cr[j].v<=e)j++}return out}
function kStats(g){let inn=0,out=0,sp=0;g.pays.forEach(p=>{if(p.to===KID)inn+=p.base;if(p.from===KID)out+=p.base});g.exps.forEach(e=>{if(e.payer===KID)sp+=e.base});return{inn,out,sp,left:inn-out-sp}}
const total=g=>g.exps.reduce((a,e)=>a+e.base,0);
const mood=(g,n)=>n>eps(g)?'🤑':n<-eps(g)?'😬':'😌';
const av=(m,cls='',md='')=>`<span class="av ${cls}" style="--c:${col(m.color)}">${esc(m.face)}${md?`<i class="md">${md}</i>`:''}</span>`;
const stack=(g,n=5)=>`<span class="stack">${g.members.slice(0,n).map(m=>av(m,'s')).join('')}${g.members.length>n?`<span class="av s" style="--c:#8d99ae;font-size:12px">+${g.members.length-n}</span>`:''}</span>`;
function dayName(s){const tk=today(),y=dkey(addD(new Date(),-1));if(s===tk)return t('today');if(s===y)return t('yesterday');try{return new Intl.DateTimeFormat(lang()==='ar'?'ar-OM-u-nu-latn':'en-GB',{weekday:'long',day:'numeric',month:'long'}).format(pD(s))}catch(e){return s}}

/* ---------- fx ---------- */
const motion=()=>S.settings.anim&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
function confetti(){if(!motion())return;const fx=$('#fx');const cs=THEMES[S.settings.theme].t;for(let i=0;i<60;i++){const e=document.createElement('i');e.style.left=Math.random()*100+'vw';e.style.background=cs[i%cs.length];e.style.animationDelay=Math.random()*.5+'s';e.style.animationDuration=1.4+Math.random()*1.2+'s';fx.appendChild(e);setTimeout(()=>e.remove(),3200)}}
function burst(ch){if(!motion())return;const fx=$('#fx');for(let i=0;i<7;i++){const e=document.createElement('b');e.textContent=ch;e.style.left=(35+Math.random()*30)+'vw';e.style.bottom='90px';e.style.animationDelay=i*.07+'s';fx.appendChild(e);setTimeout(()=>e.remove(),1800)}}
let tT=0,UNDO=null;function toast(msg,emo='✨',undo){const tb=$('#toast');tb.innerHTML=`<div class="t"><span class="e">${esc(emo)}</span><span>${esc(msg)}</span>${undo?`<button data-act="undo">${esc(t('undo'))}</button>`:''}</div>`;UNDO=undo||null;clearTimeout(tT);tT=setTimeout(()=>{tb.innerHTML='';UNDO=null},undo?6000:2800)}

/* ---------- sheet ---------- */
function openSheet(h){const sh=$('#sheet'),on=$('#sw').classList.contains('on'),top=sh.scrollTop;sh.style.animation=on?'none':'';sh.innerHTML='<div class="grab"></div>'+h;$('#sw').classList.add('on');document.body.style.overflow='hidden';if(on)sh.scrollTop=top}
function closeSheet(){$('#sw').classList.remove('on');document.body.style.overflow='';F=null}
function confirmSheet(msg,ok,fn){F={t:'confirm',fn};openSheet(`<div class="empty" style="padding:10px"><div class="big">😟</div><h3>${esc(msg)}</h3></div><div class="btns"><button class="btn ghost" data-act="close">${esc(t('no'))}</button><button class="btn danger" data-act="confirm-ok">${esc(ok)}</button></div>`)}

/* ---------- routing ---------- */
function readHash(){const h=location.hash.slice(1);const j=/^join-([A-Za-z0-9]{6,20})$/.exec(h);if(j){pendingJoin=j[1].toUpperCase();history.replaceState(null,'',location.pathname+location.search);R.g=null;return}
 const m=/^g-([a-z0-9]+)$/.exec(h);R.g=m&&S.groups[m[1]]?m[1]:null;if(!R.g)R.tab='bal'}
function go(id,tab){R.g=id;R.tab=tab||'bal';const h=id?'#g-'+id:'';if(location.hash!==h){if(h)location.hash=h;else history.replaceState(null,'',location.pathname+location.search)}render();scrollTo(0,0)}
addEventListener('hashchange',()=>{readHash();render();if(pendingJoin)joinSheet(pendingJoin)});

/* ---------- render ---------- */
function render(){const g=R.g&&S.groups[R.g];if(R.g&&!g)R.g=null;renderTop(g);$('#view').innerHTML=g?groupView(g):homeView();renderNav(g);if(g&&R.tab==='stats')requestAnimationFrame(drawDaily)}
function softRender(){const a=document.activeElement;if(a&&$('#view').contains(a)&&/INPUT|SELECT|TEXTAREA/.test(a.tagName))return;render()}
function renderTop(g){const tp=$('#top');if(g)tp.innerHTML=`<button class="ib" data-act="home" aria-label="back">${ICON.back}</button><span style="font-size:26px">${esc(g.emoji)}</span><h1>${esc(g.name)}</h1>${stack(g,4)}`;
 else tp.innerHTML=`<h1>${esc(L('app'))}</h1><button class="ib" data-act="settings" aria-label="settings">${ICON.set}</button>`}
function renderNav(g){const n=$('#nav');if(!g){n.style.display='none';return}n.style.display='block';
 const tb=(k,i)=>`<button class="nb${R.tab===k?' on':''}" style="--c:var(--t${i})" data-act="tab" data-tab="${k}">${ICON[k]}<span>${esc(L(k))}</span></button>`;
 n.firstElementChild.innerHTML=tb('bal',1)+tb('log',2)+(canEdit(g)?`<button class="fab" data-act="add" aria-label="${esc(L('add'))}">＋</button>`:'<span></span>')+tb('stats',4)+tb('set',5)}

function homeView(){const gs=Object.values(S.groups).sort((a,b)=>b.updated-a.updated);const all=gs.reduce((a,g)=>a+g.exps.length,0);
 let h=`<section class="hero pop"><span class="coins">💸</span><h2>${esc(L('home'))}</h2><div class="bigv"><span class="num">${gs.length}</span> ${esc(gs.length===1?t('group1'):t('groupN'))}</div><div style="opacity:.9">${esc(t('nExp',all))}</div></section>`;
 if(!gs.length)h+=`<div class="empty"><div class="big">🧳</div><h2>${esc(t('noGroups'))}</h2><p class="mut">${esc(t('noGroupsP'))}</p></div>`;
 h+=gs.map((g,i)=>{const b=calc(g),rem=settle(g,b).reduce((a,x)=>a+x.v,0);return `<button class="gcard pop" style="--gc:${g.color};animation-delay:${i*.05}s" data-act="open" data-id="${esc(g.id)}"><div class="row"><span class="ge">${esc(g.emoji)}</span><div class="sp"><b>${esc(g.name)}${g.cloud?`<span class="badge">${esc(t('role_'+g.role))}</span>`:''}</b><div class="mut">${t('totalX',money(g,total(g)))}</div></div>${stack(g,3)}</div><div class="row" style="margin-top:10px;font-size:14px">${g.exps.length?(rem>eps(g)?`<span>😬 ${t('leftToSettle',money(g,rem))}</span>`:`<span class="pos">🎉 ${esc(t('allSettled'))}</span>`):`<span class="mut">${esc(t('noExp'))}</span>`}${hasK(g)?`<span class="sp"></span><span>💰 ${money(g,kStats(g).left)}</span>`:''}</div></button>`}).join('');
 h+=`<div class="btns"><button class="btn" style="min-height:54px;font-size:17px;flex:2 1 200px" data-act="newgroup">${esc(t('newGroup'))}</button>${window.QISMA_FB?`<button class="btn soft" style="min-height:54px" data-act="join">${esc(t('joinCode'))}</button>`:''}</div>`;
 return h}

function groupView(g){let h=g.cloud&&!canEdit(g)?`<div class="ro">${esc(t('viewOnly'))}</div>`:'';
 if(R.tab==='bal')h+=balView(g);else if(R.tab==='log')h+=logView(g);else if(R.tab==='stats')h+=statsView(g);else h+=setView(g);return h}

function kittyCard(g){const k=kStats(g),ed=canEdit(g);const low=k.left<-eps(g)||(k.inn>0&&k.left<=eps(g));const pct=k.inn>0?Math.max(0,Math.min(100,k.left/k.inn*100)):0;
 return `<div class="kit pop${low?' low':''}"><span class="pig">💰</span><div style="font-weight:600">${esc(kName(g))} · ${esc(t('kittyLeft'))}</div><div class="big">${money(g,k.left)}</div><div class="m"><i style="width:${pct}%"></i></div><div style="font-size:14px">${t('kittyIn',money(g,k.inn))} · ${t('kittySpent',money(g,k.sp))}${k.out?' · ↩ '+money(g,k.out):''}</div>${k.left<-eps(g)?`<div style="font-weight:600;margin-top:4px">⚠️ ${t('kittyOver',money(g,-k.left))}</div>`:k.inn>0&&k.left<=eps(g)?`<div style="font-weight:600;margin-top:4px">🫙 ${esc(t('kittyEmpty'))}</div>`:''}${ed?`<button class="btn" style="margin-top:10px" data-act="kadd">${esc(t('kittyAdd'))}</button>`:''}</div>`}

function balView(g){const b=calc(g),st=settle(g,b),tot=total(g),ed=canEdit(g);let h='';
 if(!g.members.length)return `<div class="empty"><div class="big">👥</div><h2>${esc(t('addMembersFirst'))}</h2>${ed?`<button class="btn" data-act="tab" data-tab="set">${esc(t('addMembers'))}</button>`:''}</div>`;
 h+=`<section class="hero pop" style="background:linear-gradient(135deg,${g.color},var(--t2))"><span class="coins">${esc(g.emoji)}</span><h2>${esc(t('totalSpent'))}</h2><div class="bigv">${money(g,tot)}</div><div style="opacity:.92">${esc(t('expMem',g.exps.length,g.members.length))}</div></section>`;
 if(hasK(g))h+=kittyCard(g);
 h+=`<div class="mood" id="moods">${g.members.map((m,i)=>{const n=b[m.id].net;return `<div class="mcard pop" style="animation-delay:${i*.05}s">${av(m,'l',mood(g,n))}<div class="nm">${esc(m.name)}</div><div class="v ${n>eps(g)?'pos':n<-eps(g)?'neg':''}">${n>eps(g)?'+':''}${money(g,n)}</div><div class="mut" style="font-size:12px">${esc(n>eps(g)?t('owed'):n<-eps(g)?t('owes'):t('settled'))}</div></div>`}).join('')}</div>`;
 h+=`<div class="card" style="margin-top:14px"><h2>${esc(L('settle'))}</h2>`;
 if(!st.length)h+=g.exps.length?`<div class="party"><div class="big">🎉</div><h2>${esc(t('partyT'))}</h2><p class="mut">${esc(t('partyP'))}</p></div>`:`<p class="mut">${esc(t('firstExp'))}</p>`;
 else h+=st.map((x,i)=>{const a=mem(g,x.from),c=mem(g,x.to);return `<div class="tr">${av(a)}<div class="arr">${esc(t('paysTo',a.name,c.name))}<b>${money(g,x.v)}</b></div>${av(c)}${ed?`<button class="btn soft" style="min-height:40px;padding:6px 12px" data-act="settle" data-i="${i}">${esc(t('paid'))}</button>`:''}</div>`}).join('');
 h+='</div><div class="btns">';
 if(ed)h+=`<button class="btn soft" data-act="pay">🤝 ${esc(L('pay'))}</button>`;
 h+=`<button class="btn soft" data-act="summary">${esc(t('summary'))}</button><button class="btn soft" data-act="csv">${esc(t('csv'))}</button></div>`;
 h+=`<div class="card" style="margin-top:14px"><h2>${esc(t('details'))}</h2>${g.members.map(m=>{const x=b[m.id];return `<div class="tr">${av(m,'s')}<div class="sp" style="font-size:14px"><b>${esc(m.name)}</b><div class="mut">${t('detailLine',money(g,x.paid),money(g,x.share))}${x.sent||x.recv?t('detailPay',money(g,x.sent),money(g,x.recv)):''}</div></div></div>`}).join('')}</div>`;
 return h}

function itemsOf(g){return g.exps.map(e=>({k:'e',d:e.date,ts:e.ts,x:e})).concat(g.pays.map(p=>({k:'p',d:p.date,ts:p.ts,x:p}))).sort((a,b)=>(b.d||'').localeCompare(a.d||'')||b.ts-a.ts)}
const subAmt=(x)=>x.cn?`<small class="num">${x.amt} ${esc(x.cn)}${x.rate!==1?' × '+x.rate:''}</small>`:'';
function logView(g){const ed=canEdit(g);let h=`<div class="row" style="margin-bottom:10px"><input id="logq" type="search" placeholder="${esc(t('search'))}" value="${esc(logQ)}"></div><div class="chips" style="margin-bottom:6px;flex-wrap:nowrap;overflow-x:auto;padding-bottom:4px"><button class="chip${logCat?'':' on'}" data-act="logcat" data-id="">${esc(t('all'))}</button>${S.settings.cats.map(c=>`<button class="chip${logCat===c.id?' on':''}" style="--c:${c.color};flex:none" data-act="logcat" data-id="${esc(c.id)}">${esc(c.emoji)} ${esc(cname(c))}</button>`).join('')}</div>`;
 const q=logQ.trim().toLowerCase();const it=itemsOf(g).filter(o=>{if(logCat&&(o.k!=='e'||cat(o.x.cat).id!==logCat))return false;if(!q)return true;const s=o.k==='e'?o.x.desc+' '+mem(g,o.x.payer).name+' '+cname(cat(o.x.cat)):mem(g,o.x.from).name+' '+mem(g,o.x.to).name;return s.toLowerCase().includes(q)});
 if(!it.length)return h+`<div class="empty"><div class="big">${g.exps.length?'🤷':'📝'}</div><p class="mut">${esc(g.exps.length?t('noMatch'):t('logEmpty'))}</p></div>`;
 let last='';for(const o of it){if(o.d!==last){last=o.d;const dt=it.filter(z=>z.k==='e'&&z.d===o.d).reduce((a,z)=>a+z.x.base,0);h+=`<div class="day"><span>${esc(dayName(o.d))}</span><span>${dt?money(g,dt):''}</span></div>`}
  if(o.k==='e'){const e=o.x,c=cat(e.cat),p=mem(g,e.payer);const n=Object.keys(e.shares).filter(k=>+e.shares[k]>0).length;
   h+=`<button class="it" data-act="${ed?'edit':'noop'}" data-id="${esc(e.id)}"><span class="ce" style="--c:${c.color}">${esc(c.emoji)}</span><span class="tx"><b>${esc(e.desc||cname(c))}</b><span class="mut">${esc(p.face)} ${esc(t('paidBy',p.name,n))}</span></span><span class="am">${money(g,e.base)}${subAmt(e)}</span></button>`}
  else{const p=o.x,a=mem(g,p.from),c=mem(g,p.to);const lbl=p.to===KID?t('putIn',a.name,c.name):p.from===KID?t('takeOut',a.name,c.name):t('sentTo',a.name,c.name);
   h+=`<button class="it pay" data-act="${ed?'editpay':'noop'}" data-id="${esc(p.id)}"><span class="ce" style="--c:${p.to===KID||p.from===KID?'#e8a317':'var(--ok)'}">${p.to===KID||p.from===KID?'💰':'🤝'}</span><span class="tx"><b>${esc(lbl)}</b><span class="mut">${esc(a.face)} → ${esc(c.face)}</span></span><span class="am pos">${money(g,p.base)}${subAmt(p)}</span></button>`}}
 return h}

/* ---------- stats ---------- */
function statData(g){const ds=g.exps.map(e=>e.date).filter(Boolean).sort();if(!ds.length)return[];const end=pD(ds[ds.length-1]);let st=statRange==='all'?pD(ds[0]):addD(end,-(+statRange-1));if((end-st)/864e5>365)st=addD(end,-365);
 const m={};for(let d=st;d<=end;d=addD(d,1))m[dkey(d)]={d:dkey(d),t:0,c:{}};
 for(const e of g.exps){const x=m[e.date];if(!x)continue;const c=cat(e.cat).id;x.t+=e.base;x.c[c]=(x.c[c]||0)+e.base}return Object.values(m)}
function statsView(g){if(!g.exps.length)return `<div class="empty"><div class="big">📊</div><h2>${esc(t('statsEmptyT'))}</h2><p class="mut">${esc(t('statsEmptyP'))}</p></div>`;
 DAYS=statData(g);const inR=new Set(DAYS.map(d=>d.d));const ex=g.exps.filter(e=>inR.has(e.date));const tot=ex.reduce((a,e)=>a+e.base,0);
 const avg=DAYS.length?tot/DAYS.length:0;const mx=DAYS.reduce((a,d)=>d.t>a.t?d:a,{t:0,d:''});
 const bc={};ex.forEach(e=>{const c=cat(e.cat).id;bc[c]=(bc[c]||0)+e.base});const parts=S.settings.cats.filter(c=>bc[c.id]>0).map(c=>({c,v:bc[c.id]})).sort((a,b)=>b.v-a.v);const top=parts[0];
 let h=`<div class="seg" style="margin-bottom:12px">${[['7',t('r7')],['30',t('r30')],['all',t('all')]].map(([k,x])=>`<button class="${statRange===k?'on':''}" data-act="range" data-r="${k}">${esc(x)}</button>`).join('')}</div>`;
 h+=`<div class="kpis"><div class="kpi pop" style="--c:var(--t1)"><span class="mut">${esc(t('periodTotal'))}</span><b>${money(g,tot)}</b></div><div class="kpi pop" style="--c:var(--t2)"><span class="mut">${esc(t('dayAvg'))}</span><b>${money(g,avg)}</b></div><div class="kpi pop" style="--c:var(--t3)"><span class="mut">${esc(t('topDay'))}${mx.d?' · '+esc(dayName(mx.d)):''}</span><b>${money(g,mx.t)}</b></div><div class="kpi pop" style="--c:${top?top.c.color:'var(--t4)'}"><span class="mut">${esc(t('topCat'))}</span><b>${top?esc(top.c.emoji+' '+cname(top.c)):'—'}</b></div></div>`;
 h+=`<div class="card"><h2>${esc(t('daily'))}</h2><div class="rd" id="dread"><span class="mut">${esc(t('tapDay'))}</span></div><div class="fig" style="min-height:240px"><svg id="dsvg" role="img" aria-label="${esc(t('daily'))}"></svg></div></div>`;
 const C=2*Math.PI*58;let off=0;const segs=parts.map(p=>{const len=p.v/tot*C;const s=`<circle class="seg-anim" cx="80" cy="80" r="58" fill="none" stroke="${p.c.color}" stroke-width="24" stroke-dasharray="${Math.max(0,len-1.5)} ${C}" stroke-dashoffset="${-off}" transform="rotate(-90 80 80)"/>`;off+=len;return s}).join('');
 h+=`<div class="card"><h2>${esc(t('where'))}</h2><div class="dn"><div class="dnw"><svg viewBox="0 0 160 160" width="160" height="160" role="img"><circle cx="80" cy="80" r="58" fill="none" stroke="var(--line)" stroke-width="24"/>${segs}</svg><div class="dnc"><span>${esc(short(tot))}</span><span class="mut" style="font-size:13px">${isOMR(g)?'<i class="omr"></i>':esc(g.base.name)}</span></div></div><div>${parts.map(p=>`<div class="hb"><div class="l"><span>${esc(p.c.emoji)}</span><span class="sp">${esc(cname(p.c))}</span><span class="num">${Math.round(p.v/tot*100)}%</span><span>${money(g,p.v)}</span></div><div class="tk"><i style="--c:${p.c.color};width:${p.v/parts[0].v*100}%"></i></div></div>`).join('')}</div></div></div>`;
 const b=calc(g);const mxp=Math.max(...g.members.map(m=>Math.max(b[m.id].paid,b[m.id].share)),1e-9);
 h+=`<div class="card"><h2>${esc(t('whoPaid'))}</h2><p class="mut" style="margin:0 0 6px">${esc(t('whoPaidP'))}</p>${g.members.map(m=>{const x=b[m.id];return `<div class="hb"><div class="l">${esc(m.face)} <span class="sp">${esc(m.name)}</span><span>${money(g,x.paid)}</span></div><div class="tk" style="margin-bottom:3px"><i style="--c:${m.color};width:${x.paid/mxp*100}%"></i></div><div class="tk" style="height:6px"><i style="--c:var(--mut);width:${x.share/mxp*100}%;opacity:.5"></i></div></div>`}).join('')}</div>`;
 const big=[...ex].sort((a,b)=>b.base-a.base).slice(0,5);
 h+=`<div class="card"><h2>${esc(t('top5'))}</h2>${big.map(e=>{const c=cat(e.cat);return `<div class="tr"><span class="av s" style="--c:${c.color}">${esc(c.emoji)}</span><div class="sp"><b>${esc(e.desc||cname(c))}</b><div class="mut" style="font-size:13px">${esc(dayName(e.date))} · ${esc(mem(g,e.payer).name)}</div></div><b>${money(g,e.base)}</b></div>`}).join('')}</div>`;
 return h}
function niceMax(v){if(v<=0)return 1;const p=Math.pow(10,Math.floor(Math.log10(v)));const n=v/p;return(n<=1?1:n<=2?2:n<=2.5?2.5:n<=5?5:10)*p}
function drawDaily(){const s=document.getElementById('dsvg');const g=R.g&&S.groups[R.g];if(!s||!g)return;const W=s.clientWidth,H=s.clientHeight;if(!W||!DAYS.length)return;
 const sm=W<520,pl=sm?34:46,pr=6,pt=10,pb=26,iw=W-pl-pr,ih=H-pt-pb;const nm=niceMax(Math.max(...DAYS.map(d=>d.t)));const bw=iw/DAYS.length;let h='';
 for(let k=0;k<=4;k++){const v=nm*k/4,y=pt+ih-ih*v/nm;h+=`<line class="gl" x1="${pl}" x2="${W-pr}" y1="${y}" y2="${y}"/><text class="ax" x="${pl-6}" y="${y+4}" text-anchor="end">${esc(short(v))}</text>`}
 const step=Math.max(1,Math.ceil(DAYS.length/(sm?7:12)));
 DAYS.forEach((d,i)=>{const x0=pl+i*bw;if(i===SEL)h+=`<rect x="${x0}" y="${pt}" width="${bw}" height="${ih}" fill="var(--p)" opacity=".12" rx="6"/>`;let y=pt+ih;const w=Math.max(1.5,bw*.68),x=x0+(bw-w)/2;
  for(const c of S.settings.cats){const v=d.c[c.id]||0;if(!v)continue;const hh=ih*v/nm;y-=hh;h+=`<rect class="bar" style="animation-delay:${Math.min(i*15,600)}ms" x="${x}" y="${y}" width="${w}" height="${Math.max(hh-1,.5)}" fill="${c.color}" rx="${Math.min(4,w/3)}"/>`}
  if(i%step===0){const dd=pD(d.d);h+=`<text class="ax" x="${x0+bw/2}" y="${H-8}" text-anchor="middle">${dd.getDate()}${dd.getDate()===1||i===0?'/'+(dd.getMonth()+1):''}</text>`}
  h+=`<rect class="hit" data-i="${i}" x="${x0}" y="${pt}" width="${bw}" height="${ih+pb}" fill="transparent"/>`});
 s.innerHTML=h;setTimeout(()=>s.classList.add('na'),900)}
function readout(i){const g=S.groups[R.g];const d=DAYS[i];if(!d)return;SEL=i;drawDaily();const el=$('#dread');if(!d.t){el.innerHTML=`<b>${esc(dayName(d.d))}</b> · <span class="mut">${esc(t('nothingSpent'))}</span>`;return}
 el.innerHTML=`<b>${esc(dayName(d.d))}: ${money(g,d.t)}</b><div class="mut">${Object.entries(d.c).sort((a,b)=>b[1]-a[1]).map(([k,v])=>esc(cat(k).emoji)+' '+money(g,v)).join(' · ')}</div>`}
const ro=new ResizeObserver(()=>{if(R.tab==='stats')drawDaily()});ro.observe(document.body);

/* ---------- group settings ---------- */
function setView(g){const ed=canEdit(g),dis=ed?'':'disabled';let h='';
 h+=`<div class="card"><h2>${esc(t('group'))}</h2><div class="fld"><label>${esc(t('name'))}</label><input data-chg="gname" value="${esc(g.name)}" ${dis}></div>${ed?`<div class="fld"><label>${esc(t('icon'))}</label><div class="chips">${GEMO.map(e=>`<button class="chip${g.emoji===e?' on':''}" data-act="gemoji" data-v="${e}" style="font-size:20px">${e}</button>`).join('')}</div></div><div class="fld"><label>${esc(t('color'))}</label><div class="colr">${GCOL.map(c=>`<button class="${g.color===c?'on':''}" style="background:${c}" data-act="gcolor" data-v="${c}" aria-label="${c}"></button>`).join('')}</div></div>`:''}</div>`;
 h+=`<div class="card"><h2>${esc(t('members'))}</h2>${g.members.map(m=>`<div class="mrow"><button data-act="${ed?'face':'noop'}" data-id="${esc(m.id)}" aria-label="${esc(t('face'))}">${av(m)}</button><input data-chg="mname" data-id="${esc(m.id)}" value="${esc(m.name)}" ${dis}>${ed?`<button class="x" data-act="delmem" data-id="${esc(m.id)}" aria-label="${esc(t('delete'))}">✕</button>`:''}</div>`).join('')}
 ${ed?`<div class="mrow"><input id="newmem" placeholder="${esc(t('newMem'))}" maxlength="30"><button class="btn" data-act="addmem">＋</button></div><p class="mut" style="margin:4px 0 0">${esc(t('faceHint'))}</p>`:''}</div>`;
 h+=`<div class="card"><h2>${esc(t('kittyT'))}</h2><label class="tog"><input type="checkbox" data-chg="kon" ${g.kitty.on?'checked':''} ${dis}><span>${esc(t('kittyOnL'))}</span></label><p class="mut" style="margin:4px 0 10px">${esc(t('kittyOnP'))}</p>${g.kitty.on?`<div class="fld"><label>${esc(t('kittyName'))}</label><input data-chg="kname" value="${esc(g.kitty.name)}" placeholder="${esc(t('kitty'))}" maxlength="24" ${dis}></div>`:''}</div>`;
 h+=`<div class="card"><h2>${esc(t('currencies'))}</h2><div class="mrow"><input data-chg="basename" value="${esc(g.base.name)}" ${dis} aria-label="base">${isOMR(g)?'<span style="font-size:22px;flex:none"><i class="omr"></i></span>':''}<select data-chg="basedec" style="width:120px;flex:none" ${dis}>${[0,1,2,3].map(d=>`<option value="${d}" ${g.base.dec===d?'selected':''}>${esc(t('decimals',d))}</option>`).join('')}</select></div><p class="mut" style="margin:0 0 10px">${esc(t('baseHint'))}</p>
 ${g.curs.map(c=>`<div class="mrow"><input data-chg="curname" data-id="${esc(c.id)}" value="${esc(c.name)}" ${dis}><span class="mut">=</span><input class="num" style="width:100px;flex:none" inputmode="decimal" data-chg="currate" data-id="${esc(c.id)}" value="${c.rate}" ${dis}><span class="mut" style="flex:none">${isOMR(g)?'<i class="omr"></i>':esc(g.base.name)}</span>${ed?`<button class="x" data-act="delcur" data-id="${esc(c.id)}">✕</button>`:''}</div>`).join('')}
 ${!ed||g.curs.length>=6?'':`<button class="btn soft w" data-act="addcur">${esc(t('addCur'))}</button>`}</div>`;
 h+=shareCard(g);
 h+=`<div class="card"><h2>${esc(t('look'))}</h2><p class="mut" style="margin-top:0">${esc(t('lookP'))}</p><button class="btn soft w" data-act="settings">${esc(t('open'))}</button></div>`;
 h+=`<div class="card"><h2>${esc(t('options'))}</h2><div class="btns"><button class="btn ghost" data-act="dupgroup">${esc(t('dup'))}</button>${!g.cloud||g.role==='owner'?`<button class="btn danger" data-act="delgroup">${esc(t('delGroup'))}</button>`:`<button class="btn danger" data-act="leave">${esc(t('leave'))}</button>`}</div></div>`;
 return h}
function shareCard(g){let h=`<div class="card"><h2>${esc(t('share'))}</h2>`;
 if(!g.cloud){h+=`<p class="mut" style="margin-top:0">${esc(t('shareP'))}</p>`+(window.QISMA_FB?`<button class="btn w" data-act="share">${esc(t('shareBtn'))}</button>`:`<p class="mut">⚙️ ${esc(t('shareNoFb'))}</p>`);return h+'</div>'}
 h+=`<p style="margin-top:0">${esc(t('myRole',t('role_'+g.role)))}</p>`;
 if(g.role==='owner'){const P=PRIV[g.id]||{};h+=['editor','viewer'].map(r=>`<div class="inv"><b>${esc(t(r==='editor'?'inviteEdit':'inviteView'))}</b><div class="mut" style="font-size:14px;margin-bottom:8px">${esc(t(r==='editor'?'inviteEditP':'inviteViewP'))}</div>${P[r]?`<div class="code">${esc(P[r])}</div>`:'<div class="mut">…</div>'}<div class="btns" style="margin-top:8px"><button class="btn soft" data-act="sendinv" data-v="${r}">${esc(t('shareLink'))}</button><button class="btn ghost" data-act="newinv" data-v="${r}">${esc(t('newCode'))}</button></div></div>`).join('')}
 const rs=(ROLES[g.id]||[]).slice().sort((a,b)=>({owner:0,editor:1,viewer:2}[a.role]-{owner:0,editor:1,viewer:2}[b.role]));
 h+=`<h2 style="margin-top:14px">${esc(t('people'))}</h2>`+rs.map(p=>{const me=FB&&p.uid===FB.uid;return `<div class="tr"><span class="av s" style="--c:${p.role==='owner'?'#e8a317':p.role==='editor'?'var(--t2)':'#8d99ae'}">${p.role==='owner'?'👑':p.role==='editor'?'✏️':'👀'}</span><div class="sp"><b>${esc(p.name||'—')}</b> ${me?`<span class="mut">${esc(t('you'))}</span>`:''}<div class="mut" style="font-size:13px">${esc(t('role_'+p.role))}</div></div>${g.role==='owner'&&!me&&p.role!=='owner'?`<select data-chg="role" data-id="${esc(p.uid)}" style="width:auto;flex:none;padding:8px" aria-label="${esc(t('changeRole'))}"><option value="editor" ${p.role==='editor'?'selected':''}>${esc(t('role_editor'))}</option><option value="viewer" ${p.role==='viewer'?'selected':''}>${esc(t('role_viewer'))}</option></select><button class="x" style="width:40px;height:40px;color:var(--bad);font-size:18px" data-act="kick" data-id="${esc(p.uid)}" aria-label="${esc(t('remove'))}">✕</button>`:''}</div>`}).join('');
 return h+'</div>'}

/* ---------- settings sheet ---------- */
function settingsSheet(){const s=S.settings;const li=lang()==='ar'?0:1;F={t:'settings'};openSheet(`<h3>${esc(t('lookTitle'))}</h3>
 <div class="fld"><label>${esc(t('language'))}</label><div class="seg"><button class="${lang()==='ar'?'on':''}" data-act="lang" data-v="ar">العربية</button><button class="${lang()==='en'?'on':''}" data-act="lang" data-v="en">English</button></div></div>
 <div class="fld"><label>${esc(t('yourName'))}</label><input data-chg="myname" value="${esc(s.myName)}" maxlength="30"></div>
 <div class="fld"><label>${esc(t('theme'))}</label><div class="sw">${Object.entries(THEMES).map(([k,x])=>`<button class="${s.theme===k?'on':''}" data-act="theme" data-v="${k}"><div class="dots">${x.t.slice(0,4).map(c=>`<i style="background:${c}"></i>`).join('')}</div>${esc(x.n[li])}</button>`).join('')}</div></div>
 <div class="fld"><label>${esc(t('mode'))}</label><div class="seg">${['auto','light','dark'].map(k=>`<button class="${s.mode===k?'on':''}" data-act="mode" data-v="${k}">${esc(t('m_'+k))}</button>`).join('')}</div></div>
 <div class="fld"><label>${esc(t('accent'))}</label><div class="row"><input type="color" data-chg="accent" value="${esc(s.accent||THEMES[s.theme].p)}"><button class="btn ghost" data-act="accentreset">${esc(t('accentReset'))}</button></div></div>
 <div class="fld"><label>${esc(t('anim'))}</label><div class="seg"><button class="${s.anim?'on':''}" data-act="anim" data-v="1">${esc(t('animOn'))}</button><button class="${s.anim?'':'on'}" data-act="anim" data-v="0">${esc(t('animOff'))}</button></div></div>
 <h3 style="margin-top:20px">${esc(t('labels'))}</h3>${LKEYS.map(k=>`<div class="fld"><label>${esc(t('LN_'+k))}</label><input data-chg="label" data-k="${k}" value="${esc(L(k))}" maxlength="24"></div>`).join('')}
 <button class="btn ghost w" data-act="labelsreset" style="margin-bottom:16px">${esc(t('labelsReset'))}</button>
 <h3>${esc(t('cats'))}</h3>${s.cats.map(c=>`<div class="mrow"><input class="cin" data-chg="catemoji" data-id="${esc(c.id)}" value="${esc(c.emoji)}" maxlength="4"><input data-chg="catname" data-id="${esc(c.id)}" value="${esc(cname(c))}"><input type="color" data-chg="catcolor" data-id="${esc(c.id)}" value="${c.color}">${c.id==='other'?'<span style="width:44px;flex:none"></span>':`<button class="x" data-act="delcat" data-id="${esc(c.id)}">✕</button>`}</div>`).join('')}
 <button class="btn soft w" data-act="addcat">${esc(t('newCat'))}</button>
 <h3 style="margin-top:20px">${esc(t('backupT'))}</h3><p class="mut" style="margin-top:0">${esc(t('backupP'))}${s.lastBackup?'<br>'+esc(t('lastBackup',dayName(dkey(new Date(s.lastBackup))))):''}</p>
 <div class="btns"><button class="btn soft" data-act="backup">${esc(t('exportB'))}</button><label class="btn soft" style="cursor:pointer">${esc(t('importB'))}<input type="file" id="restore" accept=".json,application/json" hidden></label></div>
 <button class="btn w" style="margin-top:16px" data-act="close">${esc(t('done'))}</button>`)}

/* ---------- expense sheet ---------- */
const curOpts=(g,sel)=>`<option value="">${esc(curT(g))}</option>`+g.curs.map(c=>`<option value="${esc(c.id)}" ${sel===c.id?'selected':''}>${esc(c.name)}</option>`).join('');
const pchips=(g,list,key,act)=>`<div class="chips">${list.map(m=>`<button class="chip${F[key]===m.id?' on':''}" style="--c:${col(m.color)}" data-act="${act}" data-id="${esc(m.id)}">${esc(m.face)} ${esc(m.name)}</button>`).join('')}</div>`;
function expForm(g,e){const sh={};g.members.forEach(m=>sh[m.id]=e?(+e.shares[m.id]||0):1);
 F={t:'exp',id:e?e.id:null,desc:e?e.desc:'',amt:e?String(e.amt):'',cur:e&&e.cn?(g.curs.find(c=>c.name===e.cn)||{}).id||'':'',rate:e?e.rate:1,date:e?e.date:today(),cat:e?e.cat:(S.settings.cats[0]||{}).id,payer:e?e.payer:(g.kitty.on&&kStats(g).left>eps(g)?KID:(g.members[0]||{}).id),shares:sh};expSheet()}
function expSheet(){const g=S.groups[R.g];const f=F;const a=num(f.amt),base=isFinite(a)?rnd(g,a*(f.cur?+num(f.rate)||0:1)):0;const ts=Object.values(f.shares).reduce((x,y)=>x+y,0);
 openSheet(`<h3>${f.id?esc(t('editExp')):'💸 '+esc(L('add'))}</h3>
 <div class="fld"><input id="fdesc" placeholder="${esc(t('whatExp'))}" value="${esc(f.desc)}" maxlength="60"></div>
 <div class="mrow"><input id="famt" class="num" style="font-size:22px;font-weight:700;text-align:end" inputmode="decimal" placeholder="0" value="${esc(f.amt)}">${g.curs.length?`<select id="fcur" style="width:120px;flex:none">${curOpts(g,f.cur)}</select>`:`<span class="mut" style="flex:none;font-size:20px">${sym(g)}</span>`}</div>
 ${f.cur?`<div class="mrow"><span class="mut" style="flex:none">${esc(t('rate'))}</span><input id="frate" class="num" inputmode="decimal" value="${esc(f.rate)}"><span class="mut" style="flex:none" id="fconv">= ${money(g,base)}</span></div>`:''}
 <div class="fld"><label>${esc(t('date'))}</label><input id="fdate" type="date" value="${esc(f.date)}"></div>
 <div class="fld"><label>${esc(t('category'))}</label><div class="chips">${S.settings.cats.map(c=>`<button class="chip${f.cat===c.id?' on':''}" style="--c:${c.color}" data-act="fcat" data-id="${esc(c.id)}">${esc(c.emoji)} ${esc(cname(c))}</button>`).join('')}</div></div>
 <div class="fld"><label>${esc(t('whoPaidQ'))}</label>${pchips(g,g.kitty.on?[kMem(g)].concat(g.members):g.members,'payer','fpayer')}</div>
 <div class="fld"><label>${esc(t('splitQ'))}</label>${g.members.map(m=>{const n=f.shares[m.id]||0;return `<div class="mrow" style="opacity:${n?1:.5}">${av(m,'s')}<span class="sp">${esc(m.name)}</span><span class="mut num" style="font-size:13px">${n&&ts&&isFinite(a)?fmt(g,base*n/ts):''}</span><button class="ib" data-act="fsh" data-id="${esc(m.id)}" data-d="-1">−</button><b class="num" style="width:22px;text-align:center">${n}</b><button class="ib" data-act="fsh" data-id="${esc(m.id)}" data-d="1">＋</button></div>`}).join('')}
 <div class="btns"><button class="btn ghost" data-act="fall">${esc(t('equal'))}</button><button class="btn ghost" data-act="fnone">${esc(t('none'))}</button></div></div>
 <div class="btns" style="margin-top:12px">${f.id?`<button class="btn danger" data-act="fdel">${esc(t('del'))}</button>`:''}<button class="btn" style="flex:2 1 200px;min-height:52px" data-act="fsave">${esc(t('save'))}</button></div>`)}
function syncF(){if(!F)return;const v=id=>{const e=document.getElementById(id);return e?e.value:null};
 const a=v('famt')??v('pamt')??v('kamt');if(a!==null)F.amt=a;const r=v('frate')??v('prate');if(r!==null)F.rate=r;const dt=v('fdate')??v('pdate')??v('kdate');if(dt)F.date=dt;const d=v('fdesc');if(d!==null)F.desc=d}
function saveExp(){syncF();const g=S.groups[R.g],f=F;const a=num(f.amt);if(!(a>0))return toast(t('needAmt'),'✍️');
 const ts=Object.values(f.shares).reduce((x,y)=>x+y,0);if(!ts)return toast(t('needOne'),'👥');if(!f.payer)return toast(t('needPayer'),'🙋');
 const c=f.cur?g.curs.find(x=>x.id===f.cur):null;const rate=c?num(f.rate):1;if(!(rate>0))return toast(t('badRate'),'💱');
 const sh={};for(const k in f.shares)if(f.shares[k]>0)sh[k]=f.shares[k];const old=f.id?g.exps.find(e=>e.id===f.id):null;
 const e={id:f.id||uid(),desc:f.desc.trim(),amt:a,cn:c?c.name:'',rate,base:rnd(g,a*rate),payer:f.payer,shares:sh,cat:f.cat||'other',date:f.date||today(),ts:old?old.ts:Date.now()};
 if(old)g.exps[g.exps.indexOf(old)]=e;else g.exps.push(e);commit(g,{['exps.'+e.id]:e});closeSheet();render();const ce=cat(e.cat).emoji;
 if(!old){burst(ce);const k=kStats(g);if(e.payer===KID&&k.left<-eps(g))toast(t('kittyOver',moneyT(g,-k.left)),'⚠️');else toast(pick(t('addMsgs')),ce);const ms=$('#moods');if(ms)ms.classList.add('jump')}else toast(t('edited'),'✏️')}

function payForm(g,p,pre){F={t:'pay',id:p?p.id:null,from:p?p.from:pre?pre.from:(g.members[0]||{}).id,to:p?p.to:pre?pre.to:(g.members[1]||{}).id,amt:p?String(p.amt):'',cur:p&&p.cn?(g.curs.find(c=>c.name===p.cn)||{}).id||'':'',rate:p?p.rate:1,date:p?p.date:today()};paySheet()}
function paySheet(){const g=S.groups[R.g],f=F,list=parties(g);
 openSheet(`<h3>${f.id?esc(t('editPay')):'🤝 '+esc(L('pay'))}</h3><div class="fld"><label>${esc(t('fromQ'))}</label>${pchips(g,list,'from','pfrom')}</div><div class="fld"><label>${esc(t('toQ'))}</label>${pchips(g,list,'to','pto')}</div>
 <div class="mrow"><input id="pamt" class="num" style="font-size:22px;font-weight:700;text-align:end" inputmode="decimal" placeholder="0" value="${esc(f.amt)}">${g.curs.length?`<select id="pcur" style="width:120px;flex:none">${curOpts(g,f.cur)}</select>`:`<span class="mut" style="font-size:20px">${sym(g)}</span>`}</div>
 ${f.cur?`<div class="mrow"><span class="mut">${esc(t('rate'))}</span><input id="prate" class="num" inputmode="decimal" value="${esc(f.rate)}"></div>`:''}
 <div class="fld"><label>${esc(t('date'))}</label><input id="pdate" type="date" value="${esc(f.date)}"></div>
 <div class="btns">${f.id?`<button class="btn danger" data-act="pdel">${esc(t('del'))}</button>`:''}<button class="btn" style="flex:2 1 200px;min-height:52px" data-act="psave">${esc(t('save'))}</button></div>`)}
function savePay(){syncF();const g=S.groups[R.g],f=F;const a=num(f.amt);if(!(a>0))return toast(t('needAmt'),'✍️');if(!f.from||!f.to||f.from===f.to)return toast(t('twoPeople'),'👥');
 const c=f.cur?g.curs.find(x=>x.id===f.cur):null;const rate=c?num(f.rate):1;if(!(rate>0))return toast(t('badRate'),'💱');
 const old=f.id?g.pays.find(p=>p.id===f.id):null;const p={id:f.id||uid(),from:f.from,to:f.to,amt:a,cn:c?c.name:'',rate,base:rnd(g,a*rate),date:f.date||today(),ts:old?old.ts:Date.now()};
 if(old)g.pays[g.pays.indexOf(old)]=p;else g.pays.push(p);commit(g,{['pays.'+p.id]:p});closeSheet();afterPay(g)}
function afterPay(g){render();if(g.exps.length&&!settle(g,calc(g)).length){confetti();toast(t('partyT'),'🥳')}else{burst('🤝');toast(t('paidOk'),'🤝')}}

function kittyForm(g){F={t:'kitty',mode:'all',who:(g.members[0]||{}).id,amt:'',date:today()};kittySheet()}
function kittySheet(){const g=S.groups[R.g],f=F;openSheet(`<h3>${esc(t('kittyAddT',kName(g)))}</h3>
 <div class="fld"><div class="seg"><button class="${f.mode==='all'?'on':''}" data-act="kmode" data-v="all">${esc(t('kittyAll'))}</button><button class="${f.mode==='one'?'on':''}" data-act="kmode" data-v="one">${esc(t('kittyOne'))}</button></div></div>
 ${f.mode==='one'?`<div class="fld"><label>${esc(t('kittyWho'))}</label>${pchips(g,g.members,'who','kwho')}</div>`:`<div class="fld"><label>${esc(t('kittyEach'))}</label><div class="stack">${g.members.map(m=>av(m,'s')).join('')}</div></div>`}
 <div class="mrow"><input id="kamt" class="num" style="font-size:22px;font-weight:700;text-align:end" inputmode="decimal" placeholder="0" value="${esc(f.amt)}"><span class="mut" style="font-size:20px">${sym(g)}</span></div>
 <div class="fld"><label>${esc(t('date'))}</label><input id="kdate" type="date" value="${esc(f.date)}"></div>
 <button class="btn w" style="min-height:52px" data-act="ksave">${esc(t('save'))}</button>`)}
function saveKitty(){syncF();const g=S.groups[R.g],f=F;const a=num(f.amt);if(!(a>0))return toast(t('needAmt'),'✍️');const who=f.mode==='all'?g.members.map(m=>m.id):[f.who];const patch={};
 who.forEach((id,i)=>{const p={id:uid()+i,from:id,to:KID,amt:a,cn:'',rate:1,base:rnd(g,a),date:f.date||today(),ts:Date.now()+i};g.pays.push(p);patch['pays.'+p.id]=p});
 if(!g.kitty.on){g.kitty.on=true;patch.kitty=g.kitty}commit(g,patch);closeSheet();render();burst('💰');toast(t('kittyAdded'),'💰')}

/* ---------- new group / faces / join ---------- */
function groupSheet(copyFrom){F={t:'group',name:'',emoji:pick(GEMO),color:pick(GCOL),copy:copyFrom||''};gSheet()}
function gSheet(){const f=F;const gs=Object.values(S.groups);openSheet(`<h3>${esc(t('newGroupT'))}</h3><div class="fld"><input id="gname" placeholder="${esc(t('gnamePh'))}" value="${esc(f.name)}" maxlength="40"></div>
 <div class="fld"><label>${esc(t('icon'))}</label><div class="chips">${GEMO.map(e=>`<button class="chip${f.emoji===e?' on':''}" style="font-size:20px" data-act="ngemoji" data-v="${e}">${e}</button>`).join('')}</div></div>
 <div class="fld"><label>${esc(t('color'))}</label><div class="colr">${GCOL.map(c=>`<button class="${f.color===c?'on':''}" style="background:${c}" data-act="ngcolor" data-v="${c}" aria-label="${c}"></button>`).join('')}</div></div>
 ${gs.length?`<div class="fld"><label>${esc(t('members'))}</label><select id="gcopy"><option value="">${esc(t('newMembers'))}</option>${gs.map(g=>`<option value="${esc(g.id)}" ${f.copy===g.id?'selected':''}>${esc(t('sameAs',g.name))}</option>`).join('')}</select></div>`:''}
 <button class="btn w" style="min-height:52px" data-act="gsave">${esc(t('make'))}</button>`)}
function syncG(){const n=document.getElementById('gname');if(n)F.name=n.value;const c=document.getElementById('gcopy');if(c)F.copy=c.value}
function faceSheet(mid){const g=S.groups[R.g],m=g.members.find(x=>x.id===mid);if(!m)return;F={t:'face',id:mid};
 openSheet(`<h3>${av(m,'l')} ${esc(m.name)}</h3><div class="fld"><label>${esc(t('face'))}</label><div class="faces">${FACES.map(x=>`<button class="${m.face===x?'on':''}" data-act="setface" data-v="${x}">${x}</button>`).join('')}</div></div><div class="fld"><label>${esc(t('color'))}</label><div class="colr">${MCOL.map(c=>`<button class="${m.color===c?'on':''}" style="background:${c}" data-act="setmcol" data-v="${c}" aria-label="${c}"></button>`).join('')}</div></div><button class="btn w" data-act="close">${esc(t('close'))}</button>`)}
const iosBrowser=()=>/iphone|ipad|ipod/i.test(navigator.userAgent)&&!navigator.standalone;
function joinSheet(code){pendingJoin=null;F={t:'join'};openSheet(`<h3>${esc(t('joinT'))}</h3>
 ${code&&iosBrowser()?`<p>${esc(t('installFirst'))}</p><p><span class="code">${esc(code)}</span> <button class="btn soft" data-act="copycode" data-v="${esc(code)}">${esc(t('copy'))}</button></p><p class="mut">${esc(t('joinHere'))}</p>`:''}
 <div class="fld"><label>${esc(t('yourName'))}</label><input id="jname" value="${esc(S.settings.myName)}" maxlength="30"></div>
 <div class="fld"><label>${esc(t('joinCodePh'))}</label><input id="jcode" class="num" style="text-transform:uppercase;letter-spacing:2px;text-align:center;font-size:20px" value="${esc(code||'')}" autocapitalize="characters" autocomplete="off"></div>
 <button class="btn w" style="min-height:52px" data-act="dojoin">${esc(t('joinBtn'))}</button>`)}

/* ---------- cloud ---------- */
async function fbStart(){if(!window.QISMA_FB)return;try{const m=await import('./fb.js');const r=await m.start(window.QISMA_FB);FB=Object.assign({},m,r);for(const gid in S.cloud)listen(gid);if(window.QISMA_FB.emulator)window.__qfb=FB;render()}catch(e){console.warn('firebase',e)}}
function stop(gid){(UNS[gid]||[]).forEach(u=>{try{u()}catch(e){}});delete UNS[gid]}
function onFbErr(gid,e){console.warn(gid,e);if(e&&e.code==='permission-denied')drop(gid,'removedMe')}
function drop(gid,msg){if(!S.cloud[gid])return;const n=(S.groups[gid]||{}).name||'';stop(gid);delete S.cloud[gid];delete S.groups[gid];delete ROLES[gid];delete PRIV[gid];lsSave();if(R.g===gid)go(null);else render();if(msg)toast(t(msg,n),'👋')}
function listen(gid){if(!FB)return;stop(gid);const D=FB.doc,db=FB.db,u=[];
 u.push(FB.onSnapshot(D(db,'groups',gid,'roles',FB.uid),s=>{if(!s.exists()){if(!s.metadata.fromCache)drop(gid,'removedMe');return}const r=s.data().role;if(S.cloud[gid]&&S.cloud[gid].role!==r){S.cloud[gid].role=r;if(S.groups[gid])S.groups[gid].role=r;lsSave();render();if(r==='owner')listen(gid)}},e=>onFbErr(gid,e)));
 u.push(FB.onSnapshot(D(db,'groups',gid),s=>{if(!s.exists()){if(!s.metadata.fromCache)drop(gid,'groupGone');return}const g=fromCloud(s.data(),gid);const old=S.groups[gid];S.groups[gid]=g;lsSave();if(!old||JSON.stringify(old)!==JSON.stringify(g))softRender()},e=>onFbErr(gid,e)));
 u.push(FB.onSnapshot(FB.collection(db,'groups',gid,'roles'),s=>{ROLES[gid]=s.docs.map(d=>Object.assign({uid:d.id},d.data()));if(R.g===gid&&R.tab==='set')softRender()},()=>{}));
 if(S.cloud[gid]&&S.cloud[gid].role==='owner')u.push(FB.onSnapshot(D(db,'groups',gid,'private','inv'),s=>{PRIV[gid]=s.exists()?s.data():{};if(R.g===gid&&R.tab==='set')softRender()},()=>{}));
 UNS[gid]=u}
async function newInvite(gid,role){const code=genCode();await FB.setDoc(FB.doc(FB.db,'invites',code),{gid,role,by:FB.uid,at:Date.now()});const old=(PRIV[gid]||{})[role];const p=Object.assign({},PRIV[gid]||{},{[role]:code});await FB.setDoc(FB.doc(FB.db,'groups',gid,'private','inv'),p);PRIV[gid]=p;if(old)FB.deleteDoc(FB.doc(FB.db,'invites',old)).catch(()=>{});return code}
async function shareGroup(g){if(!FB)return toast(t('fbErr'),'⚠️');if(!navigator.onLine)return toast(t('needNet'),'📶');const name=S.settings.myName.trim();if(!name){toast(t('nameFirst'),'✍️');settingsSheet();return}
 toast(t('sharing'),'⏳');try{const data=toCloud(g);data.owner=FB.uid;await FB.setDoc(FB.doc(FB.db,'groups',g.id),data);await FB.setDoc(FB.doc(FB.db,'groups',g.id,'roles',FB.uid),{role:'owner',name,at:Date.now()});
  S.cloud[g.id]={role:'owner'};g.cloud=true;g.role='owner';g.owner=FB.uid;lsSave();await newInvite(g.id,'editor');await newInvite(g.id,'viewer');listen(g.id);confetti();toast(t('shared'),'🔗');render()}catch(e){console.warn(e);toast(t('fbErr'),'⚠️')}}
async function doJoin(){const name=($('#jname').value||'').trim();const code=($('#jcode').value||'').toUpperCase().replace(/[^A-Z0-9]/g,'');if(!name)return toast(t('nameFirst'),'✍️');if(!code)return;
 if(!FB)return toast(t('fbErr'),'⚠️');S.settings.myName=name;lsSave();toast(t('joining'),'⏳');
 let inv;try{inv=await FB.getDoc(FB.doc(FB.db,'invites',code))}catch(e){return toast(t('fbErr'),'⚠️')}if(!inv.exists())return toast(t('badCode'),'🙅');const {gid,role}=inv.data();
 if(S.cloud[gid]){closeSheet();go(gid);return}
 let r=role;try{await FB.setDoc(FB.doc(FB.db,'groups',gid,'roles',FB.uid),{role,name,code,at:Date.now()})}catch(e){const x=await FB.getDoc(FB.doc(FB.db,'groups',gid,'roles',FB.uid)).catch(()=>null);if(!x||!x.exists())return toast(t('badCode'),'🙅');r=x.data().role}
 S.cloud[gid]={role:r};lsSave();listen(gid);closeSheet();confetti();toast(t('joined'),'🥳');setTimeout(()=>go(gid),600)}
async function sendInvite(g,role){const code=(PRIV[g.id]||{})[role];if(!code)return;const link=location.origin+location.pathname+'#join-'+code;const msg=t('inviteMsg',g.name,code,link);
 try{if(navigator.share){await navigator.share({text:msg});return}}catch(e){if(e&&e.name==='AbortError')return}
 try{await navigator.clipboard.writeText(msg);toast(t('copied'),'📋')}catch(e){toast(code,'🔑')}}
async function deleteCloud(g){try{const P=PRIV[g.id]||{};for(const r in P)await FB.deleteDoc(FB.doc(FB.db,'invites',P[r])).catch(()=>{});for(const p of ROLES[g.id]||[])if(p.uid!==FB.uid)await FB.deleteDoc(FB.doc(FB.db,'groups',g.id,'roles',p.uid)).catch(()=>{});
 await FB.deleteDoc(FB.doc(FB.db,'groups',g.id,'private','inv')).catch(()=>{});await FB.deleteDoc(FB.doc(FB.db,'groups',g.id));await FB.deleteDoc(FB.doc(FB.db,'groups',g.id,'roles',FB.uid)).catch(()=>{});drop(g.id,'groupDeleted')}catch(e){console.warn(e);toast(t('fbErr'),'⚠️')}}
async function leaveCloud(g){try{const id=g.id;stop(id);await FB.deleteDoc(FB.doc(FB.db,'groups',id,'roles',FB.uid));S.cloud[id]&&drop(id,'left')}catch(e){console.warn(e);toast(t('fbErr'),'⚠️');listen(g.id)}}
function syncMyName(){if(!FB)return;const n=S.settings.myName.trim();if(!n)return;for(const gid in S.cloud)FB.updateDoc(FB.doc(FB.db,'groups',gid,'roles',FB.uid),{name:n}).catch(()=>{})}

/* ---------- summary / csv / backup ---------- */
function summaryText(g){const b=calc(g),st=settle(g,b);let x=`${g.emoji} ${g.name}\n${t('sumTotal')}: ${moneyT(g,total(g))}\n`;if(hasK(g)){const k=kStats(g);x+=`💰 ${kName(g)}: ${moneyT(g,k.left)}\n`}x+=`\n${t('sumBal')}\n`;
 g.members.forEach(m=>{const n=b[m.id].net;x+=`${m.face} ${m.name}: ${n>eps(g)?t('getsX',moneyT(g,n)):n<-eps(g)?t('owesX',moneyT(g,-n)):t('settledX')}\n`});
 x+=`\n— ${L('settle')} —\n`+(st.length?st.map(s=>t('pay2',mem(g,s.from).name,mem(g,s.to).name,moneyT(g,s.v))).join('\n'):t('partyT')+' 🎉');return x}
function summarySheet(g){const x=summaryText(g);F={t:'sum',text:x};openSheet(`<h3>${esc(t('summaryT'))}</h3><textarea rows="11" readonly id="sumtx">${esc(x)}</textarea><div class="btns" style="margin-top:12px"><button class="btn" data-act="copysum">${esc(t('copy'))}</button><a class="btn soft" style="text-decoration:none" href="https://wa.me/?text=${encodeURIComponent(x)}" target="_blank" rel="noopener">${esc(t('openWa'))}</a></div>`)}
const cq=v=>{const s=String(v??'');return /[",\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s};
function csvText(g){const ar=lang()==='ar';const rows=[ar?['النوع','التاريخ','الوصف','التصنيف','الدافع','المستلم/المشاركين','المبلغ الأصلي','العملة','السعر','المبلغ '+curT(g)]:['Type','Date','Description','Category','Paid by','To / split','Original amount','Currency','Rate','Amount '+curT(g)]];
 g.exps.forEach(e=>rows.push([ar?'مصروف':'Expense',e.date,e.desc,cname(cat(e.cat)),mem(g,e.payer).name,Object.keys(e.shares).map(k=>mem(g,k).name+(e.shares[k]>1?'×'+e.shares[k]:'')).join(' + '),e.amt,e.cn||curT(g),e.rate,fmt(g,e.base).replace(/,/g,'')]));
 g.pays.forEach(p=>rows.push([ar?'تسديد':'Payment',p.date,'','',mem(g,p.from).name,mem(g,p.to).name,p.amt,p.cn||curT(g),p.rate,fmt(g,p.base).replace(/,/g,'')]));
 return '﻿'+rows.map(r=>r.map(cq).join(',')).join('\r\n')}
async function shareFile(name,text,type){const f=new File([text],name,{type});
 try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:name});return 'ok'}}catch(e){if(e&&e.name==='AbortError')return 'cancel'}
 try{const u=URL.createObjectURL(f);const a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),5000);return 'ok'}catch(e){return 'fail'}}
const fname=s=>(String(s).replace(/[^\p{L}\p{N} _-]/gu,'').trim()||'qisma');
async function exportCsv(g){if(await shareFile(fname(g.name)+'.csv',csvText(g),'text/csv')==='fail')toast(t('cantExport'),'⚠️')}
async function backup(){const local={};for(const k in S.groups)if(!S.groups[k].cloud)local[k]=S.groups[k];const r=await shareFile('qisma-backup-'+today()+'.json',JSON.stringify({app:'qisma',v:3,at:Date.now(),data:{settings:S.settings,groups:local}}),'application/json');
 if(r==='ok'){S.settings.lastBackup=Date.now();lsSave();toast(t('savedFile'),'💾')}else if(r==='fail')toast(t('cantExport'),'⚠️')}
function restoreFile(file){const rd=new FileReader();rd.onload=()=>{let x;try{x=JSON.parse(rd.result)}catch(e){return toast(t('badBackup'),'🙅')}const d=x&&x.app==='qisma'&&x.data;if(!d||typeof d.groups!=='object')return toast(t('badBackup'),'🙅');
 const n=Object.values(d.groups).filter(g=>!g.cloud).length;confirmSheet(t('restoreQ',n),t('restore'),()=>{const keepName=S.settings.myName;S.settings=normS(d.settings);if(!S.settings.myName)S.settings.myName=keepName;for(const k in S.groups)if(!S.groups[k].cloud)delete S.groups[k];for(const k in d.groups){const g=normG(d.groups[k],k);if(!g.cloud)S.groups[k]=g}lsSave();applyTheme();go(null);confetti();toast(t('restored'),'✅')})};rd.readAsText(file)}

/* ---------- events ---------- */
document.addEventListener('click',async ev=>{const el=ev.target.closest('[data-act]');
 if(!el){const r=ev.target.closest('#dsvg .hit');if(r)readout(+r.dataset.i);return}
 const a=el.dataset.act,id=el.dataset.id,v=el.dataset.v,g=R.g&&S.groups[R.g];const ed=g&&canEdit(g);
 const editOnly=['add','edit','editpay','fsave','fdel','pay','psave','pdel','settle','gemoji','gcolor','face','setface','setmcol','addmem','delmem','addcur','delcur','kadd','ksave'];if(g&&!ed&&editOnly.includes(a))return toast(t('viewOnly'),'👀');
 switch(a){
 case 'noop':break;
 case 'close':closeSheet();break;
 case 'undo':if(UNDO){const u=UNDO;UNDO=null;$('#toast').innerHTML='';u()}break;
 case 'confirm-ok':{const fn=F&&F.fn;closeSheet();fn&&fn();break}
 case 'home':go(null);break;
 case 'open':go(id,'bal');break;
 case 'tab':R.tab=el.dataset.tab;SEL=-1;render();scrollTo(0,0);break;
 case 'settings':settingsSheet();break;
 case 'newgroup':groupSheet();break;
 case 'dupgroup':groupSheet(g.id);break;
 case 'join':joinSheet('');break;
 case 'dojoin':doJoin();break;
 case 'copycode':try{await navigator.clipboard.writeText(v);toast(t('copied'),'📋')}catch(e){}break;
 case 'ngemoji':syncG();F.emoji=v;gSheet();break;
 case 'ngcolor':syncG();F.color=v;gSheet();break;
 case 'gsave':{syncG();const nm=F.name.trim();if(!nm){toast(t('needGName'),'✍️');break}const src=F.copy&&S.groups[F.copy];
  const ng=normG({id:uid(),name:nm,emoji:F.emoji,color:F.color,base:src?clone(src.base):{name:'ر.ع.',dec:3},curs:src?clone(src.curs):[],members:src?clone(src.members):[],kitty:{on:false,name:''},exps:[],pays:[],created:Date.now()});
  commit(ng,{});closeSheet();confetti();toast(t('groupReady'),ng.emoji);go(ng.id,src?'bal':'set');break}
 case 'add':if(!g.members.length){R.tab='set';render();toast(t('addMembersFirst'),'👥');break}expForm(g);break;
 case 'edit':expForm(g,g.exps.find(e=>e.id===id));break;
 case 'editpay':payForm(g,g.pays.find(p=>p.id===id));break;
 case 'fcat':syncF();F.cat=id;expSheet();break;
 case 'fpayer':syncF();F.payer=id;expSheet();break;
 case 'fsh':syncF();F.shares[id]=Math.max(0,Math.min(9,(F.shares[id]||0)+(+el.dataset.d)));expSheet();break;
 case 'fall':syncF();g.members.forEach(m=>F.shares[m.id]=1);expSheet();break;
 case 'fnone':syncF();g.members.forEach(m=>F.shares[m.id]=0);expSheet();break;
 case 'fsave':saveExp();break;
 case 'fdel':{const i=g.exps.findIndex(e=>e.id===F.id);if(i<0)break;const [e]=g.exps.splice(i,1);commit(g,{['exps.'+e.id]:null});closeSheet();render();toast(t('deletedExp'),'😢',()=>{g.exps.splice(i,0,e);commit(g,{['exps.'+e.id]:e});render()});break}
 case 'pay':if(g.members.length<2&&!hasK(g)){toast(t('needTwo'),'👥');break}payForm(g);break;
 case 'pfrom':syncF();F.from=id;paySheet();break;
 case 'pto':syncF();F.to=id;paySheet();break;
 case 'psave':savePay();break;
 case 'pdel':{const i=g.pays.findIndex(p=>p.id===F.id);if(i<0)break;const [p]=g.pays.splice(i,1);commit(g,{['pays.'+p.id]:null});closeSheet();render();toast(t('deletedPay'),'😢',()=>{g.pays.splice(i,0,p);commit(g,{['pays.'+p.id]:p});render()});break}
 case 'settle':{const x=settle(g,calc(g))[+el.dataset.i];if(!x)break;const p={id:uid(),from:x.from,to:x.to,amt:x.v,cn:'',rate:1,base:x.v,date:today(),ts:Date.now()};g.pays.push(p);commit(g,{['pays.'+p.id]:p});render();
  const done=!settle(g,calc(g)).length;if(done)confetti();else burst('🤝');toast(done?t('partyT'):t('sentTo',mem(g,x.from).name,mem(g,x.to).name),done?'🥳':'🤝',()=>{g.pays=g.pays.filter(y=>y.id!==p.id);commit(g,{['pays.'+p.id]:null});render()});break}
 case 'kadd':if(!g.members.length){toast(t('addMembersFirst'),'👥');break}kittyForm(g);break;
 case 'kmode':syncF();F.mode=v;kittySheet();break;
 case 'kwho':syncF();F.who=id;kittySheet();break;
 case 'ksave':saveKitty();break;
 case 'summary':summarySheet(g);break;
 case 'copysum':try{await navigator.clipboard.writeText(F.text);toast(t('copied'),'📋')}catch(e){$('#sumtx').select();toast(t('selectCopy'),'✋')}break;
 case 'csv':exportCsv(g);break;
 case 'backup':backup();break;
 case 'range':statRange=el.dataset.r;SEL=-1;render();break;
 case 'logcat':logCat=id||'';render();break;
 case 'gemoji':g.emoji=v;commit(g,{emoji:v});render();break;
 case 'gcolor':g.color=v;commit(g,{color:v});render();break;
 case 'face':faceSheet(id);break;
 case 'setface':{const m=g.members.find(x=>x.id===F.id);m.face=v;commit(g,{members:g.members});faceSheet(m.id);render();break}
 case 'setmcol':{const m=g.members.find(x=>x.id===F.id);m.color=v;commit(g,{members:g.members});faceSheet(m.id);render();break}
 case 'addmem':{const i=$('#newmem');const n=i.value.trim();if(!n){i.focus();break}if(g.members.length>=20){toast(t('max20'),'👥');break}
  const used=new Set(g.members.map(m=>m.face));const m={id:uid(),name:n,face:FACES.find(f=>!used.has(f))||pick(FACES),color:MCOL[g.members.length%MCOL.length]};g.members.push(m);commit(g,{members:g.members});render();toast(t('welcome',n),m.face);setTimeout(()=>{const x=$('#newmem');x&&x.focus()},50);break}
 case 'delmem':{const used=g.exps.some(e=>e.payer===id||(e.shares[id]>0))||g.pays.some(p=>p.from===id||p.to===id);if(used){toast(t('cantDel'),'🙅');break}
  const m=mem(g,id);confirmSheet(t('delQ',m.name),t('delete'),()=>{g.members=g.members.filter(x=>x.id!==id);commit(g,{members:g.members});render();toast(t('deletedX',m.name),'👋')});break}
 case 'addcur':g.curs.push({id:uid(),name:t('curDefault'),rate:0.1047});commit(g,{curs:g.curs});render();break;
 case 'delcur':g.curs=g.curs.filter(c=>c.id!==id);commit(g,{curs:g.curs});render();break;
 case 'delgroup':confirmSheet(t('delGroupQ',g.name),t('delForever'),()=>{if(g.cloud){deleteCloud(g);return}delete S.groups[g.id];lsSave();go(null);toast(t('groupDeleted'),'🗑️')});break;
 case 'leave':confirmSheet(t('leaveQ',g.name),t('leaveOk'),()=>leaveCloud(g));break;
 case 'share':confirmSheet(t('shareConfirm'),t('shareGo'),()=>shareGroup(g));break;
 case 'sendinv':sendInvite(g,v);break;
 case 'newinv':confirmSheet(t('newCodeQ'),t('newCodeOk'),()=>newInvite(g.id,v).then(()=>render()).catch(()=>toast(t('fbErr'),'⚠️')));break;
 case 'kick':{const p=(ROLES[g.id]||[]).find(x=>x.uid===id);confirmSheet(t('removeQ',p?p.name:''),t('remove'),()=>FB.deleteDoc(FB.doc(FB.db,'groups',g.id,'roles',id)).catch(()=>toast(t('fbErr'),'⚠️')));break}
 case 'lang':S.settings.lang=v;lsSave();applyTheme();settingsSheet();render();break;
 case 'theme':S.settings.theme=v;S.settings.accent='';lsSave();applyTheme();settingsSheet();render();break;
 case 'mode':S.settings.mode=v;lsSave();applyTheme();settingsSheet();render();break;
 case 'accentreset':S.settings.accent='';lsSave();applyTheme();settingsSheet();break;
 case 'anim':S.settings.anim=v==='1';lsSave();applyTheme();settingsSheet();if(S.settings.anim)confetti();break;
 case 'labelsreset':S.settings.labels={};lsSave();applyTheme();settingsSheet();render();break;
 case 'addcat':S.settings.cats.splice(S.settings.cats.length-1,0,{id:uid(),k:'',name:t('newCatName'),emoji:'⭐',color:pick(GCOL)});lsSave();settingsSheet();break;
 case 'delcat':S.settings.cats=S.settings.cats.filter(c=>c.id!==id);lsSave();settingsSheet();render();toast(t('catDeleted',cname(cat('other'))),'📦');break;
 }});
document.addEventListener('change',ev=>{const el=ev.target,k=el.dataset.chg,id=el.dataset.id,g=R.g&&S.groups[R.g];
 if(el.id==='restore'){const f=el.files&&el.files[0];el.value='';if(f){closeSheet();restoreFile(f)}return}
 if(el.id==='fcur'){syncF();F.cur=el.value;const c=g.curs.find(x=>x.id===el.value);F.rate=c?c.rate:1;expSheet();return}
 if(el.id==='pcur'){syncF();F.cur=el.value;const c=g.curs.find(x=>x.id===el.value);F.rate=c?c.rate:1;paySheet();return}
 if(!k)return;const val=el.value;
 if(g&&!canEdit(g)&&!['myname','accent','label','catname','catemoji','catcolor'].includes(k))return;
 if(k==='gname'&&val.trim()){g.name=val.trim();commit(g,{name:g.name});renderTop(g)}
 else if(k==='mname'&&val.trim()){const m=g.members.find(x=>x.id===id);m.name=val.trim();commit(g,{members:g.members})}
 else if(k==='basename'&&val.trim()){g.base.name=val.trim();commit(g,{base:g.base});render()}
 else if(k==='basedec'){g.base.dec=+val;commit(g,{base:g.base});render()}
 else if(k==='curname'&&val.trim()){g.curs.find(x=>x.id===id).name=val.trim();commit(g,{curs:g.curs})}
 else if(k==='currate'){const r=num(val),c=g.curs.find(x=>x.id===id);if(r>0){c.rate=r;commit(g,{curs:g.curs});toast(t('rateFuture'),'💱')}else el.value=c.rate}
 else if(k==='kon'){g.kitty.on=el.checked;commit(g,{kitty:g.kitty});render();if(el.checked)burst('💰')}
 else if(k==='kname'){g.kitty.name=val.trim();commit(g,{kitty:g.kitty})}
 else if(k==='role'){FB&&FB.updateDoc(FB.doc(FB.db,'groups',g.id,'roles',id),{role:val}).then(()=>toast(t('roleChanged'),'✅')).catch(()=>toast(t('fbErr'),'⚠️'))}
 else if(k==='myname'){S.settings.myName=val.trim().slice(0,30);lsSave();syncMyName()}
 else if(k==='accent'){S.settings.accent=val;lsSave();applyTheme()}
 else if(k==='label'){const kk=el.dataset.k;const vv=val.trim();const def=kk==='app'?t('app'):t('L_'+kk);if(!vv||vv===def)delete S.settings.labels[kk];else S.settings.labels[kk]=vv;lsSave();applyTheme();render()}
 else if(k==='catname'||k==='catemoji'||k==='catcolor'){const c=S.settings.cats.find(x=>x.id===id);if(!c)return;if(k==='catcolor')c.color=col(val);else if(k==='catemoji'){if(val.trim())c.emoji=val.trim()}else{const vv=val.trim();c.name=c.k&&vv===t('cat_'+c.k)?'':vv||c.name}lsSave();render()}
});
document.addEventListener('input',ev=>{const el=ev.target;
 if(el.id==='logq'){logQ=el.value;const p=el.selectionStart;render();const n=$('#logq');n.focus();try{n.setSelectionRange(p,p)}catch(e){}}
 else if((el.id==='famt'||el.id==='frate')&&F&&F.t==='exp'){syncF();const g=S.groups[R.g];const a=num(F.amt),r=F.cur?num(F.rate):1;const o=$('#fconv');if(o)o.innerHTML='= '+money(g,isFinite(a*r)?rnd(g,a*r):0)}
 else if(el.dataset.chg==='accent')document.documentElement.style.setProperty('--p',col(el.value))});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#sw').classList.contains('on'))closeSheet();if(e.key==='Enter'&&e.target.id==='newmem'){e.preventDefault();$('[data-act=addmem]').click()}});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',applyTheme);
addEventListener('offline',()=>{if(Object.keys(S.cloud).length)toast(t('offline'),'📶')});

/* ---------- boot ---------- */
lsLoad();applyTheme();readHash();render();if(pendingJoin)joinSheet(pendingJoin);
fbStart();
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
}
