{
const COL=['#ffb3c7','#ffc8a2','#ffe58a','#9fe3c4','#a8d4ff','#c9b6ff'];
const DAYS=['Hë','Ma','Më','En','Pr','Sh','Di'];// Monday-first labels; JS getDay: 0=Sun
const dIdx=d=>(d.getDay()+6)%7;
const $=s=>document.querySelector(s);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const key=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const back=n=>{const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-n);return d};
const KEY='lulezo-v1';
const seed=()=>{const S={habits:[{id:'h1',name:'Lexo 20 faqe',color:COL[5],days:[0,1,2,3,4,5,6]},{id:'h2',name:'Pi 8 gota ujë',color:COL[4],days:[0,1,2,3,4,5,6]},{id:'h3',name:'Ec 30 minuta',color:COL[3],days:[0,1,2,3,4,5]},{id:'h4',name:'Mëso programim',color:COL[0],days:[0,1,2,3,4]},{id:'h5',name:'Pa telefon para gjumit',color:COL[2],days:[0,1,2,3,4,5,6]}],log:{},notes:{},sample:true};
 const rate={h1:.85,h2:.7,h3:.75,h4:.8,h5:.5};let r=7;const rnd=()=>(r=(r*9301+49297)%233280)/233280;
 for(let i=1;i<84;i++){const d=back(i),k=key(d);S.log[k]={};for(const h of S.habits)if(h.days.includes(dIdx(d))&&(i<6&&h.id!=='h5'||rnd()<rate[h.id]))S.log[k][h.id]=1}
 S.log[key(back(0))]={h1:1};return S};
let S;try{S=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){}if(!S||!S.habits)S=seed();
let dbRef=null,busy=false,again=false,t0=0;
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}clearTimeout(t0);t0=setTimeout(push,800)}
async function push(){if(!dbRef)return;if(busy){again=true;return}busy=true;try{await dbRef.set(JSON.parse(JSON.stringify(S)))}catch(e){if(e&&e.code==='invalid_argument'){dbRef=null;$('#sync').textContent='Të dhënat ruhen në këtë shfletues.'}}busy=false;if(again){again=false;push()}}

const done=(h,d)=>!!(S.log[key(d)]||{})[h.id];
const sched=(h,d)=>h.days.includes(dIdx(d));
function streak(h){let n=0;for(let i=0;i<400;i++){const d=back(i);if(!sched(h,d))continue;if(done(h,d))n++;else if(i===0)continue;else break}return n}
function best(h){let b=0,c=0;for(let i=120;i>=0;i--){const d=back(i);if(!sched(h,d))continue;if(done(h,d)){c++;b=Math.max(b,c)}else if(i>0)c=0}return b}
function rate(h,n){let s=0,t=0;for(let i=0;i<n;i++){const d=back(i);if(!sched(h,d))continue;t++;if(done(h,d))s++}return t?Math.round(s/t*100):0}
const stage=n=>n>=14?4:n>=7?3:n>=3?2:n>=1?1:0;
const STN=['farë','filiz','burbuqe','lule','lulëzim i plotë'];

