/* ===== 2. LỚP ĐỒNG BỘ (Firebase hoặc BroadcastChannel+localStorage) ===== */
const useFB=!!(typeof FIREBASE_CONFIG!=='undefined'&&FIREBASE_CONFIG&&window.firebase);let fdb;
if(useFB){firebase.initializeApp(FIREBASE_CONFIG);fdb=firebase.database()}
const TS=()=>useFB?firebase.database.ServerValue.TIMESTAMP:Date.now();
const LK='gs_local',bc=new BroadcastChannel('gs'),lis=[];let store=JSON.parse(localStorage.getItem(LK)||'{}');
const ks=p=>p.split('/').filter(Boolean);
function lget(p){let o=store;for(const x of ks(p)){if(o==null)return null;o=o[x]}return o===undefined?null:o}
function lset(p,v){const k=ks(p);let o=store;k.slice(0,-1).forEach(x=>{if(typeof o[x]!='object'||o[x]==null)o[x]={};o=o[x]});v==null?delete o[k.at(-1)]:o[k.at(-1)]=v}
const fire=()=>lis.forEach(([p,cb])=>cb(lget(p)));
bc.onmessage=()=>{store=JSON.parse(localStorage.getItem(LK)||'{}');fire()};
const DB={set(p,v){if(useFB)return fdb.ref(p).set(v);lset(p,v);localStorage.setItem(LK,JSON.stringify(store));bc.postMessage(1);fire()},
 on(p,cb){if(useFB)fdb.ref(p).on('value',s=>cb(s.val()));else{lis.push([p,cb]);cb(lget(p))}}};

/* ===== 3. NGÂN HÀNG CÂU HỎI ===== */
const DEF={
r1:[
{q:"Which device turns handwritten notes on paper into editable digital text?",o:["Smart pen","Stapler","Chalkboard","Ruler"],a:0},
{q:"How does a smart water bottle help students stay healthy during study hours?",o:["Cools the classroom","Tracks water intake and reminds them to drink","Prints worksheets","Grades tests"],a:1},
{q:"Which feature of a smartwatch helps students manage a 45-minute study session?",o:["Timer and focus alarm","Projector lens","Paper shredder","Chalk tray"],a:0},
{q:"How do VR headsets support students in Science or Geography classes?",o:["Makes bags lighter","Provides 3D virtual simulations and environments","Replaces teachers","Erases ink"],a:1},
{q:"What is a key benefit of an interactive whiteboard in the classroom?",o:["Touch, draw, and move objects directly on screen","Only plays music","Needs no power","No images"],a:0},
{q:"Why do many students prefer e-readers for reading long reference materials?",o:["Stores many books and adjusts font size/brightness","Heavier than 30 books","No English","Breaks easily"],a:0},
{q:"What can a smart desk lamp do to protect students' eyes?",o:["Adjusts brightness automatically based on room light","Rings school bell","Locks door","Translates Vietnamese"],a:0},
{q:"How can a scanning smart pen help when a student reads an English article?",o:["Scans words to show meanings or read pronunciation aloud","Folds paper planes","Measures temperature","Sharpens pencils"],a:0},
{q:"Which of the following is NOT usually a smart classroom device?",o:["Interactive display","Smart pen","Wooden ruler","Smart projector"],a:2},
{q:"Why might a teacher ask students to switch smartwatches to \"Class / Focus mode\" during a lesson?",o:["Reduces notification distractions","Charges faster","Makes screen bigger","Cleans glass"],a:0},
{q:"Modern devices are very ______ because they save time and make learning easier.",o:["convenient","careless","noisy","fragile"],a:0},
{q:"A smart bottle is useful for ______ how much water you drink daily.",o:["track","tracking","tracked","to tracking"],a:1}],
r2:[
{l:"P",q:"First letter of the word meaning \"easy to carry around\"?",a:"Portable",b:"A smart pen is a ______ (practical / painful) study tool.",ba:"Practical"},
{l:"O",q:"Opposite of \"off\" on a smart device?",a:"On",b:"Turn ______ (on / out) the smart lamp when the room is dark.",ba:"On"},
{l:"R",q:"A smart pen can ______ (record / erase) voice notes during class.",a:"Record",b:"A smartwatch can ______ (remind / refuse) you to take a break.",ba:"Remind"},
{l:"T",q:"A smartwatch can set a study ______ (timer / table).",a:"Timer",b:"Touchscreens are a common ______ (technology / tradition) in class.",ba:"Technology"},
{l:"A",q:"A smart bottle can connect to a phone ______ (app / ant).",a:"App",b:"Some smartwatches give an ______ (alarm / apple) in the morning.",ba:"Alarm"},
{l:"B",q:"A smart water bottle holds a ______ (beverage / bicycle).",a:"Beverage",b:"Charging a device needs a ______ (battery / blanket).",ba:"Battery"},
{l:"L",q:"Smart devices support ______ (learning / laughing) at school.",a:"Learning",b:"Smart lamps help protect your ______ (light / eyesight).",ba:"Light"},
{l:"E",q:"You can ______ (edit / eat) digital notes on a tablet.",a:"Edit",b:"Good apps make studying ______ (easier / harder).",ba:"Easier"}],
r3:{
easy:[{q:"Name ONE useful task a smart pen can do in a classroom.",a:"Digitizing notes / scanning & translating words / recording audio notes"},
{q:"True or False: A smartwatch can help students track time and daily activity.",a:"True"},
{q:"Why do people use a smart water bottle instead of a normal bottle?",a:"Reminds them to drink water and tracks intake"},
{q:"Fill in the blank: \"We use smart devices ______ (to study / studied) more effectively.\"",a:"to study"}],
mid:[{q:"How could a smart pen help a student who writes fast during lectures but forgets details later?",a:"Syncs notes digitally / records or organizes notes easily"},
{q:"Give ONE way a smartwatch can distract a student AND ONE way it can help them focus.",a:"Distraction: notifications/messages. Focus: timers/alarms/reminders"},
{q:"If you upgrade a smart water bottle for students, what feature would you add?",a:"Temperature display / break reminder / hydration tracker"},
{q:"Complete the sentence: \"Schools ______ (have adopted / adopted) more digital tools over the past few years.\"",a:"have adopted"}],
hard:[{q:"Early reading/scanning tools for learners were pioneered by Ray Kurzweil, while digital note-taking smart pens became famous through brands like Livescribe. Who benefits most from a scanning/note-taking smart pen in class, and why?",a:"Open answer (e.g. students with dyslexia / fast note-takers / language learners)"},
{q:"Mainstream commercial smartwatches became hugely popular with the Apple Watch (Apple, under Tim Cook), following earlier smartwatches like Pebble. Why is a smartwatch useful for study time management yet sometimes restricted during exams?",a:"Useful: timer/reminders. Restricted: can hold notes, messages, internet access → cheating risk"},
{q:"Smart hydration bottles gained popularity through products like HidrateSpark (Alex Yang and co-founders; glows/reminds you to drink and syncs with an app). What is one thing a smart bottle CANNOT measure about a person's health?",a:"e.g. blood pressure, heart rate, sleep, body temperature, whether the body is actually hydrated"},
{q:"Imagine YOU are the inventor creating a brand-new smart classroom item. What problem in your own classroom would you solve first, and who is your target user?",a:"Open answer – judge by clarity of problem + user"}]}};
let Q=JSON.parse(localStorage.getItem('gs_bank')||'null')||DEF;
const PTS={easy:200,mid:400,hard:700},LVN={easy:'Dễ',mid:'Trung bình',hard:'Khó'};
const SHOP=[{id:'lolli',e:'🍭',n:'Kẹo mút',p:100},{id:'choco',e:'🍫',n:'Kẹo socola',p:200}];

