// Grammar tab: rule cards with practice, plus a verb/adjective conjugation drill.
// Loaded before app.js; everything here runs only after app.js has defined its helpers.
let gram={view:'list',id:null,qi:0,miss:0,query:'',dkind:'v'};
function gstate(){
  state.gram=state.gram||{};
  state.gram.done=state.gram.done||{};
  state.gram.drill=state.gram.drill||{right:0,total:0};
  return state.gram;
}
const sayText=s=>s.replace(/\s*[→—]\s*/g,'、').replace(/\((.*?)\)/g,'');
const lessonName=l=>l==='Phrases'?'Useful phrases':'Lesson '+l.slice(1);

function renderGrammar(){
  const v=view();
  v.innerHTML=`<div class="eyebrow">Grammar · ぶんぽう</div><h2 class="h2">From your lessons</h2>
   <p class="lede">The grammar from your class notes, Lessons 1–12. Read the rule, listen to the examples, then do the quick practice. Conjugate drills verb and adjective forms: say or type the answer.</p>
   <div class="row" style="margin-top:14px"><div class="seg" role="group" aria-label="Grammar mode">
     <button type="button" data-gv="list" aria-pressed="${gram.view==='list'}">Grammar points</button><button type="button" data-gv="drill" aria-pressed="${gram.view==='drill'}">Conjugate</button></div></div>
   <div id="gBody"></div>`;
  v.querySelectorAll('[data-gv]').forEach(b=>b.onclick=()=>{gram.view=b.dataset.gv; gram.id=null; Speech.stop(); renderGrammar()});
  if(gram.view==='drill') drawDrill(); else if(gram.id) drawPoint(); else drawGList();
}

// ---------- list ----------
function drawGList(){
  const gs=gstate(), done=GRAMMAR.filter(g=>gs.done[g.id]).length;
  const groups=[...new Set(GRAMMAR.map(g=>g.l))];
  $('#gBody').innerHTML=`<div class="row" style="margin-top:14px"><input type="search" id="gq" placeholder="Search, e.g. ている, want, から" value="${esc(gram.query)}" style="flex:1;min-width:180px" aria-label="Search grammar">
     <span class="pill ${done===GRAMMAR.length?'ok':'line'}">${done}/${GRAMMAR.length} practised</span></div>
   <div class="glist">${groups.map(l=>`<div class="ghead" data-l="${esc(l)}">${esc(lessonName(l))}</div>`+GRAMMAR.filter(g=>g.l===l).map(g=>{const d=gs.done[g.id];
     return `<button class="grow" type="button" data-gid="${g.id}" data-l="${esc(l)}" data-s="${esc([g.t,g.en,g.p,g.n].join(' ').toLowerCase())}">
       <span class="gt jp">${esc(g.t)}</span><span class="ge">${esc(g.en)}</span>${d?`<span class="pill ${d.best===100?'ok':'line'}">${d.best}%</span>`:'<span></span>'}</button>`}).join('')).join('')}</div>`;
  $('#gBody').querySelectorAll('[data-gid]').forEach(b=>b.onclick=()=>openPoint(b.dataset.gid));
  const q=$('#gq'); q.oninput=()=>{gram.query=q.value; filterG()};
  filterG();
}
function filterG(){
  const s=gram.query.trim().toLowerCase(), rows=[...document.querySelectorAll('.grow')];
  rows.forEach(r=>r.hidden=!!s&&!r.dataset.s.includes(s));
  document.querySelectorAll('.ghead').forEach(h=>h.hidden=rows.every(r=>r.dataset.l!==h.dataset.l||r.hidden));
}
function openPoint(id){ gram.id=id; gram.qi=0; gram.miss=0; Speech.stop(); drawPoint(); window.scrollTo({top:0}) }