/* ---------- garden ---------- */
function flower(x,base,c,stg,i){
 const H=[0,46,92,130,160][stg],top=base-H;let g=`<g class="${stg>=3?'sway':''}" style="animation-delay:${-i*.7}s">`;
 if(stg===0)return `<ellipse cx="${x}" cy="${base+2}" rx="26" ry="9" fill="#c9a98f"/><ellipse cx="${x}" cy="${base-3}" rx="7" ry="9" fill="#a37f63"/><path d="M${x-3} ${base-9}q3 -6 6 0" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/>`;
 g+=`<path d="M${x} ${base}C${x-6} ${base-H*.4} ${x+6} ${base-H*.7} ${x} ${top}" stroke="#6fbf93" stroke-width="7" fill="none" stroke-linecap="round"/>`;
 g+=`<path d="M${x} ${base-H*.35}q-30 -6 -36 -26q24 0 36 20z" fill="#8fd6ad"/><path d="M${x} ${base-H*.5}q30 -8 34 -28q-24 2 -34 22z" fill="#7cc9a2"/>`;
 if(stg===1)return g+`<path d="M${x} ${top}q-14 -14 -4 -26q12 10 4 26z" fill="#9fe3c4"/></g>`;
 if(stg===2)return g+`<ellipse cx="${x}" cy="${top-12}" rx="13" ry="19" fill="${c}"/><path d="M${x-12} ${top-4}q12 10 24 0q-4 10 -12 12q-8 -2 -12 -12z" fill="#7cc9a2"/></g>`;
 const r=stg===4?30:23,pn=stg===4?8:6;
 if(stg===4)for(let k=0;k<pn;k++){const a=k/pn*Math.PI*2+.4;g+=`<ellipse cx="${x+Math.cos(a)*r*1.15}" cy="${top+Math.sin(a)*r*1.15}" rx="${r*.75}" ry="${r*.48}" transform="rotate(${a*180/Math.PI} ${x+Math.cos(a)*r*1.15} ${top+Math.sin(a)*r*1.15})" fill="${c}" opacity=".55"/>`}
 for(let k=0;k<pn;k++){const a=k/pn*Math.PI*2;g+=`<ellipse cx="${x+Math.cos(a)*r*.8}" cy="${top+Math.sin(a)*r*.8}" rx="${r*.62}" ry="${r*.42}" transform="rotate(${a*180/Math.PI} ${x+Math.cos(a)*r*.8} ${top+Math.sin(a)*r*.8})" fill="${c}"/>`}
 g+=`<circle cx="${x}" cy="${top}" r="${r*.45}" fill="#ffe58a"/><circle cx="${x-r*.12}" cy="${top-r*.12}" r="${r*.16}" fill="#fff" opacity=".7"/>`;
 return g+'</g>'}
function garden(){
 const hs=S.habits.slice(0,8),W=1000,n=hs.length;
 let s=`<svg viewBox="0 0 ${W} 400" role="img" aria-label="Kopshti: ${hs.map(h=>esc(h.name)+', '+STN[stage(streak(h))]).join('; ')}">
 <circle cx="880" cy="70" r="44" fill="#ffe9a8"/><circle cx="880" cy="70" r="64" fill="#ffe9a8" opacity=".35"/>
 <g fill="#fff" opacity=".9"><ellipse cx="170" cy="70" rx="60" ry="20"/><ellipse cx="210" cy="56" rx="40" ry="22"/><ellipse cx="560" cy="44" rx="50" ry="16"/><ellipse cx="594" cy="34" rx="30" ry="16"/></g>
 <path d="M0 250Q180 170 380 225T760 205T1000 225V400H0Z" fill="#d6f2e3"/><path d="M0 285Q240 230 520 270T1000 262V400H0Z" fill="#bfead4"/>
 <path d="M0 330Q500 300 1000 330V400H0Z" fill="#e8d3c2"/><path d="M0 345Q500 318 1000 345" stroke="#d9bfaa" stroke-width="3" fill="none"/>`;
 if(!n)s+=`<text x="500" y="300" text-anchor="middle" class="lb">Kopshti është bosh — mbill zakonin e parë.</text>`;
 hs.forEach((h,i)=>{const x=n===1?500:110+i*(780/(n-1||1)),st=streak(h),stg=stage(st);s+=flower(x,330,h.color,stg,i);
  const lab=h.name.length>16?h.name.slice(0,15)+'…':h.name,w=Math.max(64,lab.length*8.4+20);
  s+=`<g><rect x="${x-w/2}" y="350" width="${w}" height="30" rx="15" fill="#fff" opacity=".92"/><text class="lb" x="${x}" y="370" text-anchor="middle">${esc(lab)}</text></g>`});
 for(let i=0;i<14;i++){const x=30+i*72,y=300+((i*37)%22);s+=`<circle cx="${x}" cy="${y}" r="4" fill="${COL[i%6]}"/>`}
 $('#garden').innerHTML=s+'</svg>';
 const tot=S.habits.reduce((a,h)=>a+streak(h),0),bl=S.habits.filter(h=>stage(streak(h))>=3).length;
 $('#chips').innerHTML=`<span class="chip">${bl} lule në lulëzim</span><span class="chip">${tot} ditë seri gjithsej</span>`}

