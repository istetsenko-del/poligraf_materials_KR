(()=>{
const $=id=>document.getElementById(id),B=COURSE.steps,K=COURSE.version,main=$('step-content'),nav=$('step-nav'),send=$('summary-button'),summary=$('summary-content'),num=/^[+-]?\d+(?:[.,]\d+)?$/;
let s,prev=Date.now(),visible=!document.hidden;
try{s=JSON.parse(localStorage.getItem(K))}catch{}
function save(){try{localStorage.setItem(K,JSON.stringify(s))}catch{$('save-status').textContent='Браузер не зберігає прогрес. Не закривайте сторінку.'}}
function valid(k){return B[Math.floor(k/5)].qs[k%5].t==='num'?num.test(s.a[k]):!!s.a[k]}
function time(ms){return Math.floor(ms/60000)+':'+String(Math.floor(ms/1000)%60).padStart(2,'0')}
function tick(){
 if(!s||s.end)return;
 let n=Date.now();if(visible)s.active+=Math.max(0,n-prev);prev=n;
 let label='Час '+time(n-s.start)+' · Приховувань '+s.exits;
 $('work-clock').textContent=label;if($('meter'))$('meter').textContent=label+' · '+s.a.filter((_,k)=>valid(k)).length+'/55'
}
document.addEventListener('visibilitychange',()=>{tick();if(s&&!s.end&&visible&&document.hidden)s.exits++;visible=!document.hidden;if(s&&!s.end){tick();save()}});
window.addEventListener('pagehide',()=>{if(s&&!s.end){tick();save()}});
setInterval(()=>{tick();if(s&&!s.end)save()},1000)
function progress(){
 let n=0;
 B.forEach((b,i)=>{let c=b.qs.filter((_,j)=>valid(i*5+j)).length;n+=c;
 let btn=nav.children[i];btn.className='nav-step'+(i===s.i?' current':'')+(c===5?' done':'');btn.lastElementChild.textContent=c+'/5'});
 $('progress').value=n;$('progress-percent').textContent=Math.floor(n*100/55)+' %';$('progress-label').textContent=n+' із 55 завдань';tick()
}
function draw(i){
 s.i=i;save();let b=B[i];
 main.innerHTML='<div id="meter"></div><p class="page-eyebrow">ЛЕКЦІЯ '+(i+1)+' / 11</p><h2>'+b.title+'</h2><strong>'+b.case+'</strong>'+diagram(i)+'<div class="flow '+([4,5,7].includes(i)?'stack':i===3?'fold':'')+'">'+b.flow.map(v=>'<b>'+v+'</b>').join([1,2,10].includes(i)?'<i>·</i>':'<i>→</i>')+'</div>'+
 b.qs.map(({q,t,o},j)=>{
 let k=i*5+j;
 return '<fieldset class="question" id="q'+k+'"><legend><span class="qno">№ '+(k+1)+' · '+({one:'Одна відповідь',many:'Усі правильні відповіді',num:'Введіть число'})[t]+'</span>'+q+'</legend>'+
 (t==='num'?'<label class="num"><input inputmode="decimal" maxlength="18" placeholder="Результат" data-k="'+k+'">'+o[0]+'</label><small hidden>Введіть лише число, наприклад 1,25</small>':o.map((v,l)=>'<label class="option"><input data-k="'+k+'" type="'+(t==='one'?'radio':'checkbox')+'" name="q'+k+'" value="'+(l+1)+'" '+(s.a[k].includes(String(l+1))?'checked':'')+'>'+v+'</label>').join(''))+'</fieldset>'
 }).join('')+'<div class="actions"><button id="back" class="button secondary" '+(!i?'disabled':'')+'>← Назад</button><button id="next" class="button">'+(i===10?'Перейти до здавання':'Наступна тема →')+'</button></div><p id="warn" role="alert"></p>';
 main.querySelectorAll('[inputmode]').forEach(x=>x.value=s.a[x.dataset.k]);
 $('back').onclick=()=>draw(i-1);$('next').onclick=()=>i===10?review():draw(i+1);
 progress();main.scrollIntoView()
}
main.oninput=e=>{
 const x=e.target,k=+x.dataset.k;if(!Number.isInteger(k))return;
 s.a[k]=x.inputMode?x.value.trim():Array.from($('q'+k).querySelectorAll(':checked'),v=>v.value).join('');
 if(x.inputMode)x.parentNode.nextElementSibling.hidden=!s.a[k]||valid(k);
 save();progress()
}
function review(){
 let k=s.a.findIndex((_,k)=>!valid(k));
 if(k>=0){draw(Math.floor(k/5));let box=$('q'+k);box.style.border='2px solid #b74924';box.querySelector('legend').prepend('Заповніть завдання. ');box.scrollIntoView({block:'center'});return}
 if(!REPORT_DRIVE.webAppUrl){alert('Приймач ще не підключено. Відповіді залишаються в браузері.');return}
 if(confirm(s.name+' · '+s.group+'\nЗаповнено 55 із 55. Здати роботу? Змінити відповіді після цього буде неможливо.')){
 tick();s.end=Math.max(prev,s.start);s.active=Math.min(s.active,s.end-s.start);save();finish()
 }
}
function finish(){
 main.replaceChildren();nav.replaceChildren();send.hidden=true;progressEnd();
 summary.hidden=false;summary.innerHTML='<h2>Відповіді зафіксовано</h2>';
 window.PR_REPORT={ready:()=>true,identityReady:()=>true,snapshot:()=>s};
 document.dispatchEvent(new CustomEvent('pr:summary',{detail:{autoSend:true}}));summary.scrollIntoView()
}
function progressEnd(){$('progress').value=55;$('progress-label').textContent='55 із 55';$('progress-percent').textContent='100 %';$('work-clock').textContent='Час '+time(s.end-s.start)+' · Приховувань '+s.exits}
document.addEventListener('pr:saved',()=>{s={done:true,start:s.start,end:s.end,exits:s.exits};save();$('save-status').textContent='Здано'})
function init(){
 $('intro').hidden=true;
 if(s.done){progressEnd();send.hidden=true;main.innerHTML='<h2>Роботу здано</h2><p>Збереження підтверджено.</p>';return}
 if(s.end)return finish();
 B.forEach((b,i)=>{let el=document.createElement('button');el.innerHTML='<span class="index">'+(i+1)+'</span>'+b.title+' <span style="margin-left:auto"></span>';el.onclick=()=>draw(i);nav.append(el)});
 send.disabled=false;send.onclick=review;draw(s.i)
}
$('login').onsubmit=e=>{e.preventDefault();prev=Date.now();s={name:$('who').value.trim(),group:$('group').value.trim(),start:prev,active:0,exits:0,i:0,a:Array(55).fill('')};init()}
if(s)setTimeout(init,0)
})();