// ---------- one grammar point ----------
function drawPoint(){
  const g=GRAMMAR.find(x=>x.id===gram.id), st=state.settings;
  $('#gBody').innerHTML=`<div class="row" style="margin-top:14px"><button class="btn small" type="button" id="gBack">← All grammar</button></div>
   <article class="gcard">
     <div class="eyebrow">${esc(lessonName(g.l))}</div>
     <h3 class="gtitle jp">${esc(g.t)}</h3><div class="note">${esc(g.en)}</div>
     <div class="gpat jp">${esc(g.p)}</div>
     <p class="gnote">${esc(g.n)}</p>
     ${g.w?`<div class="gwarn"><b>Watch out</b><span>${esc(g.w)}</span></div>`:''}
     <div class="row gexhead"><div class="eyebrow">Examples</div><span class="spacer"></span>${settingsToggles(['romaji'])}</div>
     <div class="gex">${g.ex.map(([j,e])=>`<div class="exrow"><div><div class="k jp">${esc(j)}</div>${st.romaji?`<div class="rm">${esc(romaji(j))}</div>`:''}<div class="en">${esc(e)}</div></div>
       <div class="tools">${playBtn(sayText(j),'')}${playBtn(sayText(j),'',.6)}</div></div>`).join('')}</div>
   </article>
   <div id="gPractice"></div>`;
  $('#gBack').onclick=()=>{gram.id=null; Speech.stop(); drawGList()};
  bindToggles($('#gBody'),drawPoint);
  drawQ();
}
function drawQ(){
  const g=GRAMMAR.find(x=>x.id===gram.id), q=g.q[gram.qi], box=$('#gPractice');
  if(!q) return finishPoint(g);
  const head=`<div class="eyebrow">Practice ${gram.qi+1} of ${g.q.length}</div><div class="ask">${esc(q.en)}</div>`;
  if(q.f){
    const opts=shuffle(q.o.map((o,i)=>({o,ok:i===q.a}))), [before,after]=q.f.split('__');
    box.innerHTML=`<div class="turn">${head}<div class="k jp gq">${esc(before)}<span class="blank" id="gBlank">？</span>${esc(after||'')}</div>
      <div class="row">${opts.map((x,i)=>`<button class="btn" type="button" data-i="${i}">${esc(x.o==='—'?'(nothing)':x.o)}</button>`).join('')}</div><div id="gFb"></div></div>`;
    box.querySelectorAll('[data-i]').forEach(btn=>btn.onclick=()=>{
      const x=opts[+btn.dataset.i];
      if(!x.ok){ gram.miss++; btn.disabled=true; btn.classList.add('wrong'); return }
      const bl=$('#gBlank'); bl.textContent=x.o==='—'?'–':x.o; bl.classList.add('ok');
      box.querySelectorAll('[data-i]').forEach(b=>b.disabled=true); btn.classList.add('right');
      qDone(q.f.replace('__',x.o==='—'?'':x.o));
    });
    return;
  }
  const chips=shuffle(q.s.map(t=>({t}))); let picked=[];
  box.innerHTML=`<div class="turn">${head}<div class="gans jp" id="gAns"></div><div class="bank" id="gBank"></div>
    <div class="row"><button class="btn small" type="button" id="gShow">Show answer</button></div><div id="gFb"></div></div>`;
  const draw=()=>{
    $('#gAns').innerHTML=picked.length?picked.map((c,k)=>`<button class="chip" type="button" data-k="${k}">${esc(c.t)}</button>`).join(''):'<span class="note">Tap the pieces in the right order.</span>';
    $('#gBank').innerHTML=chips.map((c,i)=>picked.includes(c)?'':`<button class="chip" type="button" data-c="${i}">${esc(c.t)}</button>`).join('');
    $('#gAns').querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{picked.splice(+b.dataset.k,1); $('#gFb').innerHTML=''; draw()});
    $('#gBank').querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{const c=chips[+b.dataset.c]; picked.push(c); TTS.speak(c.t); draw(); check()});
  };
  const check=()=>{
    if(picked.length<q.s.length) return;
    if(picked.every((c,k)=>c.t===q.s[k])){
      $('#gAns').classList.remove('shake'); $('#gAns').classList.add('ok'); $('#gBank').hidden=true; $('#gShow').hidden=true;
      $('#gAns').querySelectorAll('button').forEach(b=>b.disabled=true);
      return qDone(q.s.join(' '));
    }
    gram.miss++; const a=$('#gAns'); a.classList.remove('shake'); void a.offsetWidth; a.classList.add('shake');
    $('#gFb').innerHTML='<span class="note">Not quite. Tap a piece to take it back.</span>';
  };
  $('#gShow').onclick=()=>{gram.miss++; picked=q.s.map(t=>chips.find(c=>c.t===t)); draw(); check()};
  draw();
}
function qDone(sentence){
  TTS.speak(sayText(sentence));
  $('#gFb').innerHTML=`<div class="row"><span class="pill ok">Correct · せいかい</span>${playBtn(sayText(sentence),'Hear it')}<span class="spacer"></span><button class="btn primary" type="button" id="gNext">Next →</button></div>`;
  $('#gNext').onclick=()=>{gram.qi++; drawQ()};
}
function finishPoint(g){
  const n=g.q.length, pct=Math.round(n/(n+gram.miss)*100), gs=gstate();
  gs.done[g.id]={best:Math.max(pct,(gs.done[g.id]&&gs.done[g.id].best)||0)}; save();
  const next=GRAMMAR[GRAMMAR.indexOf(g)+1];
  $('#gPractice').innerHTML=`<div class="turn"><div class="eyebrow">Practice done</div>
    <div class="ask">${gram.miss?`${gram.miss} ${gram.miss===1?'miss':'misses'} · ${pct}% right first time`:'No misses. Perfect.'}</div>
    <div class="row"><button class="btn" type="button" id="gAgain">Practice again</button>${next?`<button class="btn primary" type="button" id="gNextP">Next: <span class="jp">${esc(next.t)}</span> →</button>`:''}</div></div>`;
  $('#gAgain').onclick=()=>{gram.qi=0; gram.miss=0; drawQ()};
  if(next) $('#gNextP').onclick=()=>openPoint(next.id);
}