/* ---------- today ---------- */
const MOODS=[['#ffb3c7','E vështirë','M-6 6q6 -4 12 0'],['#ffc8a2','Kështu-kështu','M-6 5h12'],['#ffe58a','Mirë','M-6 3q6 4 12 0'],['#9fe3c4','Shumë mirë','M-7 2q7 7 14 0'],['#c9b6ff','E mrekullueshme','M-8 1q8 10 16 0z']];
function today(){
 const d=back(0),k=key(d),hs=S.habits.filter(h=>sched(h,d)),dn=hs.filter(h=>done(h,d)).length,p=hs.length?dn/hs.length:0;
 $('#dateL').textContent=d.toLocaleDateString('sq-AL',{weekday:'long',day:'numeric',month:'long'})+` · ${dn} nga ${hs.length} të bëra`;
 const C=2*Math.PI*34;$('#ring').innerHTML=`<circle cx="42" cy="42" r="34" fill="none" stroke="#f4eef6" stroke-width="10"/><circle cx="42" cy="42" r="34" fill="none" stroke="#a68cf5" stroke-width="10" stroke-linecap="round" stroke-dasharray="${C*p} ${C}" transform="rotate(-90 42 42)"/><text x="42" y="48" text-anchor="middle" font-family="Fredoka" font-size="18" fill="#2d2440">${Math.round(p*100)}%</text>`;
 $('#todayL').innerHTML=hs.length?hs.map(h=>{const on=done(h,d),st=streak(h);return `<li style="--c:${h.color}"><button class="ck ${on?'on':''}" data-t="${h.id}" aria-pressed="${on}" aria-label="${esc(h.name)}: ${on?'e bërë':'e pabërë'}"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#2d2440" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5L20 7"/></svg></button><div><div class="hn">${esc(h.name)}</div><div class="st">${STN[stage(st)]}${st>=3&&st<7?` · edhe ${7-st} ditë deri në lule`:st>=7&&st<14?` · edhe ${14-st} ditë deri në lulëzim të plotë`:''}</div></div><span class="pill">${st} ${st===1?'ditë':'ditë'} seri</span></li>`}).join(''):`<li class="empty" style="display:block">Asnjë zakon i planifikuar për sot. Pusho, ose mbill një të ri.</li>`;
 const n=S.notes[k]||{};$('#moods').innerHTML=MOODS.map((m,i)=>`<button class="mood ${n.mood===i?'on':''}" style="--m:${m[0]}" data-m="${i}" aria-pressed="${n.mood===i}" aria-label="${m[1]}" title="${m[1]}"><svg width="34" height="34" viewBox="-17 -17 34 34" aria-hidden="true"><circle cx="-5" cy="-4" r="2.4" fill="#2d2440"/><circle cx="5" cy="-4" r="2.4" fill="#2d2440"/><path d="${m[2]}" transform="translate(0 6)" stroke="#2d2440" stroke-width="2.6" fill="${i===4?'#2d2440':'none'}" stroke-linecap="round"/></svg></button>`).join('');
 if(document.activeElement!==$('#note'))$('#note').value=n.text||''}

/* ---------- week ---------- */
function week(){
 const ds=[...Array(7)].map((_,i)=>back(6-i));
 $('#wk').innerHTML=`<thead><tr><th scope="col">Zakoni</th>${ds.map((d,i)=>`<th scope="col">${DAYS[dIdx(d)]}<br>${d.getDate()}</th>`).join('')}</tr></thead><tbody>${S.habits.map(h=>`<tr style="--c:${h.color}"><td title="${esc(h.name)}">${esc(h.name)}</td>${ds.map((d,i)=>{const s=sched(h,d),on=done(h,d);return `<td><button class="dc ${s?(on?'on':''):'off'} ${i===6?'today':''}" ${s?`data-w="${h.id}|${key(d)}"`:'disabled'} aria-label="${esc(h.name)}, ${DAYS[dIdx(d)]} ${d.getDate()}: ${s?(on?'e bërë':'e pabërë'):'pa plan'}"></button></td>`}).join('')}</tr>`).join('')}</tbody>`}