/* ===== 4. TIỆN ÍCH CHUNG ===== */
const $=s=>document.querySelector(s),qs=new URLSearchParams(location.search),role=qs.get('role'),room=(qs.get('room')||'').toUpperCase();
const R=p=>`rooms/${room}/${p}`;let D={teams:{},state:{turn:0,scores:{}},presses:{}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let AC;function beep(f=880,d=.4){try{AC=AC||new AudioContext();const o=AC.createOscillator(),g=AC.createGain();o.frequency.value=f;o.connect(g);g.connect(AC.destination);g.gain.setValueAtTime(.3,AC.currentTime);g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+d);o.start();o.stop(AC.currentTime+d)}catch(e){}}
const TEAMS={'111':{id:'t1',name:'Tổ 1'},'112':{id:'t2',name:'Tổ 2'},'114':{id:'t4',name:'Tổ 4'}};
const tids=()=>['t1','t2','t4'];
function order(){const q=D.state.q||0,wr=D.state.wrong||[];return Object.entries(D.presses||{}).filter(([id,v])=>v.q===q&&!wr.includes(id)).map(([id,v])=>({id,t:v.t})).sort((a,b)=>a.t-b.t)}
const winner=()=>order()[0]||null,tn=id=>Object.values(TEAMS).find(t=>t.id===id)?.name||'?';