// ---------- conjugation ----------
// [id, form name, what it means, ending]: the ending gives the answer away, so it is shown only after answering.
const VFORMS=[['masu','polite present','I do','〜ます'],['masen','polite negative','I don\'t','〜ません'],['mashita','polite past','I did','〜ました'],['masendeshita','polite negative past','I didn\'t','〜ませんでした'],
  ['te','て-form','and… / please','〜て / 〜で'],['ta','casual past','did','〜た / 〜だ'],['nai','casual negative','don\'t','〜ない'],['nakatta','casual negative past','didn\'t','〜なかった'],['tai','want to','I want to do','〜たい'],['must','must do','I have to','〜なければ いけません / 〜なきゃ'],['node','because (soft)','because I do','dictionary form + ので']];
const AFORMS=[['neg','negative','isn\'t (polite)','〜くないです / 〜じゃないです'],['past','past','was (polite)','〜かったです / 〜でした'],['pastneg','negative past','wasn\'t (polite)','〜くなかったです / 〜じゃなかったです'],
  ['te','て-form','…and','〜くて / 〜で'],['adv','adverb','-ly','〜く / 〜に'],['cpast','casual past','was','〜かった / 〜だった'],['node','because (soft)','because it is','〜いので / 〜なので']];
const I_ROW={う:'い',く:'き',ぐ:'ぎ',す:'し',つ:'ち',ぬ:'に',ぶ:'び',む:'み',る:'り'};
const A_ROW={う:'わ',く:'か',ぐ:'が',す:'さ',つ:'た',ぬ:'な',ぶ:'ば',む:'ま',る:'ら'};
const TE_END={う:'って',つ:'って',る:'って',む:'んで',ぶ:'んで',ぬ:'んで',く:'いて',ぐ:'いで',す:'して'};
const toTa=te=>te.replace(/て$/,'た').replace(/で$/,'だ');