/* ---------- stats ---------- */
function stats(){
 const hs=S.habits,bestS=hs.reduce((a,h)=>Math.max(a,best(h)),0),r30=hs.length?Math.round(hs.reduce((a,h)=>a+rate(h,30),0)/hs.length):0;
 let total=0;for(const k in S.log)total+=Object.keys(S.log[k]).filter(id=>hs.some(h=>h.id===id)).length;
 const top=hs.slice().sort((a,b)=>streak(b)-streak(a))[0];
 $('#stats').innerHTML=[[`${r30}%`,'Përmbushja në 30 ditë','#efe9ff'],[`${bestS} ditë`,'Seria më e gjatë','#e3f7ee'],[`${total}`,'Herë gjithsej të shënuara','#fff4d1'],[top?esc(top.name):'—','Lulja më e fortë tani','#ffe9ef']].map(x=>`<div class="stat" style="--s:${x[2]}"><span class="small muted">${x[1]}</span><b style="${x[0].length>9?'font-size:22px':''}">${x[0]}</b></div>`).join('');
 const start=back(83);const off=dIdx(start);let cells='';for(let i=0;i<off;i++)cells+='<i style="visibility:hidden"></i>';
 for(let i=83;i>=0;i--){const d=back(i),sc=hs.filter(h=>sched(h,d)),f=sc.length?sc.filter(h=>done(h,d)).length/sc.length:0;const c=f===0?'#f4eef6':f<.4?'#e4d9ff':f<.8?'#c9b6ff':'#a68cf5';cells+=`<i style="background:${c}" title="${d.toLocaleDateString('sq-AL',{day:'numeric',month:'short'})}: ${Math.round(f*100)}%"></i>`}
 $('#heat').innerHTML=cells;
 $('#bars').innerHTML=hs.length?hs.map(h=>{const r=rate(h,30);return `<div class="bar" style="--c:${h.color}"><span>${esc(h.name)}</span><div class="t"><i style="width:${r}%"></i></div><span>${r}%</span></div>`}).join(''):'<p class="muted">Ende pa zakone.</p>'}

/* ---------- habits ---------- */
function habits(){
 $('#sampleNote').textContent=S.sample?'Këto janë zakone shembull me histori të shpikur — ndryshoji ose fshiji dhe kopshti bëhet yti.':`${S.habits.length} zakone në kopsht.`;
 $('#hg').innerHTML=S.habits.length?S.habits.map(h=>{const st=streak(h);return `<div class="hc" style="--c:${h.color}"><h3 style="margin:0">${esc(h.name)}</h3><div class="small muted">${h.days.length===7?'Çdo ditë':h.days.map(i=>DAYS[i]).join(', ')}</div><div><span class="pill">${st} ditë seri</span> <span class="pill">më e mira ${best(h)}</span></div><div class="small">Faza: <b>${STN[stage(st)]}</b></div><div class="acts"><button class="btn soft" data-e="${h.id}">Ndrysho</button><button class="btn soft" data-d="${h.id}">Fshi</button></div></div>`}).join(''):'<div class="empty box">Kopshti është bosh. Mbill zakonin e parë dhe shiko si rritet.</div>'}
function all(){garden();today();week();stats();habits()}