function confetti(n=140){n=Math.round(n*.6);if(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches)return;const c=document.createElement('canvas');c.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:99';c.width=innerWidth;c.height=innerHeight;document.body.appendChild(c);const x=c.getContext('2d');if(!x){c.remove();return}const cl=['#ffd166','#06d6a0','#ef476f','#8ecae6','#fff8e7'],p=Array.from({length:n},()=>({x:innerWidth/2+(Math.random()-.5)*240,y:innerHeight*.62,vx:(Math.random()-.5)*18,vy:-Math.random()*19-6,s:6+Math.random()*8,r:Math.random()*6,vr:(Math.random()-.5)*.4,c:cl[Math.random()*5|0]}));let f=0;(function a(){x.clearRect(0,0,c.width,c.height);p.forEach(q=>{q.vy+=.45;q.x+=q.vx;q.y+=q.vy;q.r+=q.vr;x.save();x.translate(q.x,q.y);x.rotate(q.r);x.fillStyle=q.c;x.fillRect(-q.s/2,-q.s/4,q.s,q.s/2);x.restore()});++f<130?requestAnimationFrame(a):c.remove()})()}
const chime=()=>[523,659,784,1046].forEach((f,i)=>setTimeout(()=>beep(f,.3),i*110)),buzz=()=>{beep(140,.5);setTimeout(()=>beep(110,.5),120)};
function ticks(){for(let k=0;k<28;k++)setTimeout(()=>beep(1500,.04),4000*Math.pow(k/28,1.6))}
/* ===== 5. LANDING ===== */
function landing(){
 const code=Math.random().toString(36).slice(2,6).toUpperCase();
 $('#app').innerHTML=`<div class="land"><h1>🔔 Inventions for the Classroom</h1><p class="mut">Gameshow lớp 10 – bấm chuông thời gian thực</p>
 <p>Mã phòng</p><input id="rc" value="${code}" maxlength="8" style="text-transform:uppercase">
 <div class="row"><button class="pri" onclick="go('admin')">Tôi là Admin / MC</button><button onclick="go('')">Tôi là Người chơi</button></div>
 <p class="mut">${useFB?'🟢 Đang dùng Firebase (qua mạng).':'🟡 Chế độ offline: chỉ đồng bộ giữa các tab cùng trình duyệt. Xem hướng dẫn để bật Firebase.'}</p></div>`}
function go(r){const c=$('#rc').value.trim().toUpperCase();if(c)location.search=`?room=${c}${r?'&role='+r:''}`}

/* ===== 6. NGƯỜI CHƠI ===== */
function player(){
 let id=localStorage.getItem('gs_'+room);if(!['t1','t2','t4'].includes(id))id=null;
 const join=()=>{$('#app').innerHTML=`<div class="land"><h1>Phòng ${room}</h1><p>Nhập mã tổ do giáo viên cấp</p><input id="tcode" inputmode="numeric" maxlength="3" placeholder="VD: 111" style="font-size:2rem;text-align:center"><div id="err" style="color:var(--red);min-height:1.5em"></div><button class="pri" style="width:100%;font-size:1.2rem" onclick="doJoin()">Vào chơi</button></div>`};
 window.doJoin=()=>{const t=TEAMS[$('#tcode').value.trim()];if(!t){$('#err').textContent='Mã không đúng. Hỏi giáo viên nhé!';return}id=t.id;localStorage.setItem('gs_'+room,id);DB.set(R('teams/'+id),{name:t.name,j:TS()});start()};
 const shopView=()=>{const o=D.orders?.[id]||{},bal=(D.state.scores?.[id]||0)-(o.spent||0);
  $('#app').innerHTML=`<div class="center"><div class="hd" style="font-size:1.4rem">${esc(tn(id))}</div><div class="mut">Điểm có thể dùng để đổi quà</div><div class="score">${bal}</div></div>
  <div class="shop">${SHOP.map((it,k)=>`<div class="item"><div class="em">${it.e}</div><div class="nm">${it.n}</div><div class="mut">${it.p} điểm</div><button class="pri" ${bal<it.p?'disabled':''} onclick="buy(${k})">Mua</button></div>`).join('')}</div>
  <div class="center mut">${Object.entries(o.items||{}).map(([k,c])=>{const it=SHOP.find(x=>x.id===k);return it?it.e+' ×'+c:''}).join(' &nbsp; ')||'Chưa mua gì'}</div>`};
 window.buy=k=>{const it=SHOP[k],o=D.orders?.[id]||{},bal=(D.state.scores?.[id]||0)-(o.spent||0);if(bal<it.p)return;if(!confirm(`Mua ${it.n} với ${it.p} điểm?`))return;const items={...(o.items||{})};items[it.id]=(items[it.id]||0)+1;DB.set(R('orders/'+id),{spent:(o.spent||0)+it.p,items});navigator.vibrate?.(60)};
 const r3View=()=>{const r=D.state.r3,mine=r.tid===id;let h;
  if(r.phase==='pick')h=mine?`<div class="big center">Chọn độ khó câu hỏi của tổ bạn</div>${['easy','mid','hard'].map(k=>`<button class="pri" style="display:block;width:100%;margin:.7rem 0;padding:1rem;font-size:1.3rem" onclick="pick3('${k}')">${LVN[k]} · +${PTS[k]} điểm</button>`).join('')}`:`<div class="big center">⏳ ${esc(tn(r.tid))} đang chọn độ khó…</div>`;
  else h=`<div class="big center">${mine?'🎯 Câu '+LVN[r.lv]+' của tổ bạn!<br>Nhìn lên màn hình và trả lời nhé.':esc(tn(r.tid))+' đang trả lời câu '+LVN[r.lv]}</div>`;
  $('#app').innerHTML=`<div class="center"><div class="hd" style="font-size:1.4rem">${esc(tn(id))}</div><div class="score">${D.state.scores?.[id]||0} điểm</div></div><div style="padding:1rem;max-width:480px;margin:auto">${h}</div>`};
 window.pick3=lv=>{const r=D.state.r3;if(!r||r.phase!=='pick'||r.tid!==id)return;navigator.vibrate?.(60);DB.set(R('pick3'),{tid:id,lv,seq:r.seq})};
 const draw=()=>{if(D.state.shop)return shopView();if(['pick','show'].includes(D.state.r3?.phase))return r3View();const w=winner(),mine=w&&w.id===id;if(mine&&!window._wm)confetti(90);window._wm=!!mine;const blk=(D.state.wrong||[]).includes(id),sc=D.state.scores?.[id]||0;
  $('#app').innerHTML=`<div class="center"><div class="hd" style="font-size:1.6rem">${esc(tn(id))}</div><div class="score">${sc} điểm</div></div>
  <div class="bellwrap"><button id="bell" class="${w?(mine?'win':'lock'):blk?'lock':''}" ${w||blk?'disabled':''}>${blk?'Bạn đã trả lời sai câu này':!w?'BẤM!':mine?'🎉 Bạn nhanh nhất!':'Đội '+esc(tn(w.id))+' đã giành quyền bấm chuông trước!'}</button>
  <div class="mut center">${blk?'Nhường tổ khác – chờ câu tiếp theo…':!w?'Sẵn sàng – bấm thật nhanh!':mine?'Giơ tay trả lời!':'Chờ Admin mở khóa lượt mới…'}</div></div>`;
  const b=$('#bell');b.onclick=()=>{if(winner()||(D.state.wrong||[]).includes(id))return;navigator.vibrate?.(80);DB.set(R('presses/'+id),{turn:D.state.turn||0,q:D.state.q||0,t:TS()})}};
 const start=()=>{DB.on(R('teams'),v=>{D.teams=v||{};draw()});DB.on(R('state'),v=>{D.state=v||{turn:0,scores:{}};draw()});DB.on(R('presses'),v=>{D.presses=v||{};draw()});DB.on(R('orders'),v=>{D.orders=v||{};draw()})};
 id?start():join();
}

/* ===== 7. ADMIN ===== */
const U={tab:'r1',i1:0,rev:0,sel:null,done:Array(8).fill(0),bk:0,lv:'easy',i3:0,cur:null,sign:1,lastW:'',cr:null,hid:1,sw:null};
const TABS=[['r1','Chặng 1'],['r2','Chặng 2'],['r3','Chặng 3'],['end','Tổng kết']];
let tv=null,tl=0;
function T(s){clearInterval(tv);tl=s;tick();tv=setInterval(()=>{tl--;tick();if(tl<=0){clearInterval(tv);beep(300,1)}},1000)}
function tick(){const e=$('#timer');e.textContent=Math.max(tl,0);e.className=tl>0&&tl<=5?'red':''}
const save=()=>DB.set(R('state'),D.state);
function ptsTo(id,n,sg){D.state.scores=D.state.scores||{};D.state.scores[id]=(D.state.scores[id]||0)+n*(sg||1);U.pop=U.pop||{};U.pop[id]=(U.pop[id]||0)+n*(sg||1);save()}
function pts(n){if(!U.cur)return alert('Hãy bấm chọn một tổ ở hàng "Tổ đang chấm" trước.');ptsTo(U.cur,n,U.sign)}
function newTurn(){D.state.turn=(D.state.turn||0)+1;D.state.q=(D.state.q||0)+1;D.state.wrong=[];U.cur=null;save()}
function reopen(){const w=winner();if(w){D.state.wrong=[...(D.state.wrong||[]),w.id];U.cur=null;save()}}
const blocked=id=>(D.state.wrong||[]).includes(id);
function press(i){const id=tids()[i];if(id&&!winner()&&!blocked(id))DB.set(R('presses/'+id),{turn:D.state.turn||0,q:D.state.q||0,t:TS()})}

function admin(){
 const link=location.origin+location.pathname+'?room='+room;
 $('#app').innerHTML=`<div id="top"><div id="banner"></div></div><div id="wrap"><main><div id="nav"></div>
 <div id="pick" class="row"></div><div id="tm"><span id="timer">0</span>${[15,20,45,60].map(s=>`<button onclick="T(${s})">${s}s</button>`).join('')}<button onclick="clearInterval(tv);tl=0;tick()">Dừng</button></div><div id="view"></div></main>
 <aside><div class="row"><button class="no" onclick="reopen()">❌ Sai → cho tổ khác bấm</button><button class="pri" onclick="newTurn()">🔓 Câu mới – mở cho tất cả (Space)</button></div><div id="side"></div></aside></div>`;
 DB.on(R('teams'),v=>{D.teams=v||{};side()});
 DB.on(R('state'),v=>{D.state=v||{};D.state.turn=D.state.turn||0;D.state.q=D.state.q||0;D.state.scores=D.state.scores||{};side();if(U.tab==='end')main()});
 DB.on(R('presses'),v=>{D.presses=v||{};side()});
 DB.on(R('orders'),v=>{D.orders=v||{};if(U.tab==='end')main()});
 DB.on(R('pick3'),v=>{const r=D.state.r3;if(!v||!r||r.phase!=='pick'||v.seq!==r.seq||v.tid!==r.tid||!Q.r3[v.lv])return;const L=Q.r3[v.lv];U.u3=U.u3||{};const i=(U.u3[v.lv]||0)%L.length;U.u3[v.lv]=(U.u3[v.lv]||0)+1;U.rev=0;D.state.r3={phase:'show',tid:r.tid,lv:v.lv,i,seq:r.seq};save();if(U.tab==='r3')main()});
 addEventListener('keydown',e=>{if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;if(e.code==='Space'){e.preventDefault();newTurn()}else if(/^[1-9]$/.test(e.key))press(+e.key-1)});
 main();
}
function side(){
 const w=winner(),key=w?w.id+'|'+D.state.q+'|'+(D.state.wrong||[]).length:'',b=$('#banner');if(!b)return;
 if(key!==U.lastW){U.lastW=key;if(w){beep(988,.5);setTimeout(()=>beep(1318,.6),250);U.cur=w.id}}
 const o=order(),used=tids().filter(i=>blocked(i)).map(tn);
 b.className=w?'hit':'';
 b.innerHTML=w?`<span class="ring">🔔</span> ${esc(tn(w.id))} bấm chuông đầu tiên!${o.length>1?`<div style="font-size:1rem;font-weight:400">${o.map((x,i)=>`${i+1}. ${esc(tn(x.id))} (+${((x.t-o[0].t)/1000).toFixed(2)}s)`).join(' &nbsp; ')}</div>`:''}`:'Đang chờ bấm chuông… <small>(phím 1-3 = bấm thay tổ)</small>'+(used.length?`<div style="font-size:1rem;font-weight:400">Đã trả lời sai (bị khóa câu này): ${used.join(', ')}</div>`:'');
 const ids=tids().sort((a,b)=>(D.state.scores[b]||0)-(D.state.scores[a]||0));
 $('#side').innerHTML=`<div class="card"><div class="hd" style="font-size:1.4rem">🏆 Bảng xếp hạng</div>${ids.map((id,i)=>`<div class="rank ${U.cur===id?'sel':''}" data-id="${id}" style="flex-wrap:wrap" onclick="U.cur='${id}';side()"><span>${D.teams[id]?'🟢':'⚪'}</span><span class="nm">${i==0&&(D.state.scores[id]||0)>0?'👑':i+1+'.'} ${esc(tn(id))}</span><span class="pt">${D.state.scores[id]||0}</span><div class="row" style="width:100%;margin:.2rem 0 0;gap:.3rem">${[100,200,400,700,800].map(n=>`<button style="padding:.3em .55em" onclick="event.stopPropagation();ptsTo('${id}',${n},U.sign)">${U.sign>0?'+':'−'}${n}</button>`).join('')}</div></div>`).join('')}
 <p class="mut">Tổ đang chọn: <b style="color:var(--yel)">${U.cur?esc(tn(U.cur)):'—'}</b></p>
 <div class="row"><button class="${U.sign>0?'ok':'no'}" onclick="U.sign*=-1;side()">${U.sign>0?'CỘNG (+)':'TRỪ (−)'}</button></div>
 <div class="row">${[100,200,400,700,800].map(n=>`<button onclick="pts(${n})">${U.sign>0?'+':'−'}${n}</button>`).join('')}</div>
 <div class="row"><input id="cp" type="number" style="width:90px" placeholder="điểm"><button onclick="pts(+$('#cp').value||0)">Áp dụng</button></div></div>`;
 Object.entries(U.pop||{}).forEach(([id,n])=>{const r=document.querySelector(`.rank[data-id="${id}"]`);if(!r||!n)return;r.querySelector('.pt').classList.add('pop');const f=document.createElement('span');f.className='fl'+(n<0?' neg':'');f.textContent=(n>0?'+':'−')+Math.abs(n);r.appendChild(f);setTimeout(()=>f.remove(),1400)});U.pop={};
 const pk=$('#pick');if(pk)pk.innerHTML='<b>Tổ đang chấm:</b>'+tids().map(id=>`<button class="${U.cur===id?'pri':''}" onclick="U.cur='${id}';side()">${tn(id)}</button>`).join('')+(U.cur?'':' <span style="color:var(--red)">⚠ chưa chọn tổ</span>');
 document.querySelectorAll('.cn').forEach(e=>e.textContent=U.cur?tn(U.cur):'(chọn tổ)');
}
function main(){
 {const ph=D.state.r3?.phase;if(U.tab!=='r3'&&ph&&ph!=='off'){D.state.r3={phase:'off'};save()}}
 $('#nav').innerHTML=`<nav>${TABS.map(([k,n])=>`<button class="${U.tab===k?'on':''}" onclick="U.tab='${k}';main()">${n}</button>`).join('')}</nav>`;
 $('#view').innerHTML=({r1,r2,r3,end})[U.tab]();
 side();
}
const set=(k,v)=>{U[k]=v;main()};


function r1(){const q=Q.r1[U.i1];return `<h2 class="hd">Chặng 1 – Bấm chuông + Vòng quay</h2><div class="nums">${Q.r1.map((_,i)=>`<button class="n ${i==U.i1?'on':''}" onclick="goQ(${i})">${i+1}</button>`).join('')}</div>
 <div class="card"><div class="big">${esc(q.q)}</div><div class="opts">${q.o.map((o,i)=>`<div class="opt ${U.rev&&i==q.a?'ok':''} ${(U.bad||[]).includes(i)?'bad':''}" onclick="pick(${i})"><b>${'ABCD'[i]}</b>${esc(o)}</div>`).join('')}</div></div>
 <div id="r1msg" class="big" style="color:var(--yel);min-height:1.4em"></div>
 <div class="row"><button onclick="revealAns()">👁 Hiện đáp án</button><button onclick="nextQ()">➡️ Câu tiếp</button></div>
 <small class="mut">Chỉ cần bấm vào đáp án tổ trả lời. Đúng → tự quay và cộng điểm cho tổ bấm nhanh nhất hợp lệ. Sai → tổ đó bị khóa, tổ khác được trả lời.</small><div id="wheelbox">${wheelHTML()}</div><div id="punbox"></div>`}
function goQ(i){U.i1=i;U.rev=0;U.bad=[];U.aw=0;wres='';WG=mainWheel();newTurn();main()}
function nextQ(){goQ((U.i1+1)%Q.r1.length)}
function revealAns(){U.rev=1;document.querySelectorAll('.opt')[Q.r1[U.i1].a]?.classList.add('ok')}
function pick(i){const q=Q.r1[U.i1],w=winner(),m=$('#r1msg');if(U.aw)return;
 if(!w){m.textContent='⏳ Chưa có tổ nào bấm chuông hợp lệ.';return}
 const el=document.querySelectorAll('.opt')[i];
 if(i===q.a){U.aw=1;U.rev=1;el.classList.add('ok');m.textContent=`✅ ${tn(w.id)} trả lời đúng! Đang quay…`;chime();spin(w.id)}
 else{if((U.bad||[]).includes(i))return;U.bad=[...(U.bad||[]),i];el.classList.add('bad');buzz();
  D.state.wrong=[...(D.state.wrong||[]),w.id];save();
  if(D.state.wrong.length>=3){U.aw=1;revealAns();m.textContent='❌ Cả 3 tổ đều sai.'}
  else m.textContent=`❌ ${tn(w.id)} sai – bị khóa câu này. Chờ tổ khác bấm chuông.`}}

const W1=[100,200,300,150,250,'🔁 +100 & quay lại','😈 Hình phạt','😈 Hình phạt'],W1C=['#ffd166','#06d6a0','#8ecae6','#fff8e7','#f4a261','#b8f2e6','#ef476f','#ef476f'];
const PUN=['🥤 Xếp cốc giấy','🐾 Miêu tả sinh vật','🎨 Đọc màu chữ'],PUNC=['#f4a261','#8ecae6','#cdb4db'];
const mainWheel=()=>({segs:W1,cols:W1C,rot:0});let WG=mainWheel(),wres='';
function wheelHTML(){const n=WG.segs.length,a=360/n;return `<div class="wheelwrap"><div class="ptr">▼</div><div id="wheel" style="transform:rotate(${WG.rot}deg);background:conic-gradient(${WG.cols.map((c,i)=>`${c} ${i*a}deg ${(i+1)*a}deg`).join(',')})">${WG.segs.map((t,i)=>`<span style="transform:translate(-50%,-50%) rotate(${i*a+a/2}deg) translateY(-105px)">${t}</span>`).join('')}</div></div><div id="wres" class="center big" style="color:var(--yel)">${wres}</div>`}
function spin(tid){const n=WG.segs.length,a=360/n,i=Math.floor(Math.random()*n),wl=$('#wheel');
 WG.rot+=1800+((((360-(i+.5)*a-WG.rot%360)%360)+360)%360);wres='';
 if(wl){void wl.offsetWidth;wl.style.transform=`rotate(${WG.rot}deg)`;$('#wres').textContent=''}ticks();
 setTimeout(()=>spinDone(tid,i),4100)}
function spinDone(tid,i){const pun=WG.segs===PUN,v=WG.segs[i];let t;
 if(pun){t=`😈 ${tn(tid)} nhận hình phạt: ${v}`;startPun(i,tid)}
 else if(typeof v==='number'){if(v){ptsTo(tid,v);confetti(v>=250?170:100)}t=v?`+${v} điểm cho ${tn(tid)}!`:'Không được điểm 😅'}
 else if(i===5){ptsTo(tid,100);confetti(70);t=`+100 điểm cho ${tn(tid)} – quay lại!`;setTimeout(()=>spin(tid),1800)}
 else{t=`😈 ${tn(tid)} dính HÌNH PHẠT! Quay hình phạt lần 2…`;setTimeout(()=>{WG={segs:PUN,cols:PUNC,rot:0};const b=$('#wheelbox');if(b)b.innerHTML=wheelHTML();setTimeout(()=>spin(tid),700)},1800)}
 wres=t;const e=$('#wres');if(e)e.textContent=t;beep(pun||i>5?300:1046,.5)}
function startPun(i,tid){U.pa=0;let h=`<div class="card"><div class="hd" style="font-size:1.6rem">😈 Hình phạt của ${esc(tn(tid))}: ${PUN[i]}</div>`;
 if(i===0)h+=`<p class="big">Xếp càng nhiều cốc đứng vững càng tốt. Cốc đổ hoặc hết 15 giây thì dừng.</p><button class="pri" onclick="T(15)">▶ Bắt đầu 15s</button>`;
 if(i===1){U.cr=CRE[Math.floor(Math.random()*CRE.length)];U.hid=1;h+=`<p class="big">Miêu tả 1 sinh vật gần gũi cho tổ đoán (60 giây). Chỉ được chốt đáp án 1 lần.</p><div class="big" id="crbox" style="color:var(--yel)">••••••</div><div class="row"><button onclick="crToggle()">👁 Hiện / Ẩn (cho người làm đề)</button><button class="pri" onclick="T(60)">▶ Bắt đầu 60s</button></div>`}
 if(i===2)h+=`<p class="big">Đọc đúng MÀU của chữ, không đọc mặt chữ!</p><div id="stroop" class="stroop"></div><div class="row"><button class="pri" onclick="stroopNext()">Từ tiếp</button><button id="sauto" onclick="stroopAuto()">▶ Tự chạy (2s)</button><button onclick="T(30)">⏱ 30s</button></div>`;
 h+=`<div class="row"><b>Thưởng nếu làm được:</b>${[200,100,50,0].map(n=>`<button class="${n?'ok':'no'}" onclick="punPay('${tid}',${n})">${n?'+'+n:'Không được'}</button>`).join('')}</div><div id="punmsg" class="big" style="color:var(--mint)"></div></div>`;
 $('#punbox').innerHTML=h;if(i===2)stroopNext()}
function crToggle(){U.hid=!U.hid;$('#crbox').textContent=U.hid?'••••••':U.cr}
function punPay(tid,n){if(U.pa)return;U.pa=1;if(n){ptsTo(tid,n);confetti(80)}$('#punmsg').textContent=n?`+${n} điểm cho ${tn(tid)}`:'Không được thưởng lần này'}

const ord2=()=>tids().sort((a,b)=>(D.state.scores[a]||0)-(D.state.scores[b]||0)||a.localeCompare(b));
function r2(){const h=r2raw();U.fresh=null;return h}
function r2raw(){if(!U.ord){U.ord=ord2();U.tp=0;U.skip={};U.m2='q'}
 const n=U.ord.length,tid=U.ord[U.tp%n],q=Q.r2[U.sel],k0=c=>Math.max(0,c.a.toUpperCase().indexOf(c.l)),mk=Math.max(...Q.r2.map(k0));
 return `<h2 class="hd">Chặng 2 – Từ khóa bí mật</h2>
 <div class="card"><div class="row"><span class="mut">Thứ tự lượt (điểm thấp → cao):</span>${U.ord.map((id,i)=>`<span style="font-weight:700;${i==U.tp%n?'color:var(--yel)':'opacity:.5'}">${i==U.tp%n?'👉 ':''}${tn(id)} (${D.state.scores[id]||0}đ)</span>`).join(' → ')}<button onclick="U.ord=null;main()">🔄 Xếp lại theo điểm</button></div>
 <div class="big">Lượt của: <span style="color:var(--yel)">${tn(tid)}</span></div>
 <div class="row"><button style="font-size:1.1rem" class="${U.m2=='q'?'pri':''}" onclick="U.m2='q';main()">📋 Chọn câu</button><button style="font-size:1.1rem" class="${U.m2=='k'?'pri':''}" onclick="U.m2='k';U.sel=null;main()">🔑 Trả lời từ khóa</button></div>
 <div class="big" style="color:var(--red)">${U.msg||''}</div></div>
 <div class="board">${Q.r2.map((c,i)=>{const open=U.done[i];return `<div class="brow ${U.sel===i?'sel':''} ${open?'fin':''}" onclick="selRow(${i})"><span class="bn">${i+1}</span>${'<span class="cell sp"></span>'.repeat(mk-k0(c))}${[...c.a].map((ch,k)=>`<span class="cell ${k==k0(c)?'key':''} ${open?'on':''} ${open&&(U.fresh===i||U.fresh==='all')?'flip':''}" style="--d:${k*90}ms">${open?esc(ch.toUpperCase()):''}</span>`).join('')}</div>`}).join('')}</div>
 ${U.m2=='q'?(q?`<div class="card"><small class="mut">Câu ${U.sel+1} ${U.bk?'(câu dự phòng)':''}</small><div class="big">${esc(U.bk?q.b:q.q)}</div>${U.rev?`<div class="big" style="color:var(--mint)">→ ${esc(U.bk?q.ba:q.a)}</div>`:''}
 <div class="row"><button class="ok" onclick="r2ok('${tid}')">✅ Đúng +100 cho ${tn(tid)} (mở hàng)</button><button class="no" onclick="U.msg='❌ '+tn('${tid}')+' trả lời sai – nhường lượt.';nextTurn()">❌ Sai → nhường lượt</button>${U.bk?'':`<button onclick="set('bk',1)">🔁 Câu dự phòng</button>`}<button onclick="set('rev',!U.rev)">👁 Đáp án</button></div></div>`:'<p class="mut">👆 Bấm vào hàng mà tổ chọn để mở câu hỏi.</p>'):
 `<div class="card"><div class="big">🔑 ${tn(tid)} trả lời từ khóa (hàng chữ vàng ghép thành cột từ khóa)</div><div class="row"><button class="ok" onclick="kwOk('${tid}')">✅ Đoán đúng +800</button><button class="no" onclick="kwBad('${tid}')">❌ Đoán sai: 0đ, mất lượt kế tiếp</button><button onclick="set('kwv',!U.kwv)">👁 Xem từ khóa (Admin)</button></div>${U.kwv?`<div class="big" style="color:var(--yel)">${Q.r2.map(c=>c.l).join('')}</div>`:''}</div>`}`}
function selRow(i){if(U.m2!=='q'||U.done[i])return;U.msg='';U.sel=i;U.bk=0;U.rev=0;main()}
function nextTurn(){const n=U.ord.length;for(let k=0;k<n+1;k++){U.tp++;const id=U.ord[U.tp%n];if(U.skip[id]){U.skip[id]=0;if(!U.msg2)U.msg2=tn(id)+' bị mất lượt này.';continue}break}U.sel=null;U.bk=0;U.rev=0;U.m2='q';if(U.msg2){U.msg=(U.msg||'')+' '+U.msg2;U.msg2=''}main()}
function r2ok(tid){ptsTo(tid,100);U.fresh=U.sel;U.done[U.sel]=1;chime();U.msg='';beep(1046,.4);nextTurn()}
function kwOk(tid){ptsTo(tid,800);U.fresh='all';confetti(240);chime();U.done=U.done.map(()=>1);U.msg='🎉 '+tn(tid)+' đoán đúng từ khóa! +800';U.m2='q';beep(1318,.8);main()}
function kwBad(tid){U.skip[tid]=1;U.msg='❌ '+tn(tid)+' đoán sai từ khóa – mất lượt kế tiếp.';beep(200,.8);nextTurn()}

function r3(){if(!U.ord3){U.ord3=ord2();U.tp3=0}
 const n=U.ord3.length,r=D.state.r3||{},tid=U.ord3[U.tp3%n];let b;
 if(r.phase==='show'){const q=Q.r3[r.lv][r.i];b=`<div class="card"><small class="mut">${LVN[r.lv]} · +${PTS[r.lv]} điểm · ${tn(r.tid)}</small><div class="big">${esc(q.q)}</div>${U.rev?`<div class="big" style="color:var(--mint);margin-top:1rem">→ ${esc(q.a)}</div>`:''}</div>
  <div class="row"><button class="ok" onclick="r3ok()">✅ Đúng +${PTS[r.lv]} cho ${tn(r.tid)}</button><button class="no" onclick="r3bad()">❌ Sai / hết giờ</button><button onclick="set('rev',!U.rev)">👁 Đáp án</button><button onclick="T(45)">⏱ 45s</button><button onclick="T(60)">⏱ 60s</button></div>`}
 else if(r.phase==='pick')b=`<div class="card center"><div class="big">📱 ${tn(r.tid)} đang chọn độ khó trên điện thoại…</div><div class="row" style="justify-content:center"><small class="mut">Dự phòng, chọn thay:</small>${['easy','mid','hard'].map(k=>`<button onclick="adminPick3('${k}')">${LVN[k]}</button>`).join('')}</div></div>`;
 else b=`<div class="row"><button class="pri" style="font-size:1.2rem" onclick="startPick3()">▶ Bắt đầu: ${tn(tid)} chọn độ khó</button></div>`;
 return `<h2 class="hd">Chặng 3 – Chọn độ khó</h2><div class="row"><span class="mut">Thứ tự lượt (điểm thấp → cao):</span>${U.ord3.map((id,i)=>`<span style="font-weight:700;${i==U.tp3%n?'color:var(--yel)':'opacity:.5'}">${tn(id)}</span>`).join(' → ')}<button onclick="U.ord3=null;main()">🔄 Xếp lại</button></div>${b}`}
function startPick3(){const tid=U.ord3[U.tp3%U.ord3.length],seq=(D.state.seq3||0)+1;D.state.seq3=seq;D.state.r3={phase:'pick',tid,seq};save();DB.set(R('pick3'),null);main()}
function adminPick3(lv){const r=D.state.r3;DB.set(R('pick3'),{tid:r.tid,lv,seq:r.seq})}
function r3next(){U.tp3++;U.rev=0;startPick3()}
function r3ok(){const r=D.state.r3;ptsTo(r.tid,PTS[r.lv]);chime();confetti(100);r3next()}
function r3bad(){buzz();r3next()}
const CRE=['Cat','Elephant','Butterfly','Dog','Frog','Monkey','Duck','Snake','Spider','Fish','Rabbit','Bird'],SC=[['RED','#e11d48'],['BLUE','#2563eb'],['GREEN','#16a34a'],['YELLOW','#facc15'],['ORANGE','#f97316'],['PURPLE','#9333ea']];let auto=null;
function stroopNext(){const e=$('#stroop');if(!e){clearInterval(auto);auto=null;return}const w=SC[Math.floor(Math.random()*6)];let c;do{c=SC[Math.floor(Math.random()*6)]}while(c===w);e.textContent=w[0];e.style.color=c[1]}
function stroopAuto(){const b=$('#sauto');if(auto){clearInterval(auto);auto=null;b.textContent='▶ Tự chạy (2s)'}else{auto=setInterval(stroopNext,2000);b.textContent='⏹ Dừng'}}

function end(){const ids=tids().sort((a,b)=>(D.state.scores[b]||0)-(D.state.scores[a]||0));
 return `<h2 class="hd">Tổng kết</h2>
 <div class="row"><button class="${D.state.shop?'no':'pri'}" style="font-size:1.1rem" onclick="D.state.shop=!D.state.shop;save();main()">${D.state.shop?'⏹ Đóng cửa hàng':'🛍️ Mở cửa hàng trên điện thoại người chơi'}</button></div>
 <p class="mut">Khi mở, điện thoại các tổ hiện số điểm và các món để mua. Khi đóng, quay lại nút chuông.</p>
 ${ids.map((id,i)=>{const o=D.orders?.[id]||{},sc=D.state.scores[id]||0,sp=o.spent||0;return `<div class="card"><div class="big">${i==0&&sc>0?'👑':i+1+'.'} ${esc(tn(id))} — ${sc} điểm</div><div class="mut">Đã dùng ${sp} · Còn ${sc-sp}</div><div class="big">${Object.entries(o.items||{}).map(([k,c])=>{const it=SHOP.find(x=>x.id===k);return it?it.e+' '+it.n+' ×'+c:''}).join(' · ')||'<span class="mut">Chưa mua gì</span>'}</div></div>`}).join('')}
 <div class="row"><button class="no" onclick="if(confirm('Xóa toàn bộ đơn mua?'))DB.set(R('orders'),null)">Xóa đơn mua</button><button class="no" onclick="if(confirm('Đặt lại toàn bộ điểm về 0?')){D.state.scores={};save()}">Reset điểm</button></div>`}

/* ===== 8. KHỞI ĐỘNG ===== */
if(!room)landing();else if(role==='admin')admin();else player();