function verbForms(k,type){
  let stem,te,nai;
  if(type==='irr'){
    const pre=k.replace(/(する|くる|来る)$/,'');
    if(k.endsWith('来る')){stem=pre+'来'; te=stem+'て'; nai=stem+'ない'}
    else if(k.endsWith('くる')){stem=pre+'き'; te=stem+'て'; nai=pre+'こない'}
    else {stem=pre+'し'; te=pre+'して'; nai=pre+'しない'}
  } else if(type==='ru'){ stem=k.slice(0,-1); te=stem+'て'; nai=stem+'ない' }
  else {
    const b=k.slice(0,-1), e=k.slice(-1);
    stem=b+I_ROW[e]; te=(k==='いく'||k==='行く')?b+'って':b+TE_END[e]; nai=k==='ある'?'ない':b+A_ROW[e]+'ない';
  }
  return {masu:stem+'ます',masen:stem+'ません',mashita:stem+'ました',masendeshita:stem+'ませんでした',te,ta:toTa(te),nai,nakatta:nai.slice(0,-1)+'かった',tai:stem+'たい',must:nai.slice(0,-1)+'ければいけません',node:k+'ので'};
}
function adjForms(k,type,ii){
  if(type==='na') return {neg:[k+'じゃないです',k+'ではないです',k+'じゃありません'],past:[k+'でした'],pastneg:[k+'じゃなかったです',k+'ではなかったです',k+'じゃありませんでした'],te:[k+'で'],adv:[k+'に'],cpast:[k+'だった'],node:[k+'なので']};
  const b=ii?k.slice(0,-2)+'よ':k.slice(0,-1);
  return {neg:[b+'くないです',b+'くありません'],past:[b+'かったです'],pastneg:[b+'くなかったです',b+'くありませんでした'],te:[b+'くて'],adv:[b+'く'],cpast:[b+'かった'],node:[k+'ので']};
}
function drillHint(w,f){
  const k=w[0], e=k.slice(-1);
  if(f==='node') return w[3]==='na'?'な-adjective: add な, not だ':w[3]==='i'?'い-adjective: keep the い':'the verb does not change';
  if(w[3]==='u'){
    if(k==='いく'&&(f==='te'||f==='ta')) return 'いく is the exception: いって / いった';
    if(k==='ある'&&(f==='nai'||f==='nakatta')) return 'ある is the exception: ない';
    if(f==='te') return `u-verb: ${e} → ${TE_END[e]}`;
    if(f==='ta') return `u-verb: ${e} → ${toTa(TE_END[e])}`;
    if(f==='nai'||f==='nakatta'||f==='must') return `u-verb: ${e} → ${A_ROW[e]}ない`;
    return `u-verb: ${e} → ${I_ROW[e]}ます`;
  }
  if(w[3]==='ru') return 'ru-verb: drop る';
  if(w[3]==='irr') return k.endsWith('くる')||k.endsWith('来る')?'irregular: くる → きます / きて / こない':'irregular: する → します / して / しない';
  if(w[4]) return 'いい is irregular: よくない / よかった';
  return w[3]==='i'?'い-adjective: drop い':'な-adjective: works like a noun';
}
function drawDrill(){
  const gs=gstate(), kind=gram.dkind, FORMS=kind==='v'?VFORMS:AFORMS, key=kind==='v'?'vforms':'aforms';
  if(!Array.isArray(gs[key])||!gs[key].length) gs[key]=FORMS.map(f=>f[0]);
  const on=new Set(gs[key]);
  $('#gBody').innerHTML=`<div class="row" style="margin-top:14px"><div class="seg" role="group" aria-label="Word type">
      <button type="button" data-dk="v" aria-pressed="${kind==='v'}">Verbs</button><button type="button" data-dk="a" aria-pressed="${kind==='a'}">Adjectives</button></div>
      <span class="spacer"></span><span class="note" id="dScore"></span></div>
    <div class="fchips" role="group" aria-label="Forms to practise">${FORMS.map(([id,name,meaning])=>`<button type="button" class="fchip" data-f="${id}" aria-pressed="${on.has(id)}"><b>${esc(name)}</b><small>${esc(meaning)}</small></button>`).join('')}</div>
    <div id="dCard"></div>`;
  $('#gBody').querySelectorAll('[data-dk]').forEach(b=>b.onclick=()=>{gram.dkind=b.dataset.dk; Speech.stop(); drawDrill()});
  $('#gBody').querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{
    const f=b.dataset.f;
    if(on.has(f)){ if(on.size===1) return; on.delete(f) } else on.add(f);
    gs[key]=FORMS.map(x=>x[0]).filter(x=>on.has(x)); save();
    b.setAttribute('aria-pressed',on.has(f)); nextDrill();
  });
  updDrillScore(); nextDrill();
}
function updDrillScore(){ const d=gstate().drill; const el=$('#dScore'); if(el) el.textContent=d.total?`${d.right}/${d.total} right`:'' }
function nextDrill(){
  Speech.stop();
  const gs=gstate(), kind=gram.dkind, list=kind==='v'?DRILL_VERBS:DRILL_ADJS, forms=gs[kind==='v'?'vforms':'aforms'];
  const pick=a=>a[Math.floor(Math.random()*a.length)], odd=new Set(['ある|tai','ある|must','すき|adv','きらい|adv','にがて|adv']);
  let w=pick(list), f=pick(forms);
  while(odd.has(w[0]+'|'+f)) w=pick(list);
  const fm=(kind==='v'?VFORMS:AFORMS).find(x=>x[0]===f);
  let ans, targets;
  if(kind==='v'){ ans=verbForms(w[0],w[3])[f]; targets=[ans]; if(w[1]) targets.push(verbForms(w[1],w[3])[f]);
    if(f==='must') targets=targets.flatMap(t=>[t,t.replace('ければ','きゃ')]).flatMap(t=>[t,t.replace(/ません$/,'ない')]) }
  else {
    const a=adjForms(w[0],w[3],w[4]); ans=a[f][0]; targets=[...a[f]];
    if(w[1]) targets.push(...adjForms(w[1],w[3],false)[f]);
    targets.push(...targets.filter(t=>t.endsWith('です')).map(t=>t.slice(0,-2)));
  }
  $('#dCard').innerHTML=`<div class="turn"><div class="eyebrow">Make this form</div>
    <div class="drill"><div><div class="dword jp">${esc(w[0])}</div><div class="note">${esc(w[2])}${w[1]?` · <span class="jp">${esc(w[1])}</span>`:''}</div></div>
      <div class="dform"><b>${esc(fm[1])}</b><small>${esc(fm[2])}</small></div></div>
    <div id="dSay"></div>
    <div class="row"><span class="spacer"></span><button class="btn small" type="button" id="dShow">Show answer</button></div>
    <div id="dFb"></div></div>`;
  let scored=false;
  const reveal=ok=>{
    if(!scored){ scored=true; gs.drill.total++; if(ok) gs.drill.right++; save(); updDrillScore() }
    $('#dShow').hidden=true;
    $('#dFb').innerHTML=`<div class="row"><span class="pill ${ok?'ok':'bad'}">${ok?'Correct · せいかい':'Answer'}</span><b class="jp dans">${esc(ans)}</b>${playBtn(ans,'')}
      <span class="spacer"></span><button class="btn primary" type="button" id="dNext">Next →</button></div>
      <div class="note"><span class="jp">${esc(fm[3])}</span> · ${esc(drillHint(w,f))}</div>`;
    $('#dNext').onclick=nextDrill;
    if(ok) TTS.speak(ans);
  };
  $('#dSay').appendChild(sayWidget(targets,s=>reveal(s>=.9)));
  $('#dShow').onclick=()=>reveal(false);
}