/* ---------- dialog ---------- */
let edit=null,selC=COL[0],selD=[];
function openDlg(h){edit=h||null;$('#dlgT').textContent=h?'Ndrysho zakonin':'Mbill një zakon';$('#hName').value=h?h.name:'';selC=h?h.color:COL[S.habits.length%6];selD=h?h.days.slice():[0,1,2,3,4,5,6];drawPick();const d=$('#dlg');try{d.showModal()}catch(e){d.setAttribute('open','')}$('#hName').focus()}
function drawPick(){$('#sw').innerHTML=COL.map(c=>`<button type="button" style="--c:${c}" class="${c===selC?'on':''}" data-c="${c}" aria-label="Ngjyra ${c}" aria-pressed="${c===selC}"></button>`).join('');$('#dd').innerHTML=DAYS.map((n,i)=>`<button type="button" class="${selD.includes(i)?'on':''}" data-dd="${i}" aria-pressed="${selD.includes(i)}">${n}</button>`).join('')}
$('#sw').onclick=e=>{const b=e.target.closest('[data-c]');if(b){selC=b.dataset.c;drawPick()}};
$('#dd').onclick=e=>{const b=e.target.closest('[data-dd]');if(!b)return;const i=+b.dataset.dd;selD=selD.includes(i)?selD.filter(x=>x!==i):[...selD,i].sort();drawPick()};
$('#cancel').onclick=()=>$('#dlg').close();
$('#hf').onsubmit=e=>{e.preventDefault();const name=$('#hName').value.trim();if(!name){$('#hName').focus();return}if(!selD.length){$('#dd').animate([{transform:'translateX(-4px)'},{transform:'translateX(4px)'},{transform:'none'}],{duration:200});return}
 if(edit){Object.assign(edit,{name,color:selC,days:selD})}else S.habits.push({id:'h'+Date.now().toString(36),name,color:selC,days:selD});S.sample=false;save();$('#dlg').close();all()};
$('#addB').onclick=()=>openDlg();$('#addB2').onclick=()=>openDlg();

let undo=null,tt=0;
function toast(msg,fn){clearTimeout(tt);$('#toastBox').innerHTML=`<div class="toast" role="status"><span>${esc(msg)}</span>${fn?'<button id="undo">Zhbëj</button>':''}</div>`;undo=fn;if(fn)$('#undo').onclick=()=>{undo&&undo();$('#toastBox').innerHTML=''};tt=setTimeout(()=>{$('#toastBox').innerHTML='';undo=null},6000)}
document.addEventListener('click',e=>{
 const t=e.target.closest('[data-t]');if(t){const k=key(back(0)),id=t.dataset.t;S.log[k]=S.log[k]||{};if(S.log[k][id])delete S.log[k][id];else{S.log[k][id]=1;const h=S.habits.find(x=>x.id===id),st=streak(h);if([1,3,7,14].includes(st))toast(st===1?`${h.name}: fara mbiu!`:`${h.name}: u bë ${STN[stage(st)]}!`)}save();all();return}
 const w=e.target.closest('[data-w]');if(w){const [id,k]=w.dataset.w.split('|');S.log[k]=S.log[k]||{};if(S.log[k][id])delete S.log[k][id];else S.log[k][id]=1;save();all();return}
 const m=e.target.closest('[data-m]');if(m){const k=key(back(0));S.notes[k]=Object.assign({},S.notes[k],{mood:+m.dataset.m});save();today();return}
 const ed=e.target.closest('[data-e]');if(ed){openDlg(S.habits.find(h=>h.id===ed.dataset.e));return}
 const dl=e.target.closest('[data-d]');if(dl){const i=S.habits.findIndex(h=>h.id===dl.dataset.d),h=S.habits[i];S.habits.splice(i,1);save();all();toast(`“${h.name}” u fshi`,()=>{S.habits.splice(i,0,h);save();all()})}});
let nt=0;$('#note').addEventListener('input',()=>{clearTimeout(nt);$('#noteS').textContent='Duke shkruar…';nt=setTimeout(()=>{const k=key(back(0));S.notes[k]=Object.assign({},S.notes[k],{text:$('#note').value.slice(0,2000)});save();$('#noteS').textContent='U ruajt.'},600)});
all();

/* ---------- account sync ---------- */
(async()=>{try{if(!window.claude||!claude.use)return;const [db,u]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!u)return;const id=await u.id();if(!id)return;
 const ref=db.doc('data/users/'+id+'/garden');const to=setTimeout(()=>{$('#sync').textContent='Llogaria nuk u arrit ende — të dhënat ruhen në këtë shfletues.'},10000);
 const snap=await ref.get();clearTimeout(to);if(snap.exists){const r=snap.data();if(r&&r.habits&&!(r.sample&&!S.sample)){S=JSON.parse(JSON.stringify(r));try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}all()}}
 dbRef=ref;$('#sync').textContent='Kopshti ruhet në llogarinë tënde dhe të ndjek në çdo pajisje.';if(!snap.exists||S.sample===false)push()}catch(e){}})();
}
