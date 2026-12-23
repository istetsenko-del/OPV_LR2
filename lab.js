const $=x=>document.querySelector(x),key='opv_lab02_case_v2',now=()=>Date.now()
let s=JSON.parse(localStorage.getItem(key)||'null')||{id:crypto.randomUUID().replaceAll('-',''),k:0,a:tasks.map(()=>[]),d:{},time:Array(10).fill(0),events:[],hidden:0,away:0,z:4,zoom:1,fix:false,tool:0}
window.addEventListener('storage',e=>{if(e.key===key&&e.newValue){let other=JSON.parse(e.newValue);if(other.k>s.k||other.done&&!s.done){s=other;page=s.k;show()}}});let page=s.k,last=now()
function save(){try{localStorage.setItem(key,JSON.stringify(s))}catch{alert('Не вдалося зберегти прогрес. Дозвольте збереження даних у браузері.')}}
function tick(){let n=now();if(s.start&&s.k<10&&!s.hide)s.time[s.k]+=Math.max(0,Math.min(n-last,5000));last=n;$('#clock').textContent=s.start?'Разом '+duration(s.time.reduce((a,b)=>a+b,0))+(s.k<10?' · Крок '+duration(s.time[s.k]):''):'2 курс · 80 хв'}
function duration(n){return Math.floor(n/60000)+':'+String(Math.floor(n/1000)%60).padStart(2,'0')}
function vis(){tick();if(s.start&&s.k<10){if(document.hidden&&!s.hide){s.hidden++;s.hide=now()}else if(!document.hidden&&s.hide){s.away+=Math.max(0,now()-s.hide);s.hide=0}}save()}
document.addEventListener('visibilitychange',vis);window.addEventListener('pagehide',vis);setInterval(()=>{tick();if(s.start&&s.k<10)save()},1000)
document.addEventListener('copy',e=>{if(!e.target.matches('input,textarea'))e.preventDefault()})
const main=$('main'),esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
function card(){return '<svg viewBox="0 0 480 172"><rect width="480" height="172" fill="#163c37" rx="12"/><text x="25" y="36" fill="#d7e8b1" font-size="14">КНИЖКОВА СЕРІЯ   /   02</text><text x="25" y="78" fill="white" font-size="26">Поза містом</text><text x="25" y="119" fill="white">320 сторінок</text><text x="25" y="142" fill="white">2 000 примірників</text>'+[0,1,2].map((i)=>'<g transform="translate('+(247+65*i)+' 17)"><rect width="53" height="138" fill="'+['#e7814d','#c5d898','#7dc6bc'][i]+'"/><circle cx="26" cy="39" r="18" fill="#fcf8e5"/><path fill="#194c40" d="M0 85L22 44L53 83V97H0Z"/><text x="20" y="124" font-weight="bold">'+'ABC'[i]+'</text></g>').join('')+'</svg>'}
function btn(label,js,alt=true){return '<button type="button" class="act '+(alt?'alt':'')+'" onclick="'+js+'">'+label+'</button>'}
function log(kind,v){s.events.push([s.k,now()-s.start,kind,v]);if(s.events.length>240)s.events.shift();save()}
function trial(i){s.runs=[...new Set([...(s.runs||[]),i])];log('Дослід',trials[i]);show()}
function form(i){let t=tasks[i],v=s.d[i]||'',ok=passed(i)
return '<fieldset id="f'+i+'"><b>'+t.t+'</b>'+(ok?' <span class="ok">✓ '+esc(t.o?t.o[t.a]:fmt(t.a))+'</span>':t.o?t.o.map((o,j)=>'<label><input type="radio" name="r'+i+'" data-i="'+i+'" value="'+j+'" '+(String(j)===v?'checked':'')+'> '+o+'</label>').join(''):'<input aria-label="'+t.t+'" data-i="'+i+'" inputmode="text" maxlength="12" value="'+esc(v)+'">')+(s.a[i].length?'<p class="'+(ok?'ok':'err')+'">'+(ok?'':'Спробуйте ще раз. ')+t.h+'</p>':'')+'</fieldset>'}
function show(){
tick();save();$('#count').textContent=s.k+' із 10 кроків · '+s.k*10+' %';$('progress').value=s.k
$('nav').innerHTML=titles.map((t,i)=>'<button class="nav-step '+(i===page?'current':i<s.k?'done':'')+'" '+(i>s.k||s.k===10||!s.start?'disabled':'')+' onclick="page='+i+';show()"><span class="index">'+(i<s.k?'✓':i+1)+'</span>'+t+'</button>').join('')
if(s.k===10){window.scrollTo(0,0);main.innerHTML=s.done?'<article><h1>Роботу здано ✓</h1>Загальний результат автоматичної частини — <b>'+fmt(score(s))+' / 95</b>. Висновок оцінить викладач (до 5 балів).</article>':'<article id="summary-content"><h1>Збереження роботи</h1>Відповіді зафіксовано.</article>';if(!s.done)document.dispatchEvent(new CustomEvent('pr:summary',{detail:{autoSend:true}}));return}
if(!s.start){main.innerHTML='<div class="tag">ВІРТУАЛЬНА ЛАБОРАТОРІЯ   /   02</div><h1>Вплив товщини паперу на товщину книжкового блока</h1><p>Чи підійде готова обкладинка після заміни паперу? Перевірте пропозицію постачальника для видавництва.</p>'+card()+'<article><label>Прізвище, ім’я та по батькові<input id="who" maxlength="100" autocomplete="name"></label><label>Група<input id="group" maxlength="32"></label><small>10 кроків · без обмеження часу. За перевірені відповіді — до 95 балів, за висновок — до 5. Спроби дають 100%, 75%, 50%, далі 25% балів завдання. Досліди можна повторювати вільно.</small><p id="msg"></p>'+btn('Відкрити замовлення →','begin()',false)+'</article>';return}
let ids=tasks.map((t,i)=>t.k===page?i:-1).filter(i=>i>=0),exp=page>=2&&page<=4,open=ids.find(i=>!passed(i)),review=page<s.k
main.innerHTML='<div class="tag">КРОК '+(page+1)+' / 10 · 320 с. · ДВОСТОРОННІЙ ДРУК</div><h1>'+titles[page]+'</h1><p>'+tips[page]+'</p>'+(page===0?card():table(page)+(page===3?readings():'')+(page>=8?'<div class="strip">Пробні блоки A · 16,1 / 16,3 / 16,2 мм. Технологічна поправка +0,2 мм.</div>':''))+
(page===5?'<article><b>Вплив тиску · виберіть і запустіть дослід</b><p>Можна порівняти всі три варіанти без втрати балів.</p>'+ (review?'':trials.map((_,i)=>btn(['I · матеріал','II · тиск','III · обсяг'][i],'trial('+i+')')).join(''))+'<div class="strip">'+(trials.filter((_,i)=>s.runs?.includes(i)).join('<br>')||'Очікуємо вибору досліду')+'</div></article>':'')+
(page===6?'<article><p>Калібр, мкм → товщина стопи, мм</p>'+graph(s,s.fix)+(review?'':btn(s.fix?'Лише прогноз':'Накласти вимірювання','s.fix=!s.fix;s.seen=true;log(2,+s.fix);show()'))+'</article>':'')+
'<p><small>Довжини до 0,1 мм. Відсотки до цілих, якщо не вказано інше. Кількості — цілі. Десяткова кома і крапка рівнозначні.</small></p>'+ids.map(form).join('')+(page===9?'<label>Службова записка · 2–4 речення<textarea maxlength="900" data-i="note">'+esc(s.d.note)+'</textarea></label>':'')+'<p id="msg" role="alert"></p>'+(review?btn('До поточного кроку →','page=s.k;show()'):btn(page===9?'Перевірити й завершити':'Перевірити →','check()',false))+(page>=0?'<details><summary>Калькулятор</summary><input id="x" inputmode="decimal" placeholder="Перше число"><select id="op"><option>+</option><option>−</option><option>×</option><option>÷</option></select><input id="y" inputmode="decimal" placeholder="Друге число">'+btn('=','calc()')+'<output></output></details>':'')

$('.current')?.scrollIntoView({block:'nearest',inline:'center'});window.scrollTo(0,0)
}
function calc(){let [x,y]=['#x','#y'].map(id=>Number($(id).value.replace(',','.'))),n=[x+y,x-y,x*y,x/y][$('#op').selectedIndex];$('output').textContent=isFinite(n)?fmt(+n.toFixed(8)):'Перевірте числа'}
main.oninput=e=>{let i=e.target.dataset.i;if(i!==undefined){s.d[i]=e.target.value;save()}}
function warn(t){$('#msg').textContent=t;$('#msg').scrollIntoView({block:'center'})}
function begin(){s.name=$('#who').value.trim();s.group=$('#group').value.trim();if(s.name.length<4||!s.group)return warn('Вкажіть ПІБ і групу.');s.start=last=now();show()}
function check(){
if(page!==s.k)return
if(page===5&&(!s.runs?.includes(1)||s.runs.length<2))return warn('Порівняйте два досліди, один зі сталими матеріалом та кількістю листків.')
if(page===6&&!s.seen)return warn('Додайте вимірювання на графік.')
if(page===9&&(s.d.note||'').trim().length<30)return warn('Доповніть висновок (щонайменше 30 символів).')
let ids=tasks.map((t,i)=>t.k===page&&!passed(i)&&$('#f'+i)?i:-1).filter(i=>i>=0)
if(ids.some(i=>!String(s.d[i]??'').trim()))return warn('Заповніть усі видимі відповіді.')
for(let i of ids){s.a[i].push(s.d[i].trim());if(!tasks[i].o&&page>=2&&page<=4)log(tasks[i].t,s.d[i])}
s.jaw=-3;let bad=ids.find(i=>!passed(i))
if(tasks.every((t,i)=>t.k!==page||passed(i))){tick();page=++s.k;if(page===10){s.end=now();s.note=s.d.note;delete s.d}}
show();if(bad!==undefined)$('#f'+bad).scrollIntoView({block:'center'})
}
window.PR_REPORT={ready:()=>s.k===10,identityReady:()=>true,pending:()=>!s.done,snapshot:()=>s,requestId:()=>s.id}
document.addEventListener('pr:saved',()=>{s.done=true;show()})
vis();show()
function passed(i){return correct(tasks[i],s.a[i].at(-1))}
