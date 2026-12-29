'use strict';
{
// Ссылки на видео по темам, приходят с сервера
const VIDEO={};
// [номер, предмет, тема, вопрос, [верный ответ, остальные...], объяснение, номер текста]
const D=[];
const T=[];
const S={H:'История Казахстана',I:'Информатика',M:'Математика',L:'Мат. грамотность',R:'Чтение'};
const by=Object.fromEntries(D.map(d=>[d[0],d])),app=document.getElementById('app'),KEY='entmalik1';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const day=()=>{const d=new Date;return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
let st={q:{},ses:null,tab:'H'};
let save=()=>{};
const low=s=>s[0].toLowerCase()+s.slice(1);
const STEP=[1,3,7,14,30];

// Формула с трех сторон: числа каждый раз новые
const F=[
{n:'Сумма: a + b = P',mk:()=>{const a=rnd(6,60),b=rnd(5,50);return[[`a + b = P. Известно a = ${a}, b = ${b}. Найди P.`,a+b,`P = a + b = ${a} + ${b} = ${a+b}.`,[Math.abs(a-b)]],[`a + b = P. Известно P = ${a+b}, a = ${a}. Найди b.`,b,`Из суммы вычитаем известное: b = P − a = ${a+b} − ${a} = ${b}.`,[2*a+b]],[`a + b = P. Известно P = ${a+b}, b = ${b}. Найди a.`,a,`a = P − b = ${a+b} − ${b} = ${a}.`,[a+2*b]]]}},
{n:'Движение: S = v · t',mk:()=>{const v=rnd(4,11)*10,t=rnd(2,7),s=v*t;return[[`Скорость ${v} км/ч, время ${t} ч. Найди путь S в км.`,s,`S = v · t = ${v} · ${t} = ${s} км.`,[v+t]],[`Путь ${s} км, время ${t} ч. Найди скорость v в км/ч.`,v,`Путь делим на время: v = S : t = ${s} : ${t} = ${v} км/ч.`,[s*t,s-t]],[`Путь ${s} км, скорость ${v} км/ч. Найди время t в часах.`,t,`Путь делим на скорость: t = S : v = ${s} : ${v} = ${t} ч.`,[s-v]]]}},
{n:'Площадь прямоугольника: S = a · b',mk:()=>{const a=rnd(4,15),b=rnd(3,12),s=a*b;return[[`Длина ${a} м, ширина ${b} м. Найди площадь S в м².`,s,`S = a · b = ${a} · ${b} = ${s} м².`,[2*(a+b),a+b]],[`Площадь ${s} м², ширина ${b} м. Найди длину a в м.`,a,`Площадь делим на ширину: a = S : b = ${s} : ${b} = ${a} м.`,[s-b]],[`Площадь ${s} м², длина ${a} м. Найди ширину b в м.`,b,`b = S : a = ${s} : ${a} = ${b} м.`,[s-a]]]}},
{n:'Периметр: P = 2(a + b)',mk:()=>{const a=rnd(5,18),b=rnd(3,14),p=2*(a+b);return[[`Стороны прямоугольника ${a} и ${b} м. Найди периметр P в м.`,p,`P = 2(a + b) = 2 · ${a+b} = ${p} м.`,[a+b,a*b]],[`Периметр ${p} м, одна сторона ${a} м. Найди другую сторону в м.`,b,`Половина периметра ${p/2}. Вычитаем известную сторону: ${p/2} − ${a} = ${b} м.`,[p-a]],[`Периметр ${p} м, ширина ${b} м. Найди длину в м.`,a,`P : 2 = ${p/2}. Длина ${p/2} − ${b} = ${a} м.`,[p-b,p-2*b]]]}},
{n:'Проценты: часть = целое · p : 100',mk:()=>{const p=rnd(1,9)*10,w=rnd(2,20)*50,c=w*p/100;return[[`Найди ${p}% от числа ${w}.`,c,`${w} · ${p} : 100 = ${c}.`,[w-c]],[`${p}% числа равны ${c}. Найди само число.`,w,`Часть делим на проценты и умножаем на 100: ${c} : ${p} · 100 = ${w}.`,[w-c,w+c]],[`Сколько процентов составляет ${c} от ${w}?`,p,`Часть делим на целое и умножаем на 100: ${c} : ${w} · 100 = ${p}%.`,[100-p]]]}},
{n:'Теорема Пифагора: c² = a² + b²',mk:()=>{const k=rnd(1,4),[a,b,c]=[[3,4,5],[5,12,13],[8,15,17],[7,24,25]][rnd(0,3)].map(x=>x*k);return[[`Катеты ${a} и ${b}. Найди гипотенузу.`,c,`c² = ${a*a} + ${b*b} = ${c*c}, значит c = ${c}.`,[a+b]],[`Гипотенуза ${c}, катет ${a}. Найди второй катет.`,b,`b² = c² − a² = ${c*c} − ${a*a} = ${b*b}, значит b = ${b}.`,[c-a]],[`Гипотенуза ${c}, катет ${b}. Найди второй катет.`,a,`a² = c² − b² = ${c*c} − ${b*b} = ${a*a}, значит a = ${a}.`,[c-b]]]}},
{n:'Прогрессия: aₙ = a₁ + (n − 1)d',mk:()=>{const a=rnd(2,15),d=rnd(2,9),n=rnd(5,12),z=a+(n-1)*d;return[[`a₁ = ${a}, d = ${d}. Найди член номер ${n}.`,z,`Шагов на один меньше номера: ${a} + ${n-1} · ${d} = ${z}.`,[a+n*d]],[`Член номер ${n} равен ${z}, d = ${d}. Найди a₁.`,a,`a₁ = ${z} − ${n-1} · ${d} = ${a}.`,[Math.abs(z-n*d)]],[`a₁ = ${a}, член номер ${n} равен ${z}. Найди d.`,d,`Разность делим на число шагов: (${z} − ${a}) : ${n-1} = ${d}.`,[z-a]]]}},
{n:'Логарифм: logₐb = c, то есть aᶜ = b',mk:()=>{const a=rnd(2,5),c=rnd(2,a==2?6:a==3?4:3),b=a**c;return[[`Логарифм числа ${b} по основанию ${a}. Чему он равен?`,c,`${a} в степени ${c} равно ${b}, значит логарифм равен ${c}.`,[b/a]],[`Логарифм числа b по основанию ${a} равен ${c}. Найди b.`,b,`b = ${a} в степени ${c} = ${b}.`,[a*c,a+c]],[`Логарифм числа ${b} по основанию a равен ${c}. Найди a.`,a,`Ищем число, которое в степени ${c} дает ${b}. Это ${a}.`,[b/a]]]}},
{n:'Объем текста: I = K · i',mk:()=>{const k=rnd(3,20)*10,i=[4,5,6,8,16][rnd(0,4)],s=k*i;return[[`В тексте ${k} символов, каждый занимает ${i} бит. Найди объем I в битах.`,s,`I = K · i = ${k} · ${i} = ${s} бит.`,[k+i,s*8]],[`Объем текста ${s} бит, символ занимает ${i} бит. Сколько символов K?`,k,`K = I : i = ${s} : ${i} = ${k}.`,[s-i]],[`Объем текста ${s} бит, в нем ${k} символов. Сколько бит на символ?`,i,`i = I : K = ${s} : ${k} = ${i} бит.`,[s-k]]]}}];
// Сколько вариантов меньше верного, решает случай: место среди чисел не подсказывает ответ
const near=(a,w,ok)=>{const s=a>=1000?100:a>=200?10:1,z=[1,2,3,4,5,10].map(x=>x*s),f=l=>[...new Set(l)].filter(x=>Number.isInteger(x)&&x!=a&&ok(x)),lo=f([...w.filter(x=>x<a),...mix(z.map(x=>a-x))]),hi=f([...w.filter(x=>x>a),...mix(z.map(x=>a+x))]),r=Math.max(3-hi.length,Math.min(rnd(0,3),lo.length));return[a,...lo.slice(0,r),...hi.slice(0,3-r)]};
const gen=(f,k)=>{const[q,a,e,w]=F[f].mk()[k],o=near(a,w,x=>x>0);return{g:[f,k],q,o,e,tag:F[f].n}};
const hard=d=>d[9]=='B'||d[9]=='C';
// Вопрос: первая строка текст, дальше программа или таблица
const qh=q=>{const i=q.indexOf('\n');return i<0?`<p class="q">${esc(q)}</p>`:`<p class="q">${esc(q.slice(0,i))}</p>${extra(q.slice(i+1))}`};
// #bar шаг;единица;имя=число и #tab ячейки через |, строки через ;
const extra=t=>{if(t.startsWith('#tab '))return`<div class="scroll txt"><table>${t.slice(5).split(';').map((r,i)=>`<tr>${r.split('|').map(c=>i?`<td>${esc(c)}</td>`:`<th>${esc(c)}</th>`).join('')}</tr>`).join('')}</table></div>`;
 if(!t.startsWith('#bar '))return`<pre class="code">${esc(t)}</pre>`;const[s,u,...d]=t.slice(5).split(';'),v=d.map(x=>x.split('=')),n=Math.ceil(Math.max(...v.map(x=>+x[1]))/s),k=Array.from({length:n+1},(_,i)=>i);
 return`<div class="txt dia"><p class="tag">По шкале: ${esc(u)}</p>${v.map(x=>`<div class="dr"><span>${esc(x[0])}</span><div>${k.map(i=>`<u style="left:${i/n*100}%"></u>`).join('')}<i style="width:${x[1]/s/n*100}%"></i></div></div>`).join('')}<div class="dr ax"><span></span><div>${k.map(i=>`<b style="left:${i/n*100}%">${i*s}</b>`).join('')}</div></div></div>`};
const plain=t=>t.startsWith('#bar ')?t.split(';').slice(2).map(x=>x.replace('=',': ')).join('\n'):t.startsWith('#tab ')?t.slice(5).split(';').map(r=>r.split('|').join('   ')).join('\n'):t;
const card=id=>{const d=by[id];return{id,q:d[3],o:d[4],e:d[5],tx:d[6],al:d[8]?d[8].split('\n'):null,tag:S[d[1]]+', '+d[2]+(hard(d)?', уровень '+d[9]:''),v:d[1]+'/'+d[2]}};

// Чтение: варианты 2-7 и 14-19 для занятий, остальные закрыты до экзамена
const free=v=>v<=7||v>=14&&v<=19;
const open=d=>!d[7]||free(d[7])||D.some(x=>x[7]==d[7]&&st.q[x[0]]);
const TC='https://testcenter.kz/wp-content/uploads/',OFF={R:[['Образец НЦТ на русском',TC+'2024/12/obr_var_test_08.pdf'],['Демоверсии 2022 и 2023 на «Решу ЕНТ»','https://rl-ent.sdamgia.ru/test?category_id=24&filter=all'],['Пробное тестирование НЦТ','https://prob-ent.testcenter.kz/']],M:[['Образец НЦТ',TC+'2024/12/obr_var_test_16.pdf'],['Пробное тестирование НЦТ','https://prob-ent.testcenter.kz/']],I:[['Образец НЦТ',TC+'2024/12/obr_var_test_09.pdf'],['Пробное тестирование НЦТ','https://prob-ent.testcenter.kz/']],L:[['Образец НЦТ',TC+'2024/12/obr_var_test_13.pdf'],['Пробное тестирование НЦТ','https://prob-ent.testcenter.kz/']],H:[['Пробное тестирование НЦТ','https://prob-ent.testcenter.kz/']]};
const offBox=()=>`<div class="off"><h3>Официальные варианты и демоверсии</h3><p>Откроются на сайте источника. ИИН вводи только на сайте НЦТ.</p><div class="tabs">${OFF[st.tab].map(x=>`<a href="${x[1]}" target="_blank" rel="noopener">${x[0]}</a>`).join('')}</div></div>`;
const topics=s=>[...new Set(D.filter(d=>d[1]==s&&open(d)).map(d=>d[2]))];
const level=(s,t)=>{const a=D.filter(d=>d[1]==s&&d[2]==t),k=a.filter(d=>st.q[d[0]]);if(!k.length)return['','не начата'];const v=a.reduce((n,d)=>n+Math.min((st.q[d[0]]||{s:0}).s,2)/2,0)/a.length;return v>=.85&&!a.some(d=>holds(d[0]))?['g','усвоена']:v>=.4?['y','почти']:['r','учить']};
const pick=(list,n)=>{list=list.filter(open);const t=day(),W=list.filter(d=>waits(d[0]));list=list.filter(d=>!waits(d[0]));const due=mix(list.filter(d=>st.q[d[0]]&&st.q[d[0]].due<=t)),nw=list.filter(d=>!st.q[d[0]]),rest=mix(list.filter(d=>st.q[d[0]]&&st.q[d[0]].due>t));const z=[...W,...due,...nw,...rest].slice(0,n).map(d=>d[0]);return z[0]&&z[0][0]=='R'?z.sort():z};
const start=(items,name)=>{st.ses={name,queue:items,total:items.length,done:0,errs:[],ph:'ask'};deal();save();draw()};
const deal=()=>{const s=st.ses,c=s.queue[0];s.ph='ask';s.t0=Date.now();s.pick=null;s.hl=0;s.sc=null;s.ck=s.co=s.rp=null;if(c)s.ord=mix(c.o.map((_,i)=>i))};
const mark=(id,ok)=>{const t=day(),r=st.q[id]||{s:0,due:t};if(ok){if(r.due<=t){if(G3&&!st.q[id]&&famOf(id).length>2)r.c=1;const z=r.c?SHORT:STEP;r.g=z[Math.min(r.s,z.length-1)];r.due=t+r.g;r.s++}}else{r.s=0;r.due=t+1;r.g=1;delete r.c}r.l=t;st.first??=t;st.q[id]=r};

const HOT=['Стоп! Запомни правильный ответ','Заучи правильный ответ','Прочитай вслух и запомни','Еще раз: заучи, он вернется'];
let lock=0,tick;
const answer=i=>{const s=st.ses,c=s.queue[0];if(s.ph!='ask'&&s.ph!='retry')return;s.pick=i;s.dk=i<0;if(s.ph=='ask'){count(i==0,i<0);if(!c.need)(s.log||(s.log=[])).push(entry(c,i==0?'ok':i<0?'dk':'bad'));if(!c.need&&s.re==null)remember(c,i==0?'ok':i<0?'dk':'bad')}
 if(i==0){if(s.ph=='ask'){if(!c.need&&c.id)g3mark(c,true);s.ph='good'}else s.ph='fixed'}
 else{if(s.ph=='ask'){if(c.id)g3mark(c,false);if(!c.need)s.errs.push(c.q.split('\n')[0]+' '+c.o[0])}c.miss=(c.miss||0)+1;s.ph='learn';lock=Date.now()+4000}
 save();draw()};
const next=()=>{const s=st.ses,c=s.queue[0];
 if(s.ph=='learn'){if(Date.now()<lock)return;s.ph='retry';s.pick=null;const last=s.ord.indexOf(0);do s.ord=mix(s.ord);while(s.ord.indexOf(0)==last)}
 else{if(s.ld!=null&&c.id&&s.t0)g3log(by[c.as||c.id][1],5,Math.min(300,Math.round((Date.now()-s.t0)/1000)));s.queue.shift();
  if(s.ph=='fixed'){c.need=2;put(c,3)}else if(c.need>1){c.need--;put(c,6)}else s.done++;
  deal()}
 save();draw()};
const put=(c,n)=>{const x=c.g?Object.assign(gen(...c.g),{need:c.need,miss:c.miss}):c;st.ses.queue.splice(Math.min(n,st.ses.queue.length),0,x)};

const hills=`<i class="suny" aria-hidden="true"></i><svg viewBox="0 0 1200 270" preserveAspectRatio="none" aria-hidden="true"><path d="M0 150Q180 70 380 130T760 110T1200 120V270H0Z" fill="var(--h1)"/><path d="M0 200Q240 120 520 180T1200 150V270H0Z" fill="var(--h2)"/><path d="M0 240Q300 180 640 225T1200 205V270H0Z" fill="var(--h3)"/></svg>`;
const home=()=>{const h=heroLes();
app.innerHTML=`${userbar()}<section class="hero">${hills}<div class="w">${st.gy?`<h1>${h[0]}</h1><p>${h[1]}</p>`:`<h1>В каком ты классе?</h1><p>Подберем темы, которые ты уже проходил, и посчитаем дни до ЕНТ.</p>${clsBtns()}`}${st.gy&&h[2]?`<button class="go" data-a="${h[3]}" data-k="${h[4]}">${h[2]}</button>`:''}</div></section>
${planCard()}${checkCard()}${st.gy?goalCard():''}${pastCard()}${exCard()}<section class="sec"><div class="w"><h2>Мои темы</h2><div class="tabs">${Object.keys(S).map(k=>`<button data-a="tab" data-k="${k}" aria-pressed="${st.tab==k}">${S[k]}</button>`).join('')}</div>${picBtns(st.tab)}<div class="grid">${topics(st.tab).map(t=>{const[c,n]=level(st.tab,t);return`<button class="t" data-a="topic" data-k="${esc(t)}"><i class="dot ${c}"></i><b>${esc(t)}</b><small>${!c&&D.filter(d=>d[1]==st.tab&&d[2]==t).every(d=>!avail(d))?'позже':n}</small></button>`}).join('')}</div>${offBox()}<p class="note">${st.tab=='R'?'Еще 10 вариантов ждут пробного ЕНТ и открываются по одному после него. ':''}Тема становится зеленой, когда ответы верны в разные дни, а не за один вечер.</p></div></section>
<section class="sec"><div class="w"><h2>Одна формула с трех сторон</h2><div class="grid">${F.map((f,i)=>`<button class="t" data-a="form" data-k="${i}"><b>${esc(f.n)}</b></button>`).join('')}</div><p class="note">Числа каждый раз новые. Прогресс сохраняется и виден на любом устройстве после входа.</p></div></section>`};
const quiz=()=>{const s=st.ses,c=s.queue[0];
if(!c){if(s.log)endPast(s);endLes(s);app.innerHTML=`<section class="hero" style="min-height:100vh">${hills}<div class="w end"><h1>Занятие пройдено</h1><p>${s.errs.length?`Ошибок и «Не знаю»: ${s.errs.length}. Все разобраны, завтра проверим снова:`:'Все ответы верные с первого раза.'}</p>${s.errs.length?`<ul>${s.errs.slice(0,12).map(e=>`<li>${esc(e)}</li>`).join('')}</ul>`:''}${s.log&&s.log.length?cmpPast(s)+pdfBox():''}<button class="alt" data-a="home">К темам</button></div></section>`;if(s.log)pdfLibs().catch(()=>{});return}
const shown=['good','learn','fixed'].includes(s.ph),url=VIDEO[c.v];
app.innerHTML=`<div class="quiz"><div class="top"><button data-a="pause">Пауза</button><div class="bar" role="progressbar" aria-valuenow="${s.done}" aria-valuemax="${s.total}"><i style="width:${s.done/s.total*100}%"></i></div><span class="tag">${s.done} из ${s.total}</span></div>
${s.ph=='retry'?'<div class="need">Теперь выбери правильный ответ сам. Без этого дальше не пройти.</div>':c.need?'<div class="need">Этот вопрос вернулся. Проверим, запомнил ли ты.</div>':''}
${c.tx!=null?`<div class="txt">${T[c.tx].map(p=>`<p>${esc(p)}</p>`).join('')}</div>`:''}
<p class="tag">${esc(c.tag)}</p>${qh(c.q)}
${s.ord.map(i=>{let k='',l='';if(shown){if(i==0){k='ok';l='Верно'}else if(i==s.pick){k='bad';l='Неверно'}else k='off'}return`<button class="opt ${k}" data-a="ans" data-k="${i}" ${shown?'disabled':''}>${esc(c.o[i])}<span>${l}</span></button>`}).join('')}
${shown?'':'<button class="dk" data-a="ans" data-k="-1">Не знаю</button>'+(c.id&&!c.need&&'MI'.includes(by[c.id][1])&&s.re==null?'<button class="lnk ny" data-a="noyet">Еще не проходили в школе</button>':'')}<div aria-live="polite">${shown?`<div class="msg">${s.ph=='learn'?`<strong>${s.dk?'Честно. Теперь запомни ответ':HOT[Math.min((c.miss||1)-1,3)]}</strong><div class="ans">${esc(c.o[0])}</div>`:`<strong>${s.ph=='fixed'?'Верно. Скоро спрошу еще раз':c.need==1?'Запомнил!':'Верно!'}</strong>`}<p>${esc(c.e)}</p>${url&&/^https:\/\//.test(url)?`<p><a href="${esc(url)}" target="_blank" rel="noopener">Не понял? Посмотри видео</a></p>`:''}${helpHtml(s,c)}<button class="go" id="nx" data-a="next">${s.ph=='learn'?'Запомнил, ответить снова':'Дальше'}</button></div>`:''}</div></div>`;
clearInterval(tick);if(s.ph=='learn'){const b=document.getElementById('nx'),f=()=>{const n=Math.ceil((lock-Date.now())/1000);b.disabled=n>0;b.textContent=n>0?`Читай и запоминай: ${n}`:'Запомнил, ответить снова';if(n<=0)clearInterval(tick)};f();tick=setInterval(f,250)}
if(shown)document.getElementById('nx').scrollIntoView({block:'nearest'});else scrollTo(0,0)};
// ===== Пробный ЕНТ раз в месяц =====
const nums=(a,w,neg)=>near(a,w,x=>neg||x>=0);
const one=(q,a,e,w=[],neg)=>({q,o:nums(a,w,neg),c:0,e});
// Задачи посложнее: темы, которых мало в базе
const G=[
()=>{const a=rnd(1,6),b=rnd(3,7);return one(`Реши уравнение 2^(x + ${a}) = ${2**(a+b)}.`,b,`${2**(a+b)} = 2^${a+b}. Показатели равны: x + ${a} = ${a+b}, x = ${b}.`,[a+b])},
()=>{const a=rnd(2,12),b=rnd(4,8);return one(`Реши уравнение √(x + ${a}) = ${b}.`,b*b-a,`Возводим в квадрат: x + ${a} = ${b*b}, x = ${b*b-a}. Проверка подходит.`,[b*b+a,b-a])},
()=>{const a=rnd(1,7),b=rnd(3,6);return one(`Реши уравнение log₂(x + ${a}) = ${b}.`,2**b-a,`x + ${a} = 2^${b} = ${2**b}, x = ${2**b-a}. Под логарифмом положительное число.`,[2**b+a,2*b-a])},
()=>{const a=rnd(2,5),b=rnd(2,9),x=rnd(1,4);return one(`f(x) = ${a}x² + ${b}x. Найди f′(${x}).`,2*a*x+b,`f′(x) = ${2*a}x + ${b}. При x = ${x}: ${2*a*x} + ${b} = ${2*a*x+b}.`,[a*x*x+b*x,a*x+b])},
()=>{const a=rnd(1,8),d=rnd(2,5),n=2*rnd(4,8),z=a+(n-1)*d;return one(`В арифметической прогрессии a₁ = ${a}, d = ${d}. Найди сумму первых ${n} членов.`,(a+z)*n/2,`Последний член ${z}. Сумма (${a} + ${z}) · ${n} : 2 = ${(a+z)*n/2}.`,[z,(a+z)*n])},
()=>{const x=rnd(3,9),y=rnd(1,8);return one(`2x + y = ${2*x+y}, x − y = ${x-y}. Найди x.`,x,`Складываем уравнения: 3x = ${3*x}, x = ${x}.`,[y,3*x])},
()=>{const a=rnd(1,5),n=rnd(3,8);return one(`Сколько целых решений у неравенства (x − ${a})(x − ${a+n}) < 0?`,n-1,`Решение: ${a} < x < ${a+n}. Концы не входят, целых чисел ${n-1}.`,[n,n+1])},
()=>{const b=rnd(2,3),q=rnd(2,3),n=rnd(4,5);return one(`В геометрической прогрессии b₁ = ${b}, q = ${q}. Найди сумму первых ${n} членов.`,b*(q**n-1)/(q-1),`${b} · (${q}^${n} − 1) : (${q} − 1) = ${b*(q**n-1)/(q-1)}.`,[b*q**(n-1),b*q**n])}];
// Один или несколько верных: [вопрос, верные, неверные, объяснение]
const multi=([q,y,n,e])=>{const k=Math.min(y.length,rnd(1,3)),a=mix(y).slice(0,k),o=[...a,...mix(n).slice(0,6-k)];return{q,o,c:a.map((_,i)=>i),e}};
const MM=[
()=>{const p=rnd(1,4),r=p+rnd(1,4);return[`Выбери все корни уравнения x² − ${p+r}x + ${p*r} = 0 среди чисел.`,[p,r],[-p,-r,r+1,p+r+1,p+r+2,p*r+20],`Сумма корней ${p+r}, произведение ${p*r}. Корни ${p} и ${r}.`]},
()=>['Какие выражения равны 64?',['2⁶','4³','8²','2³ · 2³','128 : 2'],['2⁵','4²','6⁴','2³ + 2³','8³','√64'],'64 = 2⁶ = 4³ = 8². При умножении степеней показатели складываются.'],
()=>{const a=rnd(2,6),d=rnd(4,7);return[`Какие числа есть в арифметической прогрессии с a₁ = ${a} и d = ${d}?`,[a+3*d,a+5*d,a+8*d,a+10*d],[a+3*d+1,a+5*d+2,a+6*d-1,a+7*d+1,a+9*d+2],`Вычти ${a} и проверь, делится ли результат на ${d}.`]},
()=>['У каких функций производная равна 2x?',['x²','x² + 5','x² − 3','4 + x²'],['2x²','x³','2x','x² + x','x² : 2','2'],'Производная x² равна 2x, а производная числа равна 0.'],
()=>['Какие значения равны 1/2?',['sin 30°','cos 60°','sin 150°'],['sin 60°','cos 30°','tg 45°','sin 45°','cos 120°','sin 90°'],'sin 30° = cos 60° = sin 150° = 1/2. А cos 120° = −1/2.'],
()=>['Какие логарифмы равны 2?',['log₃ 9','log₅ 25','log₂ 4','lg 100','log₇ 49'],['log₂ 8','log₃ 27','lg 10','log₄ 2','log₅ 5','log₂ 32'],'Логарифм равен 2, если основание в квадрате дает число.'],
()=>{const n=rnd(3,5);return[`Какие числа являются решениями неравенства x² < ${n*n}?`,[0,1,-1,n-1,1-n].filter((x,i,a)=>a.indexOf(x)==i),[n,-n,n+1,-n-1,n+3,-n-4],`Решение: −${n} < x < ${n}. Сами концы не входят.`]}];
const IM=[
()=>['Какие устройства соединяют компьютеры в сеть?',['Коммутатор','Маршрутизатор','Концентратор'],['Регистр','Монитор','Сканер','Кэш-память','Архиватор','Клавиатура'],'Коммутатор, маршрутизатор и концентратор передают данные между устройствами сети.'],
()=>['Какие выражения Python дают 5?',['11 // 2','17 % 6','abs(-5)',"len('Abaiu')"],['11 % 2','10 // 3','5 ** 2','14 // 3','20 % 6',"len('12')"],'// целая часть от деления, % остаток, len длина строки.'],
()=>['A = 1, B = 0, C = 1. Какие выражения равны 1?',['A AND C','A OR B','NOT B','B XOR C'],['A AND B','NOT A','A XOR C','B AND C','NOT C','NOT (A OR B)'],'AND требует обе единицы, OR хотя бы одну, XOR разные значения.'],
()=>['Какие команды SQL меняют данные в таблице?',['INSERT','UPDATE','DELETE'],['SELECT','WHERE','ORDER BY','FROM','COUNT','GROUP BY'],'INSERT добавляет, UPDATE изменяет, DELETE удаляет. SELECT только показывает.'],
()=>['Какие величины равны 1 КиБ?',['1024 байта','8192 бита','2¹⁰ байт'],['1000 байт','1024 бита','8000 бит','100 байт','2⁸ байт','8 бит'],'1 КиБ = 2¹⁰ = 1024 байта = 8192 бита.'],
()=>['Какие шестнадцатеричные числа меньше десятичного 20?',['F','10','13','A'],['14','1F','20','2A','FF','18'],'F = 15, 10 = 16, 13 = 19, A = 10. А 14 это уже ровно 20.'],
()=>['В каких ссылках номер строки не изменится при копировании формулы?',['A$1','$A$1','B$1','$C$5'],['A1','$A1','$B1','B1','C1','$C5'],'Знак $ перед номером строки ее закрепляет.'],
()=>['Какие двоичные числа больше десятичного 10?',['1011','1100','1101','1111'],['1010','1001','0111','0110','1000','0101'],'10 в двоичной системе это 1010. Сравниваем по разрядам.']];
// Контекст: один текст и пять вопросов
const MC=[
()=>{const a=rnd(5,9),b=rnd(3,4),h=[4,6][rnd(0,1)];return{x:`Аквариум без крышки имеет длину ${a} дм, ширину ${b} дм и высоту ${h} дм. В 1 дм³ помещается 1 литр воды. Кран наливает ${a} литров в минуту.`,q:[one('Найди площадь дна в дм².',a*b,`${a} · ${b} = ${a*b}.`,[2*(a+b)]),one('Сколько литров вмещает аквариум?',a*b*h,`${a} · ${b} · ${h} = ${a*b*h}.`,[a+b+h]),one('Сколько литров воды в аквариуме, заполненном наполовину?',a*b*h/2,`${a*b*h} : 2 = ${a*b*h/2}.`,[a*b*h]),one('За сколько минут кран наполнит пустой аквариум?',b*h,`${a*b*h} : ${a} = ${b*h}.`,[a*b]),one('Сколько дм² стекла нужно на дно и стенки?',a*b+2*h*(a+b),`Дно ${a*b}, стенки 2 · ${h} · (${a} + ${b}) = ${2*h*(a+b)}. Всего ${a*b+2*h*(a+b)}.`,[2*(a*b+a*h+b*h),2*h*(a+b)])]}},
()=>{const p=rnd(1,4),k=rnd(1,3),r=p+2*k;return{x:`Дана функция f(x) = x² − ${p+r}x + ${p*r}.`,q:[one('Найди больший нуль функции.',r,`x² − ${p+r}x + ${p*r} = 0. Корни ${p} и ${r}.`,[p,p+r]),one('Найди f(0).',p*r,`При x = 0 остается свободный член: ${p*r}.`,[p+r]),one('Найди абсциссу вершины параболы.',p+k,`x = ${p+r} : 2 = ${p+k}.`,[p+r]),one('Найди наименьшее значение функции.',-k*k,`Подставляем x = ${p+k}, получаем ${-k*k}.`,[k*k,p*r],1),one(`Найди f′(${r}).`,r-p,`f′(x) = 2x − ${p+r}. При x = ${r} получаем ${r-p}.`,[r+p,0])]}}];
const IC=[
()=>{const N=mix(['Аружан','Данияр','Мадина','Тимур','Алия','Ерлан']),B=mix([52,61,68,74,83,95]),K=mix([10,10,11,11,11,11]),t=N.map((n,i)=>[n,K[i],B[i]]),g=t.filter(r=>r[2]>70).length,w=t.filter(r=>r[1]==11&&r[2]>70).length,top=t.find(r=>r[2]==95)[0],lo=t.find(r=>r[2]==52)[0];return{x:'Таблица «Ученики» с полями Имя, Класс, Балл:',tb:[['Имя','Класс','Балл'],...t],q:[one('Сколько записей в таблице?',6,'Запись это строка, их 6. Заголовок не считаем.',[3,7,18]),one('Сколько полей в таблице?',3,'Поле это столбец: Имя, Класс, Балл.',[6,2,18]),one('Сколько строк вернет запрос с условием WHERE Балл > 70?',g,`Подходят баллы 74, 83 и 95, всего ${g}.`,[2,4]),one('Сколько строк вернет условие WHERE Класс = 11 AND Балл > 70?',w,`Оба условия выполняются у ${w}.`,[]),{q:'Чье имя будет первым при ORDER BY Балл DESC?',o:[top,lo,...N.filter(n=>n!=top&&n!=lo).slice(0,2)],c:0,e:`DESC сортирует от большего к меньшему. Наибольший балл 95: ${top}.`}]}},
()=>{const n=rnd(10,14),k=rnd(3,4),m=[];for(let i=1;i<n;i++)if(i%k==0)m.push(i);const s=m.reduce((a,b)=>a+b,0);return{x:'Дана программа на Python:',pre:`s = 0\nfor i in range(1, ${n}):\n    if i % ${k} == 0:\n        s = s + i\nprint(s)`,q:[one('Сколько раз выполнится тело цикла?',n-1,`range(1, ${n}) дает числа от 1 до ${n-1}.`,[n,n-2]),one('Каким будет последнее значение i?',n-1,`Правая граница ${n} не входит.`,[n,n-2]),one('Сколько раз условие будет истинным?',m.length,`Делятся на ${k}: ${m.join(', ')}.`,[n-1]),one('Что выведет программа?',s,`${m.join(' + ')} = ${s}.`,[m.length,n*(n-1)/2]),one('Что выведет программа, если убрать условие if и прибавлять каждое i?',n*(n-1)/2,`Сумма чисел от 1 до ${n-1} равна ${n*(n-1)/2}.`,[s,n*(n+1)/2])]}}];
const EX=[['H','История Казахстана',20,5],['R','Грамотность чтения',10,3],['L','Мат. грамотность',10,3],['M','Математика',50,5],['I','Информатика',50,5]];
const seen=id=>st.q[id]&&day()-(st.q[id].l??day())<=31;
const take=(list,n)=>[...mix(list.filter(d=>seen(d[0]))),...mix(list.filter(d=>st.q[d[0]]&&!seen(d[0]))),...mix(list.filter(d=>!st.q[d[0]]))].slice(0,n);
const crd=d=>({q:d[3],o:d[4],c:0,e:d[5],id:d[0],tx:d[6],al:d[8]?d[8].split('\n'):null,old:!!st.q[d[0]]});
const build=()=>{const of=s=>D.filter(d=>d[1]==s),L=[],add=(s,k,x)=>L.push({s,k,...x,ord:mix(x.o.map((_,i)=>i))});
 take(of('H'),20).forEach(d=>add('H',1,crd(d)));const rv=[...new Set(D.map(d=>d[7]).filter(Boolean))].map(v=>D.filter(d=>d[7]==v)),last=v=>Math.max(...v.map(d=>(st.q[d[0]]||{l:-1}).l??0));rv.sort((a,b)=>last(a)-last(b)||free(a[0][7])-free(b[0][7]))[0].forEach(d=>add('R',1,crd(d)));take(of('L').filter(d=>!/^L\d/.test(d[0])),10).forEach(d=>add('L',1,crd(d)));
 [...take(of('M').filter(d=>!hard(d)),13),...take(of('M').filter(hard),8)].forEach(d=>add('M',1,crd(d)));mix(G).slice(0,4).forEach(f=>add('M',1,{...f(),al:GAL[G.indexOf(f)]}));
 const ctx=(s,C)=>{const c=C[rnd(0,C.length-1)]();c.q.forEach(x=>add(s,'c',{...x,x:c.x,tb:c.tb,pre:c.pre}))};ctx('M',MC);
 const pair=(s,a,b,o)=>add(s,'p',{q:'Установи соответствие: выбери ответ для каждой строки.',rows:[a[0],b[0]],o,c:[0,1],e:a[1]+' '+b[1]});
 const fs=mix(F.map((_,i)=>i).slice(0,8));for(let i=0;i<5;i++){let a,b;do{a=gen(fs[i],rnd(0,2));b=gen(fs[(i+3)%8],rnd(0,2))}while(a.o[0]==b.o[0]);const o=[a.o[0],b.o[0]];for(const v of[...a.o.slice(1),...b.o.slice(1)])if(!o.includes(v)&&(o.length==2||o.length==3))o.push(v);pair('M',[a.q,a.e],[b.q,b.e],o)}
 mix(MM).slice(0,5).forEach(f=>add('M','m',multi(f())));
 const I=[...take(of('I').filter(d=>!hard(d)&&d[4].length>2),15),...take(of('I').filter(hard),10)];I.forEach(d=>add('I',1,crd(d)));ctx('I',IC);
 const used=new Set(I),term=take(of('I').filter(d=>/^I\d/.test(d[0])&&!used.has(d)),60);for(let i=0;i<5;i++){const a=term.shift(),j=term.findIndex(d=>d[2]!=a[2]),b=term.splice(j,1)[0],o=[a[4][0],b[4][0]];const x=a[4].slice(1).find(v=>!o.includes(v));o.push(x);o.push(b[4].slice(1).find(v=>!o.includes(v)));pair('I',[a[3],a[4][0]+': '+a[5]],[b[3],b[4][0]+': '+b[5]],o)}
 mix(IM).slice(0,5).forEach(f=>add('I','m',multi(f())));return L};
const pts=(x,a)=>{if(a==null)return 0;if(x.k=='p')return(a[0]===0)+(a[1]===1);if(x.k!='m')return a===0?1:0;const r=a.filter(i=>x.c.includes(i)).length,w=a.length-r,m=x.c.length-r;return!r||w>1||m>1?0:w||m?1:2};
const maxp=x=>x.k=='p'||x.k=='m'?2:1;
const hms=ms=>{const s=Math.max(0,Math.ceil(ms/1000));return[s/3600|0,(s/60|0)%60,s%60].map((v,i)=>i?String(v).padStart(2,'0'):v).join(':')};
let hrs=3,calc=null,conf=false,etick;
const nextEx=()=>{const h=st.hist||[],b=h.length?h[h.length-1].d:st.first;return b==null?30:Math.max(0,b+30-day())};
const exCard=()=>{const n=nextEx(),h=st.hist||[],l=h[h.length-1];return`<section class="sec ex"><div class="w exw"><div><h2>Пробный ЕНТ раз в месяц</h2><p>${st.ex?'Экзамен идет, время не остановлено.':n?`Следующий через ${n} дн. Сначала накопи пройденные темы.`:'Пора проверить, что запомнилось за месяц.'}${l?` Прошлый результат: ${l.tot} из 140.`:''}</p></div><button class="go" data-a="${st.ex?'exgo':'exintro'}">${st.ex?'Вернуться к экзамену':n?'Открыть заранее':'Начать экзамен'}</button></div></section>`};
const intro=()=>{app.innerHTML=`<div class="quiz"><div class="top"><button data-a="home2">Назад</button></div><h1>Пробный ЕНТ</h1><p style="margin:14px 0">120 заданий, 140 баллов. Сначала берем то, что ты прошел за месяц, недостающее добираем новыми заданиями.</p>
<div class="scroll"><table><thead><tr><th>Предмет</th><th>Заданий</th><th>Баллов</th><th>Порог</th></tr></thead><tbody>${EX.map(e=>`<tr><td>${e[1]}</td><td>${e[2]==50?40:e[2]}</td><td>${e[2]}</td><td>${e[3]}</td></tr>`).join('')}</tbody></table></div>
<ul class="rules"><li>В профильных предметах 25 обычных заданий и 5 по одному тексту дают по 1 баллу.</li><li>5 заданий на соответствие и 5 с одним или несколькими ответами дают до 2 баллов. Одна ошибка оставляет 1 балл.</li><li>Можно пропускать вопросы, менять предмет и возвращаться.</li><li>Кнопки «Не знаю» здесь нет, как на настоящем ЕНТ. Не знаешь, пропусти и вернись позже.</li><li>Подсказок и правильных ответов до конца не видно. Убери телефон и конспекты, калькулятор есть здесь.</li><li>Время идет, даже если закрыть страницу. Когда оно выйдет, экзамен завершится сам.</li></ul>
<div class="tabs"><button data-a="hrs" data-k="3" aria-pressed="${hrs==3}">3 часа</button><button data-a="hrs" data-k="4" aria-pressed="${hrs==4}">4 часа, как на настоящем ЕНТ</button></div><button class="go" data-a="exstart">Начать, засечь время</button></div>`};
const exam=()=>{const E=st.ex;if(!E){view='home';return draw()}if(Date.now()>=E.end)return finish();
if(E.o)E.o[E.i]=1;const x=E.L[E.i],a=E.A[E.i],off=E.L.findIndex(y=>y.s==x.s),grp=E.L.filter(y=>y.s==x.s),left=E.L.filter((_,i)=>E.A[i]==null).length;
const opt=(i,on,k,sq)=>`<button class="opt ${on?'sel':''}" data-a="ex" data-k="${k}" aria-pressed="${on}"><i class="mk ${sq?'sq':''}"></i><b>${esc(x.o[i])}</b></button>`;
app.innerHTML=`<div class="exbar"><div class="w"><strong id="tm"></strong><button data-a="calc" aria-pressed="${!!calc}">Калькулятор</button><button data-a="conf">Завершить</button></div></div><div class="quiz exq">
${conf?`<div class="need">${left?`Без ответа осталось: ${left}. `:''}Завершить экзамен? Изменить ответы потом нельзя.<div class="tabs" style="margin:12px 0 0"><button data-a="fin">Да, завершить</button><button data-a="noconf">Продолжить</button></div></div>`:''}
${calc?`<div class="calc"><output>${esc(calc.s||'0')}</output><div>${['7','8','9','÷','4','5','6','×','1','2','3','−','0',',','(',')','√','C','=','+'].map(c=>`<button data-a="key" data-k="${c}">${c}</button>`).join('')}</div></div>`:''}
<div class="tabs sub">${EX.map(e=>{const g=E.L.map((y,i)=>[y,i]).filter(z=>z[0].s==e[0]);return`<button data-a="goto" data-k="${g[0][1]}" aria-pressed="${e[0]==x.s}">${e[1]} ${g.filter(z=>E.A[z[1]]!=null).length}/${g.length}</button>`}).join('')}</div>
<div class="nums">${grp.map((_,j)=>`<button data-a="goto" data-k="${off+j}" class="${E.A[off+j]!=null?'did':''}" ${off+j==E.i?'aria-current="true"':''}>${j+1}</button>`).join('')}</div>
${x.tx!=null?`<div class="txt">${T[x.tx].map(p=>`<p>${esc(p)}</p>`).join('')}</div>`:''}${x.x?`<div class="txt"><p>${esc(x.x)}</p>${x.pre?`<pre>${esc(x.pre)}</pre>`:''}${x.tb?`<table>${x.tb.map((r,i)=>`<tr>${r.map(c=>i?`<td>${esc(c)}</td>`:`<th>${esc(c)}</th>`).join('')}</tr>`).join('')}</table>`:''}</div>`:''}
<p class="tag">Задание ${E.i-off+1}${x.k=='m'?'. Верных ответов может быть от одного до трех, до 2 баллов':x.k=='p'?'. До 2 баллов':''}</p>${qh(x.q)}
${x.k=='p'?x.rows.map((r,j)=>`<div class="row">${r.includes('\n')?qh(r):`<p>${esc(r)}</p>`}<div class="tabs">${x.ord.map(i=>`<button data-a="ex" data-k="${j}:${i}" aria-pressed="${!!a&&a[j]===i}">${esc(x.o[i])}</button>`).join('')}</div></div>`).join(''):x.ord.map(i=>opt(i,x.k=='m'?!!a&&a.includes(i):a===i,i,x.k=='m')).join('')}
<div class="nav"><button data-a="goto" data-k="${E.i-1}" ${E.i?'':'disabled'}>Назад</button><button class="go" data-a="${E.i<119?'goto':'conf'}" data-k="${E.i+1}">${E.i<119?'Дальше':'Завершить'}</button></div></div>`;
clearInterval(etick);const f=()=>{const el=document.getElementById('tm');if(!el||!st.ex)return clearInterval(etick);const m=st.ex.end-Date.now();if(m<=0)return finish();el.textContent=hms(m);el.className=m<9e5?'hot':''};f();etick=setInterval(f,500)};
const exAns=k=>{const E=st.ex,x=E.L[E.i];let a=E.A[E.i];if(x.k=='p'){const[j,i]=k.split(':').map(Number);a=a?[...a]:[null,null];a[j]=i;E.A[E.i]=a}else if(x.k=='m'){k=+k;a=a?[...a]:[];if(a.includes(k))a=a.filter(v=>v!=k);else if(a.length<3)a.push(k);E.A[E.i]=a.length?a:null}else E.A[E.i]=+k;save();const y=scrollY;draw();scrollTo(0,y)};
const finish=()=>{clearInterval(etick);const E=st.ex;if(!E)return;const by={};let ok=0,on=0;EX.forEach(e=>by[e[0]]=0);
E.L.forEach((x,i)=>{const p=pts(x,E.A[i]);by[x.s]+=p;if(E.A[i]!=null)count(p>0);if(x.id&&seenEx(E,i)){if(x.old){on++;ok+=p}mark(x.id,p>0);if(!p)remember({id:x.id},E.A[i]==null?'dk':'bad')}});
const r={d:day(),tot:Object.values(by).reduce((a,b)=>a+b,0),by,ok,on,min:Math.round((Math.min(Date.now(),E.end)-E.t0)/6e4)};st.hist=[...(st.hist||[]),r].slice(-24);st.last={L:E.L,A:E.A,o:E.o};st.ex=null;calc=null;conf=false;view='res';save();draw();scrollTo(0,0)};
const say=(x,a)=>x.k=='p'?[0,1].map(j=>`${j+1}) ${a&&a[j]!=null?x.o[a[j]]:'нет ответа'}`).join('; '):x.k=='m'?(a?a.map(i=>x.o[i]).join(', '):'нет ответа'):a==null?'нет ответа':x.o[a];
const right=x=>x.k=='p'?`1) ${x.o[0]}; 2) ${x.o[1]}`:x.k=='m'?x.c.map(i=>x.o[i]).join(', '):x.o[0];
const result=()=>{const h=st.hist,r=h[h.length-1],p=h[h.length-2],bad=EX.filter(e=>r.by[e[0]]<e[3]),df=p?r.tot-p.tot:0,er=st.last.L.map((x,i)=>[x,st.last.A[i],seenEx(st.last,i)]).filter(([x,a,o])=>o&&pts(x,a)<maxp(x)),un=st.last.L.filter((_,i)=>!seenEx(st.last,i)).length;
app.innerHTML=`<div class="quiz"><h1>${r.tot} из 140</h1><p style="margin:12px 0 22px">${bad.length?`Ниже порога: ${bad.map(e=>low(e[1])).join(', ')}.`:'Пороги по всем предметам пройдены.'}${p?` ${df>0?`Это на ${df} больше, чем в прошлый раз.`:df<0?`Это на ${-df} меньше, чем в прошлый раз.`:'Столько же, как в прошлый раз.'}`:''} Время: ${r.min} мин.</p>
${EX.map(e=>`<div class="rb"><span>${e[1]}</span><b>${r.by[e[0]]} из ${e[2]}</b><div class="bar"><i style="width:${r.by[e[0]]/e[2]*100}%;${r.by[e[0]]<e[3]?'background:var(--bad)':''}"></i></div></div>`).join('')}
${r.on?`<p class="need">Из пройденного за это время помнишь ${Math.round(r.ok/r.on*100)}%: ${r.ok} из ${r.on} карточек.</p>`:''}
${h.length>1?`<h2>Все экзамены</h2><p style="margin-bottom:22px">${h.map(z=>z.tot).join(', ')} баллов</p>`:''}
${un?`<p class="need">Не открыл вопросов: ${un}. Баллов за них нет, но ошибками мы их не считаем. Ответы не показываем, чтобы вопросы остались новыми. В следующий раз следи за временем.</p>`:''}${pdfBox()}<p class="note" style="margin:0 0 18px">Часть заданий ты уже проходил, поэтому на настоящем ЕНТ балл может быть ниже.</p><h2>Разбор ошибок: ${er.length}</h2><p class="note" style="margin:0 0 14px">Ошибки по карточкам вернутся завтра в план на день.</p>
${er.map(([x,a])=>`<details class="txt"><summary>${esc((x.k=='p'?x.rows.join(' / '):x.q).split('\n')[0])}</summary>${x.k!='p'&&x.q.includes('\n')?extra(x.q.slice(x.q.indexOf('\n')+1)):''}${x.x?`<p>${esc(x.x)}</p>`:''}${x.pre?`<pre>${esc(x.pre)}</pre>`:''}<p>Твой ответ: ${esc(say(x,a))}</p><p><b>Правильно: ${esc(right(x))}</b></p><p>${esc(x.e)}</p></details>`).join('')}<button class="go" data-a="home2">К темам</button></div>`};
const evalc=s=>{const t=s.replace(/,/g,'.').match(/\d+\.?\d*|[()+−×÷√]/g)||[];let i=0;const A=()=>{let v=B();while(t[i]=='+'||t[i]=='−')v=t[i++]=='+'?v+B():v-B();return v},B=()=>{let v=C();while(t[i]=='×'||t[i]=='÷')v=t[i++]=='×'?v*C():v/C();return v},C=()=>{const x=t[i++];if(x=='−')return-C();if(x=='√')return Math.sqrt(C());if(x=='('){const v=A();if(t[i++]!=')')throw 0;return v}if(!/^\d/.test(x||''))throw 0;return+x};const v=A();if(i<t.length||!isFinite(v))throw 0;return String(+v.toFixed(8)).replace('.',',').replace('-','−')};
const exClick=(a,k)=>{
 if(a=='exintro'){view='intro';draw();scrollTo(0,0)}else if(a=='hrs'){hrs=+k;draw()}
 else if(a=='exstart'){const L=build();st.ex={L,A:L.map(()=>null),o:L.map(()=>0),i:0,t0:Date.now(),end:Date.now()+hrs*36e5};view='exam';save();draw();scrollTo(0,0)}
 else if(a=='exgo'){view='exam';draw()}else if(a=='home2'){view='home';draw();scrollTo(0,0)}
 else if(a=='ex')exAns(k);else if(a=='goto'){st.ex.i=+k;conf=false;save();draw();scrollTo(0,0)}
 else if(a=='conf'){conf=true;draw();scrollTo(0,0)}else if(a=='noconf'){conf=false;draw()}else if(a=='fin')finish();
 else if(a=='calc'){calc=calc?null:{s:''};draw()}
 else if(a=='key'){if(k=='C')calc.s='';else if(k=='='){try{calc.s=evalc(calc.s)}catch(e){calc.s='Ошибка'}}else calc.s=(calc.s=='Ошибка'?'':calc.s)+k;app.querySelector('output').textContent=calc.s||'0'}};

// ===== Вход, сохранение на сервере, админка =====
const sb=supabase.createClient('https://oqudyficldkncyiqkknu.supabase.co','sb_publishable_-J8IghwDARZx4m-QpXAtRw_CDDMfKAK');
let justIn=false,after='home',me=null,pushT=null,dirty=false,msg='',adm=null;
const phoneOf=v=>{let d=String(v).replace(/\D/g,'');if(d.length==10)d='7'+d;if(d.length==11&&d[0]=='8')d='7'+d.slice(1);return/^7\d{10}$/.test(d)?d:null};
const mail=p=>p+'@ent-malik.github.io';
const nice=p=>`+7 ${p.slice(1,4)} ${p.slice(4,7)} ${p.slice(7,9)} ${p.slice(9)}`;
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const ru=s=>s?s.slice(0,10).split('-').reverse().join('.'):'';
const plus=(from,m)=>{const d=new Date(from+'T12:00'),k=d.getDate();d.setDate(1);d.setMonth(d.getMonth()+m);d.setDate(Math.min(k,new Date(d.getFullYear(),d.getMonth()+1,0).getDate()));return iso(d)};
const leftDays=s=>Math.round((new Date(s+'T12:00')-new Date(iso(new Date)+'T12:00'))/864e5);
const allowed=p=>p&&(p.role=='admin'||p.access_until&&leftDays(p.access_until)>=0);
const lkey=()=>KEY+'_'+me.id;
const push=async()=>{clearTimeout(pushT);if(!dirty||!me)return;dirty=false;const{error}=await sb.from('progress').upsert({user_id:me.id,state:st});if(error){dirty=true;pushT=setTimeout(push,15e3)}note(error?'Нет связи. Прогресс сохранен на устройстве, отправлю позже.':'')};
const note=t=>{const n=document.getElementById('net');n.textContent=t;n.hidden=!t};
save=()=>{st.ts=Date.now();dirty=true;try{localStorage.setItem(lkey(),JSON.stringify(st))}catch(e){}clearTimeout(pushT);pushT=setTimeout(push,2500)};
const fresh=()=>({q:{},ses:null,tab:'H'});
const pull=async first=>{let loc=null;try{loc=JSON.parse(localStorage.getItem(lkey()))}catch(e){}
 const{data,error}=await sb.from('progress').select('state').eq('user_id',me.id).maybeSingle();if(error&&first&&!loc)throw error;
 const srv=data&&data.state;if(first){st=Object.assign(fresh(),(srv&&(!loc||(srv.ts||0)>=(loc.ts||0))?srv:loc)||{});if(loc&&(!srv||(loc.ts||0)>(srv.ts||0))){dirty=true;push()}}
 else if(srv&&(srv.ts||0)>(st.ts||0)&&view=='home'){st=Object.assign(fresh(),srv);draw()}};
const all=async(t,o)=>{let r=[];for(let i=0;;i+=1000){const{data,error}=await sb.from(t).select('*').order(o).range(i,i+999);if(error)throw error;r=r.concat(data);if(data.length<1000)return r}};
const loadBase=async()=>{const[t,q,v,ch]=await Promise.all([all('texts','id'),all('questions','ord'),all('videos','subject'),sb.from('checks').select('*')]);if(ch.error&&!Object.keys(CK).length)throw ch.error;(ch.data||[]).forEach(x=>CK[x.id]=x.data);T.length=D.length=0;t.forEach(x=>T[x.id]=x.paras);
 q.filter(x=>x.active).forEach(x=>D.push([x.id,x.subject,x.topic,x.q,x.opts,x.expl,x.text_id,x.variant,x.algo,x.lvl,x.help]));for(const k in by)delete by[k];D.forEach(d=>by[d[0]]=d);for(const k in VIDEO)delete VIDEO[k];v.forEach(x=>VIDEO[x.subject+'/'+x.topic]=x.url)};
const boot=async()=>{const{data:{session}}=await sb.auth.getSession();if(!session){me=null;view=location.hash=='#setup'?'setup':'login';return draw()}
 try{const{data,error}=await sb.from('profiles').select('*').eq('id',session.user.id).maybeSingle();if(error)throw error;me=data;
  if(!allowed(me)){view='closed';return draw()}await Promise.all([loadBase(),pull(true)]);
  if(!D.length){view=me.role=='admin'?'admin':'empty';if(view=='admin')await loadAdm();return draw()}
  after=st.ses&&st.ses.queue.length&&st.ses.ph!='ask'?'quiz':'home';view=st.ex?'exam':justIn||st.pl!=day()?'pledge':after;if(st.en==null){st.en=st.first??day();dirty=true}if(justIn)st.gd=0;justIn=false;draw()}
 catch(e){view='fail';draw()}};
const shell=(h,b)=>`<section class="hero gate">${hills}<div class="w"><div class="msg form"><h1>${h}</h1>${b}</div></div></section>`;
const err=()=>msg?`<p class="err" role="alert">${esc(msg)}</p>`:'';
const fld=(id,l,a)=>`<label for="${id}">${l}</label><input id="${id}" name="${id}" ${a}>`;
const VIEWS={
 load:()=>shell('ENT Malik','<p>Загружаю задания...</p>'),
 login:()=>shell('Вход','<form data-f="login">'+fld('phone','Номер телефона','type="tel" autocomplete="username" placeholder="+7 700 000 00 00" required')+fld('pass','Пароль','type="password" autocomplete="current-password" required')+err()+'<button class="go">Войти</button></form><p><b>Не списывай и не обманывай себя.</b> Лучше честно проходи и учи.</p><p class="note">Номер и пароль выдает администратор.</p>'),
 setup:()=>shell('Первый вход администратора','<form data-f="setup">'+fld('code','Одноразовый код','autocomplete="off" required')+fld('name','Имя','autocomplete="name" required')+fld('phone','Номер телефона','type="tel" autocomplete="username" required')+fld('pass','Придумайте пароль, от 8 знаков','type="password" autocomplete="new-password" minlength="8" required')+fld('pass2','Повторите пароль','type="password" autocomplete="new-password" required')+err()+'<button class="go">Создать администратора</button></form>'),
 closed:()=>shell('Доступ закрыт',`<p>${me&&me.access_until?`Срок закончился ${ru(me.access_until)}. Прогресс сохранен, после продления можно продолжить.`:'Доступ еще не открыт.'} Напиши администратору.</p><button class="go" data-a="out">Выйти</button>`),
 empty:()=>shell('Заданий пока нет','<p>Администратор еще не загрузил базу.</p><button class="go" data-a="out">Выйти</button>'),
 fail:()=>shell('Нет связи','<p>Не удалось загрузить задания. Проверь интернет.</p><button class="go" data-a="retry">Попробовать снова</button>'),
 check:()=>checkView(),checkres:()=>checkRes(),admin:()=>admView(),pic:()=>picView(),pledge:()=>pledge(),guide:()=>guide()};
// ===== Уроки с картинками: до н. э., дроби, котангенс =====
const PIC=(()=>{
const fr=(x,y)=>`<span class="fr"><span>${x}</span><span>${y}</span></span>`,rt=x=>`√<span class="rt">${x}</span>`,A=x=>`<span class="a">${x}</span>`,B=x=>`<span class="b">${x}</span>`,C=x=>`<span class="c">${x}</span>`,m=x=>`<div class="m">${x}</div>`;
const L={
ctg:{tab:'Котангенс',h:'Что такое котангенс?',s:'Подвигай солнце и посмотри на тень.',pic:1,steps:[
{h:'Формула словами',t:`<p>Котангенс отвечает на вопрос: во сколько раз тень длиннее самого дерева?</p>${m(`ctg = ${fr(C('тень'),B('высота'))}`)}`},
{h:'Проверь на числах',t:`<p>Дерево 3 м, тень 3 м. Делим тень на высоту:</p>${m(`${fr(C('3'),B('3'))} = 1`)}<p>Так бывает, когда солнце стоит под углом 45°. Значит, ctg 45° = 1.</p>`,w:[['Почему именно 45°?','<p>Дерево, тень и луч образуют треугольник. У дерева угол 90°. Если дерево и тень равны, два других угла тоже равны. На них остается 180° − 90° = 90°, по 45° каждому.</p>']]},
{h:'Почему ctg 90° = 0?',t:`<p>Поставь солнце прямо над деревом. Тени нет, ее длина 0.</p>${m(`${fr(C('0'),B('3'))} = 0`)}<p>Ноль разделить на любую высоту будет ноль.</p>`},
{h:'Почему ctg 0° не существует?',t:'<p>Опусти солнце к самой земле. Тень растет и растет: 10 м, 100 м, километр. При 0° луч идет вдоль земли и конца у тени нет. Делить нечего, поэтому числа ctg 0° нет.</p>'},
{h:'Причем тут тангенс?',t:`<p>Тангенс делит наоборот:</p>${m(`tg = ${fr(B('высота'),C('тень'))}`)}<p>Поэтому, если ctg = 2, то tg = ${fr('1','2')}.</p>`}],
ans:'Котангенс = тень : высота',other:'<p>Забудь про солнце и нарисуй прямоугольный треугольник. Выбери острый угол. Одна сторона лежит рядом с ним, другая стоит напротив.</p><p>Котангенс = сторона рядом : сторона напротив. Тень лежит рядом с углом, дерево стоит напротив.</p>',fast:'<p>Запомни три опоры: ctg 45° = 1, ctg 90° = 0, ctg 0° нет. Если угол меньше 45°, ответ больше 1. Если больше 45°, ответ меньше 1. Так сразу отпадают лишние варианты.</p><p>Тень работает для углов до 90°. Для тупых углов нужна окружность, это следующий урок.</p>',
q:['Дерево 6 м, его тень 12 м. Чему равен котангенс?',['2','0,5','18','6'],'Тень делим на высоту: 12 : 6 = 2. Ответ 0,5 дает тангенс: там делят наоборот.']}};
L.era={tab:'До н. э. и н. э.',own:1};L.pow={tab:'Степени',own:1};L.bit={tab:'Биты и байты',own:1};L.frac={tab:'Дроби',own:1};
let app=null;
const say=y=>y<0?`${-y} г. до н. э.`:`${y} г.`;
const EV=[[-530,'Массагеты победили Кира'],[552,'Возник Тюркский каганат'],[751,'Атлахская битва'],[1465,'Образовано Казахское ханство'],[1991,'Казахстан стал независимым'],[2017,'ЭКСПО в Астане']];
let e1=-4,yr=-600,eq=null,G=null,cut=[],cmp=null,big=4;
const newGame=(rd,alt)=>{const D=rd==0?(alt?[[-400,''],[-50,''],[30,''],[250,'']]:[[-300,''],[-100,''],[100,''],[200,'']]):alt?EV.slice(1,5):EV.slice(0,4);G={rd,D,ord:mix([0,1,2,3]),put:[],miss:0,msg:'',win:false,alt}};
const X=y=>10+(y+600)/2626*330,yrs=n=>{const a=n%100,b=n%10;return n+(a>10&&a<20?' лет':b==1?' год':b>1&&b<5?' года':' лет')};
const scale=()=>`<rect x="10" y="34" width="${X(0)-10}" height="10" fill="var(--b)"/><rect x="${X(0)}" y="34" width="${340-X(0)}" height="10" fill="var(--c)"/>${EV.map(x=>`<circle cx="${X(x[0])}" cy="39" r="7" fill="${x[0]<=yr?'var(--ok)':'var(--card)'}" stroke="currentColor" stroke-width="2"/>`).join('')}<path d="M${X(yr)} 30l-8 -14h16z" fill="currentColor"/><text x="10" y="66" font-size="14" fill="var(--b)" font-weight="600">до н. э.</text><text x="340" y="66" font-size="14" text-anchor="end" fill="var(--c)" font-weight="600">наша эра</text>`;
const happened=()=>{const past=EV.filter(x=>x[0]<=yr),nx=EV.find(x=>x[0]>yr);return`${past.length?`Уже случилось: <b>${past[past.length-1][1]}</b> (${say(past[past.length-1][0])})`:'Пока ничего. Двигай вправо.'}${nx?`<br>До следующего события: ${yrs(nx[0]-yr-(yr<0&&nx[0]>0?1:0))}`:''}`};
const eraHtml=()=>{const T=[-4,-3,-2,-1,1,2,3,4];
return`<h1>Что значит «до н. э.»?</h1><p class="sub">Сначала научимся понимать время, потом учить даты.</p>
<section class="st"><h2>Нажимай и смотри на числа</h2><div class="era">${T.map(t=>`<span class="${t<0?'bc':''} ${t==e1?'on':''}">${Math.abs(t)}</span>`).join('')}</div><div class="lb"><span class="b">до нашей эры</span><span class="c">наша эра</span></div><p class="big">${e1<0?`${-e1} год до н. э.`:`${e1} год н. э.`}</p><p class="say">${e1==-1?'Последний год до нашей эры. Что будет дальше?':e1==1?'Сразу 1 год нашей эры. Нулевого года нет.':e1<0?'Время идет вперед, а число уменьшается.':'Теперь числа растут.'}</p><button class="go" style="margin-top:0" data-l="yr">${e1==4?'Начать сначала':'Прошел еще один год'}</button></section>
<section class="st"><p>Люди договорились считать годы от рождения Иисуса Христа. Дату взяли условно. Все, что раньше, называют <b class="b">до нашей эры</b>. Все, что позже, <b class="c">наша эра</b>. Мы живем в нашей эре.</p><p>Если написано просто «1465 год», это наша эра. А «до н. э.» пишут всегда.</p></section>
<section class="st"><h2>Подвох</h2><p>Что было раньше: 500 год до н. э. или 300 год до н. э.?</p><div class="jump" style="grid-template-columns:1fr 1fr"><button data-l="eq" data-k="1">500 до н. э.</button><button data-l="eq" data-k="0">300 до н. э.</button></div>${eq!=null?`<p role="status"><b>${eq?'Верно!':'Почти. Многие так думают.'}</b> 500 год до н. э. был раньше. До нашей эры чем больше число, тем раньше это было.</p>`:''}${why('era','Не понял, объясни иначе','<p>Представь лифт, который едет вверх из подземной парковки: −3, −2, −1, потом сразу 1, 2, 3. Этажа 0 нет.</p><p>Подземные этажи это «до н. э.», обычные это «н. э.». Этаж −5 ниже, чем −3. Значит, 500 год до н. э. раньше, чем 300 до н. э.</p>')}</section>
<section class="st"><h2>Проедь по истории Казахстана</h2><svg id="sc" viewBox="0 0 350 74" role="img" aria-label="Шкала времени">${scale()}</svg><p class="big" id="yv">${say(yr)}</p><input type="range" id="ty" min="-600" max="2026" value="${yr}" aria-label="Год"><p class="say" style="min-height:81px" id="ye">${happened()}</p></section>
<section class="st"><h2>Игра: расставь по порядку</h2>${G?gameHtml():'<p>Нажимай на карточки от самого давнего события к самому позднему.</p><button class="go" data-l="g0">Давай поиграем!</button>'}</section>`};
const gameHtml=()=>{const g=G,lab=i=>g.rd==0?say(g.D[i][0]):`${g.D[i][1]}${g.rd==1||g.win?`<small>${say(g.D[i][0])}</small>`:''}`;return`<p>${['Раунд 1. Только годы.','Раунд 2. События с датами.','Раунд 3. Без подсказок.'][g.rd]} Начни с самого давнего.</p><ol class="slots">${[0,1,2,3].map(j=>`<li class="${g.win?'ok':''}">${g.put[j]!=null?lab(g.put[j]):''}</li>`).join('')}</ol><div class="cards">${g.ord.filter(i=>!g.put.includes(i)).map(i=>`<button data-l="gp" data-k="${i}">${lab(i)}</button>`).join('')}</div>${g.msg?`<p class="msg" role="status">${g.msg}</p>`:''}${g.win?`<button class="go" data-l="gn">${g.again?'Еще раз, другие карточки':g.rd<2?'Следующий раунд':'Сыграть еще'}</button>`:''}`};
const gameTap=i=>{const g=G;if(g.win)return;g.msg='';g.put.push(i);if(g.put.length<4)return;let ok=0;while(ok<4&&g.put[ok]==ok)ok++;if(ok==4){g.win=true;g.msg=g.rd==2?'<b>Все верно!</b> Ты помнишь порядок без подсказок.':'<b>Все верно!</b>';return}
g.miss++;const a=g.put[ok],b=ok,ya=g.D[a][0],yb=g.D[b][0];if(g.miss>=2){g.put=[0,1,2,3];g.win=true;g.again=1;g.msg='Вот правильный порядок. Посмотри на него и попробуй с другими карточками.';return}
g.put=g.put.slice(0,ok);g.msg='<b>Почти!</b> '+(g.rd==2?`«${g.D[b][1]}» было раньше, чем «${g.D[a][1]}».`:`Ты поставил ${say(ya)} раньше, чем ${say(yb)}`.replace(/\.$/,'')+'. '+(ya<0&&yb<0?'До нашей эры чем больше число, тем раньше это было. Вспомни лифт.':yb<0?'Все, что «до н. э.», было раньше нашей эры.':'В нашей эре меньшее число раньше.'))+(ok?' Верное начало осталось, продолжи.':' Попробуй еще раз.')};
const sl=(n,i,R,cx,cy)=>{if(n==1)return`M${cx} ${cy-R}A${R} ${R} 0 1 1 ${cx-.01} ${cy-R}Z`;const p=a=>[cx+R*Math.sin(a),cy-R*Math.cos(a)],[x,y]=p(i/n*2*Math.PI),[u,v]=p((i+1)/n*2*Math.PI);return`M${cx} ${cy}L${x} ${y}A${R} ${R} 0 ${n==1?1:0} 1 ${u} ${v}Z`};
const pz=(n,R,cx,cy,gone,act)=>Array.from({length:n},(_,i)=>`<path d="${sl(n,i,R,cx,cy)}" ${act?`data-l="${act}" data-k="${i}" style="cursor:pointer"`:''} fill="${gone(i)?'var(--bg)':'var(--sun)'}" stroke="var(--c)" stroke-width="3" stroke-linejoin="round"/>${gone(i)?'':[.45,.72].map((q,j)=>{const a=(i+.35+j*.3)/n*2*Math.PI;return`<circle cx="${cx+R*q*Math.sin(a)}" cy="${cy-R*q*Math.cos(a)}" r="${R/14}" fill="var(--bad)" pointer-events="none"/>`}).join('')}`).join('');
const frBig=(a,b)=>`<span class="fr" style="font-size:34px;font-weight:700"><span class="c">${a}</span><span class="b">${b}</span></span>`;
const fracHtml=()=>{const n=cut.length,big1=Math.min(big,4),big2=Math.max(0,big-4);return`<h1>Что такое дробь?</h1><p class="sub">Нажимай на куски, которые хочешь съесть.</p>
<section class="pic"><svg viewBox="0 0 350 230">${pz(8,104,175,115,i=>cut.includes(i),'eat')}</svg><p class="big">${frBig(n,8)}</p><p class="say">${n==0?'Пицца целая, ты еще ничего не съел.':n==8?'Съел все 8 из 8. Это вся пицца, то есть 1.':`Съел ${n} из 8. Осталось ${8-n} из 8.`}</p>${n?'<button class="go" style="margin:0" data-l="eat0">Новая пицца</button>':''}</section>
<section class="st"><p><b class="b">Внизу</b> пишем, на сколько равных кусков разрезали одну пиццу.<br><b class="c">Вверху</b> сколько кусков ты съел.</p></section>
<section class="st"><h2>Подвох</h2><p>Две одинаковые пиццы. Одну поровну делят пятеро, другую восемь человек. Где каждому достанется больше?</p><div class="jump" style="grid-template-columns:1fr 1fr"><button data-l="cmp" data-k="1">Где пятеро</button><button data-l="cmp" data-k="0">Где восемь</button></div>${cmp!=null?`<svg viewBox="0 0 350 175"><g opacity=".9">${pz(5,78,90,88,i=>i>0)}</g>${pz(8,78,260,88,i=>i>0)}<path d="${sl(8,0,78,90,88)}" fill="none" stroke="var(--b)" stroke-width="5"/></svg><p role="status"><b>${cmp?'Верно!':'Кажется, что 8 больше. Но посмотри на куски.'}</b> Синим обведен кусок от второй пиццы: он уже. Чем больше едоков, тем меньше кусок.</p><div class="m">${fr('1','5')} > ${fr('1','8')}</div>`:''}</section>
<section class="st"><h2>Бывает ли дробь больше 1?</h2><p>Каждую пиццу режем на 4 куска. Ты съел одну целую. Хочешь еще?</p><svg viewBox="0 0 350 150">${pz(4,66,85,75,i=>i<big1)}${big2?pz(4,66,260,75,i=>i<big2):''}</svg><p class="big">${frBig(big,4)}</p><p class="say">${big==4?'4 куска из 4. Одна целая.':big==8?'8 кусков, это ровно две целые.':`Одна целая и еще ${big2} из 4.`}</p><button class="go" style="margin:0" data-l="more">${big==8?'Начать сначала':'Съесть еще кусок'}</button>${why('f4','Почему внизу 4, если кусков уже 8?','<p>Внизу пишем, на сколько кусков режут одну пиццу. Вторую пиццу тоже режут на 4, поэтому внизу остается 4.</p>')}</section>
<section class="st"><h2>Проверь себя</h2><p>Шоколадка из 10 долек, съели 7. Какая это дробь?</p>${ord.map(i=>`<button class="opt ${pick!=null?i==0?'ok':i==pick?'bad':'':''}" data-l="pick" data-k="${i}" ${pick!=null?'disabled':''}>${['7/10','10/7','3/10','7/3'][i]}<span>${pick!=null?i==0?'Верно':i==pick?'Неверно':'':''}</span></button>`).join('')}${pick!=null?'<p role="status">Всего долек 10, это низ. Съели 7, это верх. Осталось 3/10.</p>':''}</section>`};
// Степени и корни, биты и байты: тексты Claude, проверил Тео, 29.12.2026
let pa=3,pb=4,bn=1,sh={};
const sup=n=>`<sup>${n}</sup>`,row=(n,c)=>Array.from({length:n},()=>`<span class="tw ${c}">2</span>`).join(''),step=(id,v)=>`<span class="stp"><button data-l="${id}" data-k="-1" aria-label="Меньше">−</button><b>${v}</b><button data-l="${id}" data-k="1" aria-label="Больше">+</button></span>`;
const selfT=(id,Q)=>`<section class="st"><h2>Проверь себя</h2><p>Сначала реши сам на черновике.</p><ol class="slf">${Q.map(q=>`<li>${q[0]}${sh[id]?` <b class="c">${q[1]}</b>`:''}</li>`).join('')}</ol><button class="why" data-l="sh" data-k="${id}" aria-expanded="${!!sh[id]}">${sh[id]?'Скрыть ответы':'Показать ответы'}</button></section>`;
const powHtml=()=>`<h1>Степени и корни</h1><p class="sub">Правила легко забыть. Поэтому посмотрим, откуда они берутся.</p>
<section class="st"><h2>Что такое степень</h2>${m(`2${sup(3)} = 2 · 2 · 2 = 8`)}<p><b>2</b> это основание: число, которое повторяется.<br><b>3</b> это показатель: сколько одинаковых множителей стоит в произведении.<br><b>8</b> это результат.</p><p>Множителей три, а знаков умножения между ними два. Считаем множители.</p></section>
<section class="st"><h2>Почему при умножении показатели складываем</h2><p>Меняй показатели и считай двойки.</p><div class="pw"><span>Первый ${step('pa',pa)}</span><span>Второй ${step('pb',pb)}</span></div><div class="tws">${row(pa,'x')}<i>·</i>${row(pb,'y')}</div>${m(`2${sup(pa)} · 2${sup(pb)} = 2${sup(pa+pb)} = ${2**(pa+pb)}`)}<p class="say">${pa} ${pa==1?'двойка':pa<5?'двойки':'двоек'} и еще ${pb}. Всего ${pa+pb}: ${pa} + ${pb} = ${pa+pb}.</p></section>
<section class="st"><h2>Почему при делении вычитаем</h2>${m(`2${sup(5)} : 2${sup(3)} = ${fr('<s>2</s> · <s>2</s> · <s>2</s> · 2 · 2','<s>2</s> · <s>2</s> · <s>2</s>')}`)}<p>Из пяти двоек три сократились, остались две: 5 − 3 = 2. Ответ 2${sup(2)} = 4.</p></section>
<section class="st"><h2>Степень в степени</h2>${m(`(2${sup(3)})${sup(2)} = 2${sup(3)} · 2${sup(3)} = 2${sup(6)}`)}<p>По три двойки, и так два раза: 3 · 2 = 6. Здесь показатели умножаем.</p><p>Не перепутай:<br>2${sup(3)} · 2${sup(2)} = 2${sup(5)}, показатели складываем;<br>(2${sup(3)})${sup(2)} = 2${sup(6)}, показатели умножаем.</p></section>
<section class="st"><h2>Почему число в нулевой степени равно 1</h2>${m(`2${sup(3)} : 2${sup(3)} = 8 : 8 = 1`)}<p>По правилу деления это 2${sup('3 − 3')} = 2${sup(0)}. Значит, 2${sup(0)} = 1. Так для любого числа, кроме нуля: на ноль делить нельзя.</p></section>
<section class="st"><h2>Откуда минус в показателе</h2><p>Идем вниз и каждый раз делим на 2.</p><div class="scroll"><table><tbody><tr><td>2${sup(2)}</td><td>2${sup(1)}</td><td>2${sup(0)}</td><td>2${sup('−1')}</td><td>2${sup('−2')}</td></tr><tr><td>4</td><td>2</td><td>1</td><td>${fr(1,2)}</td><td>${fr(1,4)}</td></tr></tbody></table></div><p>Минус в показателе значит: раздели единицу на это же число в положительной степени.</p>${m(`2${sup('−3')} = ${fr(1,'2'+sup(3))} = ${fr(1,8)}`)}<p>Смотри, где стоит минус:<br>2${sup('−3')} = 1/8, а −2${sup(3)} = −8.</p><p>Ноль в отрицательную степень возводить нельзя: на ноль не делят.</p></section>
<section class="st"><h2>Корень тоже степень</h2><p>${rt(9)} = 3, потому что 3 · 3 = 9.</p>${m(`9${sup('1/2')} · 9${sup('1/2')} = 9${sup(1)}`)}<p>Поэтому 9${sup('1/2')} = ${rt(9)}.</p><p>Арифметический квадратный корень всегда неотрицательный, поэтому ${rt(9)} = 3. А у уравнения x${sup(2)} = 9 два решения, 3 и −3: (−3) · (−3) тоже 9.</p></section>
<section class="st"><h2>Ловушка</h2>${m(`2${sup(3)} + 2${sup(4)} = 8 + 16 = 24`)}<p>Это не 2${sup(7)}. Показатели складываем только при умножении и только если основания одинаковые.</p></section>
${selfT('pow',[[`3${sup(2)} · 3${sup(3)}`,'243'],[`7${sup(4)} : 7${sup(4)}`,'1'],[`4${sup('−2')}`,'1/16'],[`10${sup(2)} + 10${sup(3)}`,'1100']])}`;
const combos=n=>Array.from({length:2**n},(_,i)=>i.toString(2).padStart(n,'0'));
const bitHtml=()=>`<h1>Бит и байт</h1><p class="sub">Как компьютер измеряет информацию.</p>
<section class="st"><h2>Что такое бит</h2><p>Бит это один ответ «да» или «нет». Компьютер записывает его как 1 или 0.</p></section>
<section class="st"><h2>Сколько вариантов дают биты</h2><p>Добавляй биты и смотри, что будет.</p><div class="pw"><span>Битов ${step('bn',bn)}</span></div><p class="big">${2**bn}</p><p class="say">${bn<=4?combos(bn).join(', '):`Так много, что не выписать: ${2**bn} ${bn==9||bn==7||bn==8?'вариантов':'варианта'}.`}</p><p>Каждый новый бит удваивает число вариантов.</p>${m(`N = 2${sup('i')}`)}<p>i это число битов, N это число вариантов. 2${sup(3)} значит 2 · 2 · 2, подробнее в уроке про степени.</p></section>
<section class="st"><div class="scroll"><table><thead><tr><th>Битов</th><th>Расчет</th><th>Вариантов</th></tr></thead><tbody>${[1,2,3,4,8,10].map(n=>`<tr><td>${n}</td><td>2${sup(n)}</td><td>${2**n}</td></tr>`).join('')}</tbody></table></div></section>
<section class="st"><h2>Что такое байт</h2>${m('1 байт = 8 битов')}<p>Это 2${sup(8)} = 256 вариантов: хватает на буквы, цифры и знаки. Число 8 закрепилось исторически.</p></section>
<section class="st"><h2>Почему 1024</h2><p>У каждого бита два значения. Десять битов дают 2${sup(10)} = 1024 разных комбинации. Это ближайшая к тысяче степень двойки, поэтому число 1024 удобно для измерения информации.</p>${m('байт → КБ → МБ → ГБ → ТБ')}<p>В наших заданиях каждый шаг равен 1024, если в условии не сказано другое. К большей единице делим, к меньшей умножаем.</p>${why('kib','Почему иногда пишут 1000?','<p>По международному стандарту «кило» это ровно 1000, а для 1024 есть отдельное название: кибибайт (КиБ). В школьных задачах по привычке пишут КБ и считают по 1024.</p>')}</section>
<section class="st"><h2>Пример</h2><p>В тексте 40 символов, каждый занимает 16 битов. Сколько это байт?</p><p>Сначала символ: 16 : 8 = 2 байта. Потом весь текст: 40 · 2 = 80 байт.</p></section>
<section class="st"><h2>Ловушка</h2><p>Бит и байт не одно и то же. Байт в 8 раз больше. В задаче сразу подчеркни, что дано и что спрашивают.</p></section>
${selfT('bit',[['Сколько битов нужно для 16 вариантов?','4'],['Сколько байт в 5 КБ, если 1 КБ = 1024 байта?','5120'],['Сколько битов в 200 байтах?','1600']])}`;
const own={era:eraHtml,frac:fracHtml,pow:powHtml,bit:bitHtml};let k='era',n=1,open={},ex={},pick=null,ord=[],ang=45,gs=null;
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const STOP=[[0,'0°'],[Math.atan(1/3)*180/Math.PI,'тень ×3'],[Math.atan(.5)*180/Math.PI,'тень ×2'],[45,'тень ×1'],[Math.atan(2)*180/Math.PI,'тень ×½'],[90,'нет тени']];let tm;
const num=x=>String(Math.round(x*10)/10).replace('.',',');
const pic=()=>{const r=ang*Math.PI/180,g=186,h=62,x=118,end=338,c=ang<=0?Infinity:Math.cos(r)/Math.sin(r),L=ang>=90?0:h*c,far=x+L>end-4,tip=far?end:x+L,sx=x-94*Math.cos(r),sy=g-h-94*Math.sin(r),ty=far?(ang<=0?g-h:g-h+(end-x)*Math.tan(r)):g;
const say=ang>=90?'Солнце прямо над деревом. Тени нет.':ang<=0?'Луч идет вдоль земли. У тени нет конца.':Math.abs(c-1)<.03?'Тень равна дереву.':c>1?`Дерево помещается в тени ${num(c)} раза.`:`Тень короче дерева: ${num(c)} его высоты.`;
return{svg:`<svg viewBox="0 0 350 222" role="img" aria-label="${say}"><rect x="0" y="${g}" width="350" height="36" fill="var(--h1)"/><line x1="${sx}" y1="${sy}" x2="${tip}" y2="${ty}" stroke="var(--sun)" stroke-width="3" stroke-dasharray="7 6"/><circle cx="${sx}" cy="${sy}" r="16" fill="var(--sun)"/><rect x="${x-3}" y="${g-28}" width="6" height="28" fill="var(--soft)"/><path d="M${x} ${g-h}L${x+19} ${g-20}H${x-19}Z" fill="var(--main)"/><line x1="${x-32}" y1="${g-h}" x2="${x-32}" y2="${g}" stroke="var(--b)" stroke-width="3"/><path d="M${x-37} ${g-h}h10M${x-37} ${g}h10" stroke="var(--b)" stroke-width="3"/><text x="${x-40}" y="${g-h/2+5}" text-anchor="end" fill="var(--b)" font-size="15" font-weight="600">высота</text>${L>0?`<line x1="${x}" y1="${g+3}" x2="${tip-(far?8:0)}" y2="${g+3}" stroke="var(--c)" stroke-width="7"/>${far?`<path d="M${end-12} ${g-6}l14 9l-14 9z" fill="var(--c)"/>`:''}<text x="${Math.max(x+20,(x+tip)/2)}" y="${g+27}" text-anchor="middle" fill="var(--c)" font-size="15" font-weight="600">тень</text>`:''}${!far&&ang<90&&ang>22?`<text x="${Math.min(tip+8,300)}" y="${g-8}" fill="currentColor" font-size="16" font-weight="700">${Math.round(ang)}°</text>`:''}${[1,2,3].filter(i=>L>=h*i-.5&&!far).map(i=>`<line x1="${x+h*i}" y1="${g-7}" x2="${x+h*i}" y2="${g+10}" stroke="var(--b)" stroke-width="3"/><text x="${x+h*(i-.5)}" y="${g-8}" text-anchor="middle" fill="var(--b)" font-size="15" font-weight="700">${i}</text>`).join('')}</svg>`,v:ang<=0?'ctg 0° не существует':ang>=90?'ctg 90° = 0':`ctg ${Math.round(ang)}° ${ang==45?'=':'≈'} ${num(c)}`,say}};
const upd=()=>{const p=pic();document.getElementById('sv').innerHTML=p.svg;document.getElementById('val').textContent=p.v;document.getElementById('say').textContent=p.say;document.getElementById('cal').innerHTML=ang<=0?'':`${C('тень '+num(ang>=90?0:Math.cos(ang*Math.PI/180)/Math.sin(ang*Math.PI/180))+' м')} : ${B('высота 1 м')}`;document.getElementById('rg').value=ang};
const why=(id,q,a)=>`<button class="why" data-l="why" data-k="${id}" aria-expanded="${!!open[id]}">${q}</button>${open[id]?`<div class="wb">${a}</div>`:''}`;
const tabs=()=>`<nav>${Object.keys(L).map(x=>`<button data-l="tab" data-k="${x}" aria-pressed="${x==k}">${L[x].tab}</button>`).join('')}</nav>`;
const draw=fresh=>{if(L[k].own){app.innerHTML=own[k]();return}const d=L[k],end=n>=d.steps.length;app.innerHTML=`<h1>${d.h}</h1><p class="sub">${d.s}</p>
${d.pic?`<section class="st" style="margin:0 0 12px"><h2>Как думаешь?</h2><p>Солнце поднимается выше. Что будет с тенью?</p><div class="jump" style="grid-template-columns:1fr 1fr"><button data-l="gs" data-k="0">Станет длиннее</button><button data-l="gs" data-k="1">Станет короче</button></div>${gs!=null?`<p role="status" style="margin-top:12px"><b>${gs?'Верно!':'Давай проверим.'}</b> Двигай ползунок вправо и смотри на тень.</p>`:''}</section><div class="pic"><div id="sv"></div><p class="big" id="val"></p><p class="cal" id="cal"></p><p class="say" id="say"></p><input type="range" id="rg" min="0" max="90" step="any" aria-label="Высота солнца в градусах"><div class="lb"><span>у земли</span><span>над головой</span></div><div class="jump">${STOP.map(x=>`<button data-l="ang" data-k="${x[0]}">${x[1]}</button>`).join('')}</div><button class="go" data-l="play">Покажи сам</button></div>`:''}
${d.steps.slice(0,n).map((s,i)=>`<section class="st ${fresh&&i==n-1?'new':''}" id="s${i}"><h2>${s.h}</h2>${s.t}${(s.w||[]).map((w,j)=>why(k+i+'_'+j,w[0],w[1])).join('')}</section>`).join('')}
${end?`<div class="ans">${d.ans}</div><div class="more"><button data-l="ex" data-k="other">${k=='fk'?'Откуда взялась формула?':'Не понял, объясни иначе'}</button>${ex.other?`<div class="st" style="margin:0">${d.other}</div>`:''}<button data-l="ex" data-k="fast">Как быстрее на ЕНТ</button>${ex.fast?`<div class="st" style="margin:0">${d.fast}</div>`:''}</div>
<section class="st"><h2>Проверь себя</h2><p>${d.q[0]}</p>${ord.map(i=>`<button class="opt ${pick!=null?i==0?'ok':i==pick?'bad':'':''}" data-l="pick" data-k="${i}" ${pick!=null?'disabled':''}>${d.q[1][i]}<span>${pick!=null?i==0?'Верно':i==pick?'Неверно':'':''}</span></button>`).join('')}${pick!=null?`<p role="status"><b>${pick==0?'Теперь понятно!':'Пока не вышло. Смотри, где разница.'}</b></p><p>${d.q[2]}</p>`:''}</section>`:`<button class="go" data-l="next">Следующий шаг</button>`}`;if(d.pic)upd()};
const reset=x=>{k=x;n=1;open={};ex={};pick=null;ord=mix([0,1,2,3]);ang=45;gs=null;draw()};
const click=e=>{const b=e.target.closest('[data-l]');if(!b)return;const{l:a,k:v}=b.dataset;
const re=()=>{const y=scrollY;draw();scrollTo(0,y)};
if(a=='pa'||a=='pb'||a=='bn'){const c=(x,h)=>Math.min(h,Math.max(1,x+ +v));if(a=='pa')pa=c(pa,6);else if(a=='pb')pb=c(pb,6);else bn=c(bn,10);re()}else if(a=='sh'){sh[v]=!sh[v];re()}else if(a=='yr'){e1=e1==4?-4:e1==-1?1:e1+1;re()}else if(a=='eq'){eq=+v;re()}else if(a=='g0'){newGame(0);re()}else if(a=='gp'){gameTap(+v);re()}else if(a=='gn'){newGame(G.again?G.rd:(G.rd+1)%3,G.again?!G.alt:G.alt);re()}else if(a=='eat'){const i=+v;cut=cut.includes(i)?cut.filter(x=>x!=i):[...cut,i];re()}else if(a=='eat0'){cut=[];re()}else if(a=='cmp'){cmp=+v;re()}else if(a=='more'){big=big==8?4:big+1;re()}else if(a=='tab'){reset(v);scrollTo(0,0)}else if(a=='next'){n++;draw(1);document.getElementById('s'+(n-1)).scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
else if(a=='why'){open[v]=!open[v];const y=scrollY;draw();scrollTo(0,y)}else if(a=='ex'){ex[v]=!ex[v];const y=scrollY;draw();scrollTo(0,y)}else if(a=='pick'){pick=+v;const y=scrollY;draw();scrollTo(0,y)}else if(a=='gs'){gs=+v;const y=scrollY;draw();scrollTo(0,y)}else if(a=='ang'){clearInterval(tm);ang=+v;upd()}else if(a=='play'){clearInterval(tm);let t=0;const P=[90,...STOP.map(x=>x[0]).reverse(),45];ang=90;upd();let i=0,w=0;tm=setInterval(()=>{if(k!='ctg'||!document.getElementById('rg'))return clearInterval(tm);if(w>0){w--;return}const z=P[i];if(Math.abs(ang-z)<.7){ang=z;upd();i++;w=45;if(i>=P.length)clearInterval(tm)}else{ang+=Math.sign(z-ang)*.6;upd()}},33)}};
const input=e=>{if(e.target.id=='ty'){yr=+e.target.value||1;document.getElementById('sc').innerHTML=scale();document.getElementById('yv').textContent=say(yr);document.getElementById('ye').innerHTML=happened();return}if(e.target.id=='rg'){clearInterval(tm);ang=+e.target.value;upd()}};
return{open(el,x){app=el;el.addEventListener('click',click);el.addEventListener('input',input);yr=-600;e1=-4;eq=G=cmp=null;cut=[];big=4;pa=3;pb=4;bn=1;sh={};reset(x)},scale(y){yr=y;return`<svg viewBox="0 0 350 74" role="img" aria-label="${say(y)} на шкале времени">${scale()}</svg>`}}})();
// ===== Проверка до занятий и через месяц: без подсказок, прогресс тем не меняет =====
// st.kc={K1:{o:порядок вариантов,a:ответы,ms:время,i,d:день завершения}}; ответ 0 верный, -1 «Еще не знаю»
const CK={},CHK2=20846;
const kc=k=>(st.kc||{})[k],kdone=k=>!!(kc(k)&&kc(k).d);
const k2day=()=>kdone('K1')?Math.max(CHK2,kc('K1').d+30):null;
// Стартовая нужна тому, кто еще не прошел ни одного урока
const needK1=()=>!!CK.K1&&!kdone('K1')&&!Object.keys(st.les||{}).length;
const canK2=()=>!!CK.K2&&kdone('K1')&&!kdone('K2')&&day()>=k2day();
const kNow=()=>needK1()?'K1':canK2()?'K2':null;
let kt=0,kid=null;
const kStart=k=>{if(!CK[k]||kdone(k)||k=='K2'&&!canK2())return;const c=st.kc||(st.kc={});if(!c[k])c[k]={o:CK[k].items.map(x=>mix(x.o.map((_,i)=>i))),a:[],ms:[],i:0};kid=k;kt=Date.now();view='check';save();draw();scrollTo(0,0)};
const kAns=v=>{const c=kc(kid);if(!c||c.d||c.i>=CK[kid].items.length)return;c.a[c.i]=v;c.ms[c.i]=(c.ms[c.i]||0)+Math.min(Date.now()-kt,6e5);c.i++;kt=Date.now();
 if(c.i>=CK[kid].items.length){c.d=day();const L=st.les||(st.les={});if(!L[c.d])L[c.d]={ok:c.a.filter(x=>x===0).length,n:c.a.length,d:c.d,s:[],z:0,k:kid};view='checkres'}save();push();draw();scrollTo(0,0)};
const kPause=()=>{const c=kc(kid);if(c&&!c.d)c.ms[c.i]=(c.ms[c.i]||0)+Math.min(Date.now()-kt,6e5);save();view='home';draw();scrollTo(0,0)};
const kSum=(c,k)=>{const r={};CK[k].items.forEach((x,i)=>{const z=r[x.s]||(r[x.s]={n:0,ok:0,bad:0,dk:0,ms:0});z.n++;z[c.a[i]===0?'ok':c.a[i]===-1?'dk':'bad']++;z.ms+=c.ms[i]||0});return r};
const kTot=(c,k)=>Object.values(kSum(c,k)).reduce((a,z)=>({ok:a.ok+z.ok,bad:a.bad+z.bad,dk:a.dk+z.dk,n:a.n+z.n,ms:a.ms+z.ms}),{ok:0,bad:0,dk:0,n:0,ms:0});
const kMin=ms=>ms<6e4?'меньше минуты':Math.round(ms/6e4)+' мин';
const checkView=()=>{const c=kc(kid),K=CK[kid],x=K.items[c.i];return`<div class="quiz"><div class="top"><button data-a="kpause">Пауза</button><div class="bar"><i style="width:${c.i/K.items.length*100}%"></i></div><span>${c.i+1} из ${K.items.length}</span></div><p class="tag">${esc(S[x.s])}</p>${x.s=='R'?`<div class="txt">${K.text.map(p=>`<p>${esc(p)}</p>`).join('')}</div>`:''}${qh(x.q)}<div class="opts">${c.o[c.i].map(i=>`<button class="opt" data-a="kans" data-k="${i}">${esc(x.o[i])}<span></span></button>`).join('')}</div><button class="dk" data-a="kans" data-k="-1">Еще не знаю</button></div>`};
const kTable=()=>{const a=kc('K1'),b=kdone('K2')?kc('K2'):null,A=kSum(a,'K1'),B=b&&kSum(b,'K2');return`<div class="scroll"><table><thead><tr><th>Предмет</th>${b?'<th>Было</th><th>Стало</th>':'<th>Верно</th><th>Ошибки</th><th>Не знаю</th>'}<th>Время</th></tr></thead><tbody>${Object.keys(A).map(s=>`<tr><td>${S[s]}</td>${b?`<td>${A[s].ok} из ${A[s].n}</td><td><b>${B[s].ok} из ${B[s].n}</b></td><td>${kMin(A[s].ms)} и ${kMin(B[s].ms)}</td>`:`<td><b>${A[s].ok} из ${A[s].n}</b></td><td>${A[s].bad}</td><td>${A[s].dk}</td><td>${kMin(A[s].ms)}</td>`}</tr>`).join('')}</tbody></table></div>`};
const checkRes=()=>{const two=kdone('K2'),a=kTot(kc('K1'),'K1'),b=two&&kTot(kc('K2'),'K2');return`<div class="quiz"><h1>${two?`Было ${a.ok}, стало ${b.ok} из ${b.n}`:`Точка старта: ${a.ok} из ${a.n}`}</h1><p style="margin:12px 0 18px">${two?(b.ok>a.ok?'Месяц занятий дал результат. Продолжай.':'Пока без роста. Посмотрим, что мешает, и поменяем подход.'):`Это не оценка. Дальше начинаются уроки, а ${dstr(k2day())} пройдешь похожую проверку и увидишь, насколько вырос.`}</p>${kTable()}${two?'':'<p class="note" style="margin-top:14px">Верные ответы сейчас не показываем, чтобы вторая проверка была честной.</p>'}<button class="go" data-a="home2">${two?'На главную':'Понятно'}</button></div>`};
const checkCard=()=>{if(!kdone('K1')||!CK.K1)return'';const n=k2day()-day(),two=kdone('K2');return`<section class="sec"><div class="w exw"><div><h2>${two?'Проверка через месяц пройдена':n>0?`До второй проверки ${dd(n)}`:'Пора пройти вторую проверку'}</h2><p>${two?`Было ${kTot(kc('K1'),'K1').ok}, стало ${kTot(kc('K2'),'K2').ok} из 30.`:`На старте ты решил ${kTot(kc('K1'),'K1').ok} из 30. ${n>0?`${dstr(k2day())} сравним.`:'Тогда увидишь, насколько вырос.'}`}</p></div>${canK2()&&!CK.K2?'':`<button class="alt" data-a="${canK2()?'kgo':'kres'}" data-k="K2">${canK2()?'Начать':'Результат'}</button>`}</div></section>`};
const PICS={era:['До н. э. и н. э.: шкала и игра','H'],frac:['Дроби на пицце','M'],ctg:['Котангенс: солнце и тень','M'],pow:['Степени и корни','M'],bit:['Бит и байт','I']};
// До стартовой проверки не показываем: в уроках есть подсказки к ней
const picOk=x=>!((x=='pow'||x=='bit')&&needK1());
// Урок с картинкой один раз перед заданиями предмета
const LP={H:['era',()=>1],I:['bit',d=>d[2]=='Измерение информации'],M:['pow',d=>d[2]=='Степени']};
const lesPic=()=>{const s=st.ses,c=s&&s.queue[0],d=c&&c.id&&by[c.id],l=d&&LP[d[1]];if(view!='quiz'||!l||s.ld==null||s.ph!='ask'||(st.it||{})[l[0]]||!picOk(l[0])||!s.queue.some(x=>x.id&&by[x.id][1]==d[1]&&l[1](by[x.id])))return;openPic(l[0],'quiz')};
document.addEventListener('click',lesPic);
let pk=null,pback='home',pnext=null;
const openPic=(x,back,next)=>{pk=x;pback=back;pnext=next??null;view='pic';draw();PIC.open(document.getElementById('dm'),x);scrollTo(0,0)};
const picView=()=>`<div class="quiz dm"><div class="top"><button data-a="pback">Назад</button></div><div id="dm"></div><button class="go" data-a="pdone">${pnext!=null?'Понятно, начать урок':pback=='quiz'?'К заданиям':'Готово'}</button></div>`;
const picBtns=s=>{const l=Object.keys(PICS).filter(x=>PICS[x][1]==s&&picOk(x));return l.length?`<div class="tabs pcs">${l.map(x=>`<button data-a="pic" data-k="${x}">${PICS[x][0]}</button>`).join('')}</div>`:''};
// Год верного ответа для шкалы: только точные даты
const yearOf=c=>{const m=c.id&&c.id[0]=='H'&&String(c.o[0]).match(/^(?:\d{1,2} )?(?:[а-я]+ )?(\d{3,4})(?:[–/]\d+)* гг?\.( до н\. э\.)?/);return m?(m[2]?-m[1]:+m[1]):null};
const picHelp=(s,c)=>{const y=yearOf(c),t=c.id&&by[c.id]?by[c.id][2]:c.g&&c.g[0]==4?'Проценты':'',x=c.id&&c.id[0]=='H'?'era':t=='Тригонометрия'?'ctg':/^(Проценты|Вероятность|Пропорции)$/.test(t)?'frac':/^(Степени|Радикалы)$/.test(t)&&picOk('pow')?'pow':t=='Измерение информации'&&picOk('bit')?'bit':null;
 return(y!=null?s.sc?`<div class="hlp dm">${PIC.scale(y)}<p>${esc(c.o[0])}${y<0?' Это до нашей эры.':' Это наша эра.'}</p></div>`:'<button class="hb" data-a="sc">Показать на шкале времени</button>':'')+(x?`<button class="lnk" data-a="pic" data-k="${x}">${x=='era'?'Не понимаешь даты? Урок и игра':'Урок с картинкой: '+PICS[x][0].toLowerCase()}</button>`:'')};
// ===== Не понял: объяснение с другой стороны и проверка на похожей задаче =====
// st.hp[id]: ok true проверка решена, null пропущена, false ошибка; v номер следующей проверки, чтобы они чередовались
const helpOf=c=>{const h=c.id&&by[c.id]&&by[c.id][10];if(h)return h;const al=algoOf(c);return al&&al.length?{al}:null};
const hpOf=c=>c.id&&(st.hp||{})[c.id];
const due2=h=>!!h&&(h.ok===null||h.ok===false&&h.t<day());
const waits=id=>due2((st.hp||{})[id]);
const holds=id=>{const h=(st.hp||{})[id];return!!h&&h.ok!==true};
const REP=['Ответ неверный','Вопрос непонятный','Ошибка в тексте'];
const helpHtml=(s,c)=>{const h=helpOf(c),p=hpOf(c),url=VIDEO[c.v];let o='';if(h){const n=s.hl||0,A=h.a||[null];
 if(n)o+=`<div class="hlp"><b>${h.a?['Проще','Представь','По шагам'][n-1]:'По шагам'}</b>${h.a?`<p>${esc(h.a[n-1])}</p>`:`<ol>${h.al.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>`}</div>`;
 if(n<A.length)o+=`<button class="hb" data-a="hm">${n?'Все еще не понял':'Не понял'}</button>`;
 else if(h.a&&!url)o+='<p class="note">Если все равно непонятно, запиши вопрос и спроси взрослого. Задание вернется.</p>';
 if(h.t&&(due2(p)||s.ck!=null)){if(!s.co){s.ci=(p.v||0)%h.t.length;s.co=mix([0,1,2,3])}const d=s.ck!=null,t=h.t[s.ci];
  o+=`<div class="hlp chk"><b>Проверь себя</b><p>${esc(t[0])}</p>${s.co.map(i=>`<button class="opt ${d?i==0?'ok':i==s.ck?'bad':'off':''}" data-a="ck" data-k="${i}" ${d?'disabled':''}>${esc(t[1][i])}<span>${d&&i==0?'Верно':d&&i==s.ck?'Неверно':''}</span></button>`).join('')}${d?`<p role="status">${s.ck==0?'Теперь понятно!':'Пока не вышло. Завтра дадим другую похожую задачу.'} ${esc(t[2])}</p>`:'<p class="note">Одна попытка. Если пропустишь, проверка вернется.</p>'}</div>`}}
 o+=picHelp(s,c);
 if(c.id)o+=s.rp==2?'<p class="note" role="status">Спасибо, передали на проверку.</p>':s.rp==3?'<p class="note" role="status">Не отправилось. Проверь интернет и попробуй позже.</p>':s.rp==1?`<div class="tabs rp">${REP.map((x,i)=>`<button data-a="rep" data-k="${i}">${x}</button>`).join('')}</div>`:'<button class="lnk" data-a="rp">Сообщить об ошибке в задании</button>';
 return o};
const helpClick=async(a,k)=>{const s=st.ses,c=s&&s.queue[0];if(!c||!['good','learn','fixed'].includes(s.ph))return;const y=scrollY,again=()=>{draw();scrollTo(0,y)};
 if(a=='hm'){const h=helpOf(c),p=hpOf(c);s.hl=Math.min((s.hl||0)+1,h.a?h.a.length:1);
  // Проверку, решенную сегодня, повторное чтение объяснений не стирает
  if(h.t&&s.ck==null&&!(p&&(p.ok!==true||p.t==day())))(st.hp||(st.hp={}))[c.id]={ok:null,t:day(),v:p?p.v||0:0};save();again()}
 else if(a=='ck'){if(s.ck!=null)return;s.ck=+k;st.hp[c.id]={ok:s.ck==0,t:day(),v:s.ci+1};if(s.ck)mark(c.as||c.id,false);save();again()}
 else if(a=='rp'){s.rp=1;again()}
 else{const{error}=await sb.from('reports').insert({question_id:c.id,note:REP[+k]});s.rp=error?3:2;if(st.ses==s&&s.queue[0]==c&&view=='quiz')again()}};
// ===== PDF для заучивания =====
// Алгоритмы к формулам с трех сторон и к задачам экзамена, порядок как в F и G
const FAL=[['Неизвестное слагаемое = сумма − известное слагаемое.','Если ищешь сумму, сложи.','Проверь: слагаемые вместе дают P.'],['Выпиши, что известно: S, v, t.','Выбери формулу: S = v · t, v = S : t, t = S : v.','Подставь числа и проверь единицы.'],['Площадь: S = a · b.','Неизвестная сторона = площадь : известная сторона.','Проверь: перемножь стороны.'],['Периметр: P = 2(a + b).','Если ищешь сторону, раздели P на 2 и вычти известную сторону.','Проверь: сложи все четыре стороны.'],['Часть = целое · p : 100.','Целое = часть : p · 100.','Процент = часть : целое · 100.'],['Гипотенуза: c² = a² + b².','Катет: a² = c² − b².','Извлеки корень из результата.'],['Формула: aₙ = a₁ + (n − 1)d.','Чтобы найти a₁, вычти (n − 1)d из aₙ.','Чтобы найти d, раздели aₙ − a₁ на n − 1.'],['Перепиши логарифм как степень: основание в степени c дает b.','Найди то, чего не хватает: степень, число или основание.','Проверь возведением в степень.'],['Объем: I = K · i.','Символов: K = I : i.','Бит на символ: i = I : K.']];
const GAL=[['Представь число справа как степень с тем же основанием.','Приравняй показатели.','Реши простое уравнение.'],['Возведи обе части в квадрат.','Реши получившееся уравнение.','Обязательно проверь корень подстановкой.'],['Перепиши логарифм как степень: выражение = основание в степени b.','Реши уравнение.','Проверь, что под логарифмом положительное число.'],['Возьми производную каждого слагаемого.','Подставь число вместо x.','Посчитай.'],['Найди последний член: aₙ = a₁ + (n − 1)d.','Сумма: S = (a₁ + aₙ) · n : 2.'],['Сложи или вычти уравнения, чтобы одна буква пропала.','Найди оставшуюся букву.','Проверь подстановкой.'],['Найди корни: где каждая скобка равна 0.','Если знак <, решение лежит между корнями.','Посчитай целые числа, концы не бери.'],['Формула: S = b₁(qⁿ − 1) : (q − 1).','Сначала посчитай qⁿ.','Подставь и посчитай.']];
let libs=null;
const lib=u=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>{s.remove();no(Error(u))};document.head.append(s)});
const pdfLibs=()=>libs||(libs=lib('pdfmake.min.js').then(()=>lib('pdf-fonts.js')).catch(e=>{libs=null;throw e}));
const algoOf=c=>c.al||(c.g?FAL[c.g[0]]:null);
const entry=(c,r)=>({q:c.q,a:c.o[0],e:c.e,al:algoOf(c),tag:c.tag,tx:c.tx,r});
// Экзаменационное задание в тот же вид
const seenEx=(E,i)=>!E.o||!!E.o[i]||E.A[i]!=null;
const exEntry=(x,a)=>({q:x.k=='p'?x.rows.map((r,i)=>`${i+1}) ${r}`).join('\n'):x.q,a:right(x),e:x.e,al:x.al,tag:(EX.find(z=>z[0]==x.s)||[])[1]||'',tx:x.tx,cx:x.x?[x.x,x.pre,x.tb&&x.tb.map(r=>r.join('   ')).join('\n')].filter(Boolean):null,r:pts(x,a)==maxp(x)?'ok':a==null?'dk':'bad'});
const pdfDoc=(name,src)=>{const list=JSON.parse(JSON.stringify(src)),G='#1b5e36',out=[],todo=list.filter(x=>x.r!='ok'),ok=list.filter(x=>x.r=='ok');let n=0;
 const part=(h,l)=>{if(!l.length)return;out.push({text:h,fontSize:15,bold:true,color:G,margin:[0,14,0,8]});let ctx=null;
  l.forEach(x=>{const k=x.tx!=null?'t'+x.tx:x.cx?x.cx.join('|'):null;if(k&&k!=ctx)out.push({table:{widths:['*'],body:[[{stack:(x.tx!=null?T[x.tx]||[]:x.cx).map(t=>({text:t,margin:[0,0,0,4],preserveLeadingSpaces:true})),fillColor:'#eef6ec',margin:[6,6,6,2]}]]},layout:'noBorders',margin:[0,4,0,8]});ctx=k;
   out.push({unbreakable:true,margin:[0,0,0,12],stack:[{text:x.tag,fontSize:8.5,color:'#5b6f60'},{text:`${++n}. ${x.q.split('\n')[0]}`,bold:true,margin:[0,1,0,4]},...(x.q.includes('\n')?[{text:plain(x.q.slice(x.q.indexOf('\n')+1)),font:x.q.startsWith('1) ')||x.q.includes('\n#')?'DejaVu':'Mono',fontSize:9.5,preserveLeadingSpaces:true,margin:[8,0,0,6]}]:[]),
    {table:{widths:['*'],body:[[{text:'Ответ: '+x.a,bold:true,color:'#0b3d1f',fillColor:'#c9f2d5',margin:[6,4,6,4]}]]},layout:'noBorders'},
    ...(x.al?[{text:'Алгоритм решения',bold:true,fontSize:10,color:G,margin:[0,6,0,2]},{ol:x.al,margin:[4,0,0,0]},{text:'Этот пример: '+x.e,margin:[0,4,0,0]}]:x.e?[{text:x.e,margin:[0,4,0,0]}]:[])]})})};
 part('Сначала выучи это: ошибки и «Не знаю»',todo);part(todo.length?'Повтори: здесь ответил верно':'Повтори: все верно с первого раза',ok);
 return{info:{title:'ENT Malik: '+name},pageSize:'A4',pageMargins:[42,44,42,46],defaultStyle:{font:'DejaVu',fontSize:11,lineHeight:1.2},
  footer:(p,c)=>({text:`ENT Malik, страница ${p} из ${c}`,alignment:'center',fontSize:8.5,color:'#5b6f60',margin:[0,16,0,0]}),
  content:[{text:name,fontSize:20,bold:true,color:G},{text:`${ru(iso(new Date))}. Заданий: ${list.length}, выучить: ${todo.length}. Закрой ответ рукой, вспомни его вслух и только потом проверь.`,color:'#5b6f60',margin:[0,4,0,0]},...out]}};
const pdfBox=()=>`<div class="pdfb"><button class="go" data-a="pdf">Скачать PDF для заучивания</button><p id="pdfm" role="status">Вопросы, правильные ответы и алгоритмы решения. Сначала то, где ошибся.</p></div>`;
const makePdf=async(b,past)=>{const m=document.getElementById(past?'pastm':'pdfm'),ex=view=='res',s=st.ses,lp=past&&lastPast(),list=past?(lp?lp.L.map(pastEntry).filter(Boolean):[]):ex?st.last.L.map((x,i)=>seenEx(st.last,i)&&exEntry(x,st.last.A[i])).filter(Boolean):(s&&s.log)||[];
 if(!list.length)return;b.disabled=true;m.textContent='Готовлю файл...';
 try{await pdfLibs();const name=past?'Тест за '+lp.label:ex?'Пробный ЕНТ: разбор':s.name=='day'?'Занятие дня':s.re?'Повтор теста':s.name=='f'?'Формула с трех сторон':s.name;
  const blob=await new Promise((ok,no)=>{try{pdfMake.createPdf(pdfDoc(name,list)).getBlob(ok)}catch(e){no(e)}});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`ENT ${name.replace(/[^\p{L}\d. ]/gu,'')} ${iso(new Date)}.pdf`;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),6e4);m.textContent='Файл сохранен в загрузки.'}
 catch(e){m.textContent='Не получилось сделать файл. Проверь интернет и нажми еще раз.'}b.disabled=false};
const STEPS=[['Нажми «Начать урок»','Кнопка есть напротив каждого дня. Темы выбирать не нужно: программа сама дает следующую. Пропустил день, нажми «Догнать урок».'],['Иди от легкого к сложному','Сначала повторение, потом до 4 новых заданий на предмет, в конце сложные с решением. Урок может быть коротким, это нормально: лучше понять и запомнить. Возьми черновик. Устал, нажми «Пауза», место сохранится.'],['Следи за счетчиком','Укажи класс и окно ЕНТ. Сайт посчитает дни до экзамена.'],['Подстрой под себя','В блоке «Изменить предметы и нагрузку» можно поменять предметы или взять по 10 заданий, если день загружен.'],['Отвечай сам','Правильный ответ загорится зеленым, неправильный красным. Под вопросом появится объяснение.'],['Не знаешь? Нажми «Не знаю»','Это честно. Правильный ответ загорится, прочитай его и запомни.'],['Не проходил в школе? Скажи честно','Кнопка «Еще не проходили» есть в математике и информатике. Тема уйдет на 30 дней, ошибки не будет. Если просто забыл, жми «Не знаю».'],['Не понял? Нажми «Не понял»','Объясним проще, до трех раз по-разному. Потом реши похожую задачу и проверь себя.'],['Ошибся? Выучи','Вопрос сразу повторится, потом вернется еще два раза и снова на следующий день.'],['Скачай PDF и выучи','После занятия там все вопросы, ответы и алгоритмы решения. Сначала то, где ошибся.'],['Завтра закрепи','Пройди «Вчерашний тест». В сложных задачах будут другие числа, поэтому учи способ решения, а не ответ.'],['Следи за темами','Красная: учи. Желтая: почти готово. Зеленая: усвоена. Нажми на тему, чтобы потренировать ее отдельно.'],['Раз в месяц сдай пробный ЕНТ','120 заданий на время, как на экзамене. Сразу после покажем баллы и разбор ошибок.']];
const steps=()=>`<ol class="steps">${STEPS.map(x=>`<li><b>${x[0]}</b><span>${x[1]}</span></li>`).join('')}</ol>`;
const pledge=()=>`<section class="hero gate wide">${hills}<div class="w"><div class="msg form"><h1>Не списывай и не обманывай себя</h1><p>Лучше честно проходи и учи. Угаданный ответ на экзамене не поможет, а выученный поможет.</p><details ${st.gd?'':'open'}><summary>Как заниматься: ${STEPS.length} шагов</summary>${steps()}</details><button class="go" data-a="honest">Начну честно</button></div></div></section>`;
const guide=()=>`<div class="quiz"><div class="top"><button data-a="home2">Назад</button></div><h1>Как заниматься</h1>${steps()}<button class="go" data-a="home2">Понятно</button></div>`;
// ===== План на неделю: st.week[0] понедельник =====
const DAYS=['Понедельник','Вторник','Среда','Четверг','Пятница','Суббота','Воскресенье'],WEEK=[['M','I','H'],['M','L','R'],['I','H','M'],['I','L','R'],['M','I','H'],[],[]],SH={H:'История',I:'Информ.',M:'Матем.',L:'Мат. гр.',R:'Чтение'};
const week=()=>st.week&&st.week.length==7?st.week:WEEK;
const today=()=>[...new Set(week()[(new Date().getDay()+6)%7])].filter(k=>S[k]);
// ===== Уроки: программа сама ведет по темам, ученик ничего не выбирает =====
// Блоки в школьном порядке. Новое берем из текущего блока, повторение из пройденных
const PATH={M:[['Степени и корни','Степени','Радикалы','Степени и радикалы'],['Уравнения','Формулы сокращенного умножения','Линейные уравнения','Квадратные уравнения','Системы уравнений','Уравнения и системы'],['Неравенства и функции','Неравенства','Функции'],['Прогрессии','Прогрессии'],['Планиметрия и векторы','Планиметрия','Векторы'],['Тригонометрия','Тригонометрия'],['Производная и интеграл','Производные','Производная и интеграл'],['Стереометрия','Стереометрия'],['Логарифмы и показательные уравнения','Логарифмы','Показательные и логарифмы']],
I:[['Информация и ее измерение','Информация и технологии','Измерение информации'],['Системы счисления','Системы счисления'],['Логика','Логика'],['Устройство компьютера','Устройства'],['Основы программирования','Программирование','Python: циклы и условия'],['Python: строки, списки, функции','Python: строки и списки','Python: функции и рекурсия'],['Алгоритмы и графы','Графы и алгоритмы'],['Excel и базы данных','Excel','Базы данных'],['Сети, веб и безопасность','Сети и веб','Веб: HTML, CSS, JavaScript','Безопасность','Искусственный интеллект']],
L:[['Проценты и пропорции','Проценты','Пропорции'],['Таблицы и диаграммы','Таблицы','Диаграммы'],['Среднее, медиана, статистика','Среднее','Медиана','Статистика'],['Движение и единицы','Движение','Единицы'],['Комбинаторика и вероятность','Комбинаторика','Вероятность'],['Множества и последовательности','Множества','Последовательности'],['Геометрия','Геометрия']]};
// Доли уровней: легкие, средние, сложные
const MIX={M:[.3,.3,.4],I:[.4,.35,.25],L:[.4,.4,.2],H:[1,0,0]};
const unit=d=>{const p=PATH[d[1]];if(!p)return 0;const i=p.findIndex(u=>u.indexOf(d[2],1)>0);return i<0?99:i};
const size=()=>st.sz==10?10:20;
// Когда тему проходят в школе: 10.5 вторая половина 10 класса, 11 одиннадцатый. Чего здесь нет, открыто сразу
const GATE={tri:[10,'Тригонометрия'],der:[10.5,'Производная'],spa:[10.5,'Векторы и расстояния в пространстве'],int:[11,'Интеграл'],irr:[11,'Уравнения с корнями'],log:[11,'Логарифмы и показательные уравнения'],vol:[11,'Конус, шар, цилиндр, пирамида']};
const mx=(d,a,b)=>/^MX/.test(d[0])&&+d[0].slice(2)>=a&&+d[0].slice(2)<=b;
const gate=d=>d[1]!='M'?null:/огарифм/.test(d[2])?'log':mx(d,19,21)?'irr':mx(d,40,45)?'int':/^Произв/.test(d[2])?'der':mx(d,52,57)?'tri':mx(d,82,84)||mx(d,97,99)?'spa':mx(d,85,96)||d[0]=='M030'?'vol':null;
const stage=()=>{const c=cls();if(c==null)return 10;const n=new Date,m=n.getMonth(),dt=n.getDate();if(c>=11)return 11;if(c<10)return 9;
 // Январское ЕНТ идет раньше, чем в школе доходят до логарифмов, поэтому темы 11 класса открываются с июня перед ним
 return m>=5&&m<8?11:m<5&&(m>0||dt>10)?10.5:10};
const gopen=g=>!g||(st.op||{})[g]||stage()>=GATE[g][0];
const tkey=d=>gate(d)||d[1]+'/'+d[2];
const later=d=>((st.no||{})[tkey(d)]||0)>day();
const avail=d=>gopen(gate(d))&&!later(d);
const kname=k=>GATE[k]?GATE[k][1]:k.slice(2);
const locks=()=>Object.keys(GATE).filter(g=>!gopen(g)&&D.some(d=>gate(d)==g));
const offs=()=>Object.keys(st.no||{}).filter(k=>st.no[k]>day());
const gwhen=g=>GATE[g][0]==11?'с июня перед 11 классом':GATE[g][0]==10?'в 10 классе':cls()<10?'в 10 классе':'с 11 января';
const gateBox=()=>{const l=locks(),o=offs();return l.length||o.length?`<details class="pl gt"><summary>Темы на потом: ${l.length+o.length}</summary>${l.length?`<p style="margin:10px 0">Это математика, которую в школе еще не проходили. Она откроется сама. Хочешь раньше, нажми кнопку.</p>${l.map(g=>`<div class="ld"><div><b>${GATE[g][1]}</b><span>Откроется ${gwhen(g)}</span></div><button class="alt" data-a="early" data-k="${g}">Хочу пройти заранее</button></div>`).join('')}`:''}${o.length?`<p style="margin:14px 0 10px">Ты отметил «Еще не проходили».</p>${o.map(k=>`<div class="ld"><div><b>${esc(kname(k))}</b><span>Вернется ${dstr(st.no[k])}</span></div><button class="alt" data-a="back" data-k="${esc(k)}">Уже прошли</button></div>`).join('')}`:''}</details>`:''};
// Кнопка «Еще не проходили»: откладывает тему на 30 дней, ошибку не пишет, вместо нее дает другие задания
const notYet=()=>{const s=st.ses,c=s.queue[0],d=c.id&&by[c.id];if(s.ph!='ask'||!d||c.need)return;const k=tkey(d);(st.no||(st.no={}))[k]=day()+30;
 const keep=s.queue.filter(x=>!x.id||x.need||tkey(by[x.id])!=k),n=s.queue.length-keep.length,was=new Set([...keep.map(x=>x.id),...(s.ids||[])]);
 const add=lessonOf(d[1],size()).concat(lessonOf(d[1],60)).filter((x,i,a)=>!was.has(x)&&a.indexOf(x)==i).slice(0,n);add.splice(0,add.length,...lesCards(add));
 const p=keep.findIndex(x=>!x.id||by[x.id][1]!=d[1]);keep.splice(p<0?keep.length:p,0,...add);s.queue=keep;s.total+=add.length-n;(s.pn||(s.pn=[])).push(kname(k));deal();save();draw();scrollTo(0,0)};
const isNew=d=>open(d)&&avail(d)&&!st.q[d[0]];
// Текущий блок: первый по школьному порядку, где остались новые задания
const curUnit=s=>{const l=D.filter(d=>d[1]==s&&isNew(d)).map(unit);return l.length?Math.min(...l):-1};
const theme=s=>{if(s=='R'||s=='H'){const d=D.find(x=>x[1]==s&&isNew(x));return d?d[2]:'повторение'}const u=curUnit(s);return u<0?'повторение':(PATH[s][u]||['разные темы'])[0]};
const byDue=a=>mix(a).sort((x,y)=>waits(y[0])-waits(x[0])||(st.q[x[0]]||{s:0}).s-(st.q[y[0]]||{s:0}).s);
// ===== Порядок Г3 с 29.12.2026: сначала повторы, потом не больше 4 новых. Вернуть старый порядок: G3=false, прогресс при этом не меняется =====
const G3=true,NEWMAX=4,SHORT=[7,30];
// Семья: задания одного типа с разными числами. LX сравниваем по тексту: там под одним алгоритмом разные вопросы
// NOFAM: под одним алгоритмом разные вопросы или ответ только 0 и 1, там оставляем полную цепочку
const NOFAM=/^(IP01[3-9]|IP02[0-4]|IX04[6-8]|IX07[6-8]|IX08[89]|IX09[0-3])$/;
const famKey=d=>d[1]=='H'||d[1]=='R'||NOFAM.test(d[0])?null:d[1]+(/^[MI]X/.test(d[0])&&d[8]?d[8]:d[3].toLowerCase().replace(/[−-]?\d+([.,]\d+)?/g,'#'));
let FM=null,FN=0;const famOf=id=>{if(!FM||FN!=D.length){FM={};FN=D.length;D.forEach(d=>{const k=famKey(d);if(k)(FM[k]||(FM[k]=[])).push(d[0])})}const k=by[id]&&famKey(by[id]);return k?FM[k]:[]};
// Повтор на короткой цепочке: другое задание того же типа. Срок ведем по исходному номеру
const lesCard=(id,used)=>{const r=st.q[id];if(!G3||!r||!r.c||r.due>day()||waits(id))return card(id);const f=famOf(id),i=f.indexOf(r.w||id);for(let j=1;j<f.length;j++){const x=f[(i+j)%f.length];if(x!=id&&!used.has(x)&&open(by[x])&&avail(by[x])){used.add(x);return{...card(x),as:id}}}return card(id)};
const lesCards=ids=>{const used=new Set(ids);return ids.map(i=>lesCard(i,used))};
const lessonG3=(s,n)=>{const t=day(),all=D.filter(d=>d[1]==s&&open(d)&&avail(d)),q=d=>st.q[d[0]],lv=d=>d[9]||'A',
 due=mix(all.filter(d=>waits(d[0])||q(d)&&q(d).due<=t)).sort((a,b)=>waits(b[0])-waits(a[0])||(q(a)||{s:0}).s-(q(b)||{s:0}).s||(q(a)||{due:0}).due-(q(b)||{due:0}).due).slice(0,n),
 fresh=all.filter(d=>isNew(d)&&!waits(d[0])),k=Math.min(NEWMAX,n-due.length),out=[];
 if(s=='R'){if(k>0)for(const x of[...new Set(fresh.map(d=>d[6]))]){const g=fresh.filter(d=>d[6]==x);
   // Текст не делим: если первый же текст на 5 вопросов, берем его целиком
   if(out.length+g.length<=k||!out.length&&g.length<=n-due.length)out.push(...g);else break}
  const o=[...due,...out];return(o.length?o:near2(all)).map(d=>d[0]).sort()}
 // Новые: текущий блок школьного порядка, от каждого уровня понемногу, по одному заданию каждого типа
 const seen=d=>famOf(d[0]).some(i=>st.q[i])?1:0,ord=fresh.map((d,j)=>[d,unit(d),seen(d),j]).sort((a,b)=>a[1]-b[1]||a[2]-b[2]||a[3]-b[3]),cu=ord.length?ord[0][1]:0,fam=new Set(),
 add=(l,m,one)=>{for(const[d]of l){if(m<=0||out.length>=k)break;const f=famKey(d)||d[0];if(out.includes(d)||one&&fam.has(f))continue;out.push(d);fam.add(f);m--}},
 c=MIX[s].map(x=>Math.round(x*k));c[0]+=k-c[0]-c[1]-c[2];
 if(k>0){['A','B','C'].forEach((L,i)=>add(ord.filter(x=>x[1]==cu&&lv(x[0])==L),c[i],1));add(ord.filter(x=>x[1]==cu),k,1);add(ord,k,1);add(ord,k)}
 const o=[...due,...out],z=o.length?o:near2(all);return['A','B','C'].flatMap(L=>z.filter(d=>lv(d)==L)).map(d=>d[0])};
// Ничего не подошло по сроку и новых нет: четыре ближайших повтора, срок они не сдвигают
const near2=all=>all.filter(d=>st.q[d[0]]).sort((a,b)=>st.q[a[0]].due-st.q[b[0]].due).slice(0,4);
const lessonOf=(s,n)=>G3?lessonG3(s,n):lessonOld(s,n);
// Журнал Г3 по неделям: [повторов через 7 дней, из них верно, новых, с другими числами, из них верно, минут*60]
const wkOf=t=>t-(t+3)%7;
const g3log=(sb,i,v)=>{if(!st.g3)return;const w=st.g3.w||(st.g3.w={}),k=wkOf(day()),x=w[k]||(w[k]={}),a=x[sb]||(x[sb]=[0,0,0,0,0,0]);a[i]+=v};
const g3mark=(c,ok)=>{const id=c.as||c.id,r=st.q[id],sb=by[id][1];if(st.ses&&st.ses.ld!=null&&st.g3){if(!r)g3log(sb,2,1);else if(r.due<=day()){if(r.g==7){g3log(sb,0,1);if(ok)g3log(sb,1,1)}if(c.as){g3log(sb,3,1);if(ok)g3log(sb,4,1)}}}if(c.as&&r)r.w=c.id;mark(id,ok)};
const late=(q,n)=>Object.entries(q).filter(([i,r])=>by[i]&&day()-r.due>n).length;
const lessonOld=(s,n)=>{const t=day(),all=D.filter(d=>d[1]==s&&open(d)&&avail(d)),due=byDue(all.filter(d=>waits(d[0])||st.q[d[0]]&&st.q[d[0]].due<=t));
 if(s=='R'){const o=due.slice(0,Math.round(n*.4)),nw=all.filter(d=>isNew(d)&&!o.includes(d));let i=0;while(o.length<n&&i<nw.length){const k=nw[i][6];while(i<nw.length&&nw[i][6]==k)o.push(nw[i++])}
  [...due,...mix(all)].forEach(d=>{if(o.length<n&&!o.includes(d))o.push(d)});return o.map(d=>d[0]).sort()}
 const cu=curUnit(s),near=d=>{const u=unit(d);return u==cu?0:u<cu?1:2+u},out=[],used={},lv=d=>d[9]||'A',
 take=(a,k,cap)=>{let m=0;for(const d of a){if(m>=k)break;if(out.includes(d))continue;if(cap&&lv(d)!='A'&&(used[d[8]]||0)>=2)continue;out.push(d);used[d[8]]=(used[d[8]]||0)+1;m++}return m};
 const q=MIX[s].map(x=>Math.round(x*n));q[0]+=n-q[0]-q[1]-q[2];
 ['A','B','C'].forEach((L,i)=>{const mine=all.filter(d=>lv(d)==L),nw=mine.filter(isNew).filter(d=>!waits(d[0])).map((d,j)=>[d,near(d),j]).sort((x,y)=>x[1]-y[1]||x[2]-y[2]).map(x=>x[0]),du=due.filter(d=>lv(d)==L);
  let k=q[i];k-=take(du,Math.round(k*.4));k-=take(nw,k,1);k-=take(nw,k);k-=take(du,k);
  // Сложных новых и повторов не хватило: берем пройденные сложные раньше срока, и только потом легче
  if(k>0)k-=take(mix(mine),k);});
 for(const L of['B','C','A'])take(all.filter(d=>lv(d)==L).sort((a,b)=>isNew(b)-isNew(a)),n-out.length);
 return[...out.filter(d=>lv(d)=='A'),...out.filter(d=>lv(d)=='B'),...out.filter(d=>lv(d)=='C')].map(d=>d[0])};
const mins=ids=>{const m=ids.reduce((a,i)=>a+({B:2,C:4}[by[i][9]]||(by[i][1]=='R'?1:.7)),0);return Math.max(5,Math.round(m/5)*5)};
const monday=()=>day()-(new Date().getDay()+6)%7;
const subj=i=>[...new Set(week()[i])].filter(k=>S[k]);
const les=k=>(st.les||{})[k];
const going=()=>st.ses&&st.ses.queue.length&&st.ses.ld!=null?st.ses.ld:null;
// Следующий урок: пропущенный на этой неделе, сегодняшний, потом ближайший
const nextDay=()=>{const m=monday(),t=day();for(let i=0;i<7;i++)if(subj(i).length&&!les(m+i)&&(m+i>=t||m+i>=Math.max(st.first??t,(kc('K1')||{}).d||0)))return m+i;return null};
const startLes=k=>{if(!st.gy||kNow()=='K1')return scrollTo(0,0);const i=k-monday();if(i<0||i>6)return;const p=subj(i);if(!p.length)return;view='quiz';if(!st.g3)st.g3={d:day(),b:{q:Object.keys(st.q).length,late:late(st.q,7)},w:{}};start(lesCards(p.flatMap(s=>lessonOf(s,size()))),'day');st.ses.ld=k;st.ses.sb=p;st.ses.ids=st.ses.queue.map(x=>x.id);st.ses.sz=size();save()};
const endLes=s=>{if(s.ld==null||s.lf)return;s.lf=1;(st.les||(st.les={}))[s.ld]={ok:s.log?s.log.filter(x=>x.r=='ok').length:0,n:s.log?s.log.length:s.total,d:day(),s:s.sb||[],z:s.sz||20};save()};
const lesBtn=k=>{const t=day(),x=les(k),g=going();if(x)return`<span class="dn">${x.k?'Проверка':'Пройден'}: ${x.ok} из ${x.n}</span>`;if(g==k)return`<button class="go" data-a="resume">Продолжить</button>`;
 return`<button class="${k==t?'go':'alt'}" data-a="les" data-k="${k}" ${g!=null||!st.gy||kNow()=='K1'?'disabled':''}>${k==t?'Начать урок':k<t?'Догнать урок':'Пройти заранее'}</button>`};
// ===== Счетчик до ЕНТ, прогноз и баланс предметов =====
// Окна по Правилам проведения ЕНТ: январь и март для платного, основное для гранта. Точные дни НЦТ объявляет каждый год
const WIN={jan:['Январское ЕНТ',0,10,'с 10 января','для платного'],mar:['Мартовское ЕНТ',2,1,'с 1 марта','для платного'],sum:['Основное ЕНТ',4,10,'с 10 мая','грант и платное']};
const PTS={M:50,I:50,H:20,R:10,L:10},NORM={M:3,I:3,H:2,R:1,L:2};
const pl=(n,a,b,c)=>{const x=n%100,y=n%10;return n+' '+(x>10&&x<20?c:y==1?a:y>1&&y<5?b:c)};
const dd=n=>pl(n,'день','дня','дней'),wks=n=>pl(n,'неделя','недели','недель'),mon=n=>n<30?'меньше месяца':(m=>(m%1?String(m).replace('.',',')+' месяца':pl(m,'месяц','месяца','месяцев')))(Math.round(n/30.4*2)/2);
const winDay=k=>Math.round(Date.UTC(st.gy,WIN[k][1],WIN[k][2])/864e5),dstr=n=>ru(new Date(n*864e5).toISOString());
const gradOf=c=>{const d=new Date;return d.getFullYear()+(d.getMonth()>=7?1:0)+(11-c)};
const cls=()=>st.gy?11-(st.gy-gradOf(11)):null;
// Программа НЦТ для ЕНТ с 2026 года: число тем. LPT: сколько уроков по 20 заданий нужно на тему, это наша оценка
const PROG={M:18,I:13,H:55,R:14,L:10},LPT={M:5,I:5,H:1,R:1,L:2};
const SUBJ=()=>Object.keys(S).filter(s=>per(s));
const per=s=>week().filter((_,i)=>subj(i).includes(s)).length;
const needL=s=>PROG[s]*LPT[s];
const doneL=s=>Object.values(st.les||{}).reduce((a,x)=>a+((x.s||[]).includes(s)?(x.z||20)/20:0),0);
const leftL=s=>Math.max(0,needL(s)-doneL(s));
const rate=s=>per(s)*size()/20;
const came=()=>st.en??st.first??day();
const subjDays=s=>Math.ceil(leftL(s)/rate(s)*7);
// Срок по самому долгому из выбранных предметов
const planDays=()=>{const a=SUBJ();return a.length?Math.max(...a.map(subjDays)):Infinity};
const paceDays=(d,k)=>Math.ceil(SUBJ().reduce((a,s)=>a+leftL(s),0)/(d*k)*7);
// Отставание: сколько уроков по плану прошло с даты входа без занятия
const missed=()=>{const m=monday();let n=0;for(let i=0;i<7;i++){const k=m+i;if(k<day()&&k>=Math.max(came(),(kc('K1')||{}).d||0)&&subj(i).length&&!les(k))n++}return n};
const PACE=[[3,2],[5,3],[6,3]];
const verdict=(fin,left)=>left<=0?['bad','Уже прошло']:fin===Infinity?['bad','План пустой']:fin>left?['bad','Не успеваешь пройти все темы']:fin>left-56?['mid','Впритык']:['good','Успеваешь пройти все темы'];
const bal=()=>{const out=[],used=[];for(const s of Object.keys(S).sort((a,b)=>PTS[b]-PTS[a])){const seen=D.filter(d=>d[1]==s&&st.q[d[0]]&&avail(d)),bad=seen.filter(d=>st.q[d[0]].s==0).length,weak=seen.length>=15&&bad/seen.length>.4,n=per(s),need=NORM[s]+(weak?1:0);if(n>=need)continue;
  const t=(new Date().getDay()+6)%7,ord=[0,1,2,3,4,5,6].map(i=>(t+1+i)%7).filter(i=>!subj(i).includes(s)&&!used.includes(i));let best=null;
  for(const i of ord){const x=subj(i).filter(k=>per(k)>NORM[k]).sort((a,b)=>per(b)-NORM[b]-per(a)+NORM[a]||PTS[a]-PTS[b])[0];if(x&&subj(i).length>1){best=[i,x];break}}
  if(!best){const i=ord.filter(i=>subj(i).length<3).sort((a,b)=>!subj(a).length-!subj(b).length||subj(a).length-subj(b).length)[0];if(i!=null)best=[i,'']}
  if(best)used.push(best[0]);out.push({s,n,need,weak,best})}return out};
const balBox=()=>{const b=bal();return b.map(x=>`<div class="need bl"><p><b>${S[x.s]}: ${x.n?pl(x.n,'раз','раза','раз')+' в неделю, этого мало':'нет в плане'}.</b> Лучше ${pl(x.need,'раз','раза','раз')}: на ЕНТ это ${pl(PTS[x.s],'балл','балла','баллов')} из 140${x.weak?', и в этом предмете много ошибок':''}.${x.best?` ${x.best[1]?`Поставь ${WHEN[x.best[0]]} вместо предмета «${S[x.best[1]]}»: он у тебя ${pl(per(x.best[1]),'раз','раза','раз')}.`:`Добавь ${WHEN[x.best[0]]}.`}`:''}</p>${x.best?`<button data-a="fix" data-k="${x.best[0]}:${x.s}:${x.best[1]}">${x.best[1]?'Заменить':'Добавить'}</button>`:''}</div>`).join('')};
const WHEN=['в понедельник','во вторник','в среду','в четверг','в пятницу','в субботу','в воскресенье'];
const clsBtns=()=>`<div class="tabs">${[9,10,11].map(c=>`<button data-a="cls" data-k="${c}" aria-pressed="${cls()==c}">${c} класс</button>`).join('')}</div>`;
// Цель по баллам: раскладка на 125, чтобы был запас до 120+
const AIM={M:44,I:45,H:18,L:9,R:9};
const aimBox=()=>{const h=st.hist||[],l=h[h.length-1];return`<h3>Цель: больше ${st.goal} баллов из 140</h3><p style="margin-bottom:12px">С запасом на волнение готовимся на 125.</p><div class="scroll sbj"><table><thead><tr><th>Предмет</th><th>Нужно</th><th>Пробный</th></tr></thead><tbody>${Object.keys(AIM).map(s=>`<tr><td>${S[s]}</td><td>${AIM[s]} из ${PTS[s]}</td><td>${l?+l.by[s]||0:'нет'}</td></tr>`).join('')}</tbody></table></div><p class="note">Прогноз баллов появится после пробных ЕНТ. Пока пройдена только часть программы, обещать балл рано.</p>`};
// Прогноз срока скрыт 29.12.2026 по решению Асель: считал уроки, а не усвоенные темы. Вернуть после исправления
const FC=false;
const goalCard=()=>{if(!st.gy||winDay('sum')+60<day())return`<section class="sec goal"><div class="w"><h2>Сколько осталось до ЕНТ?</h2><p style="margin-bottom:14px">Укажи, в каком ты сейчас классе. Посчитаем дни до экзамена.</p>${clsBtns()}</div></section>`;
 const t=day(),k=WIN[st.ek]?st.ek:'jan',x=winDay(k),left=x-t,A=SUBJ(),fin=planDays(),q=D.filter(open),qs=q.filter(d=>st.q[d[0]]).length,v=verdict(fin,left),n=[0,1,2,3,4,5,6].filter(i=>subj(i).length).length,sum=A.reduce((a,s)=>a+per(s),0),T=A.reduce((a,s)=>a+PROG[s],0),need=A.reduce((a,s)=>a+needL(s),0),dn=A.reduce((a,s)=>a+Math.min(needL(s),doneL(s)),0),ms=missed();
 const good=PACE.find(p=>paceDays(...p)<=left-56)||PACE.find(p=>paceDays(...p)<=left),slow=A.length?[...A].sort((a,b)=>subjDays(b)-subjDays(a))[0]:null,rest=A.filter(s=>s!=slow).map(subjDays),faster=slow&&per(slow)<6?Math.max(...rest,Math.ceil(leftL(slow)/((per(slow)+1)*size()/20)*7)):fin;
 const adv=left<=0?'Выбери следующее окно ниже.':fin===Infinity?'Выбери предметы в плане на неделю.':v[0]=='good'?`Останется ${wks(Math.floor((left-fin)/7))} на повторение и пробные ЕНТ. Не сбавляй темп.`:good?`Нужно ускориться: занимайся ${good[0]} дней в неделю по ${good[1]} предмета.`.replace('3 дней','3 дня'):'Даже 6 дней по 3 предмета не хватит на все темы. Начни с математики и информатики, это 100 баллов из 140, и выбери окно позже.';
 return`<section class="sec goal"><div class="w"><h2>До ЕНТ: ${left>0?dd(left):'срок прошел'}</h2>${left>0?`<p class="big">${left>=14?`Это ${wks(Math.floor(left/7))}${left>=30?', или '+mon(left):''}. `:''}Цель: ${WIN[k][0].toLowerCase().replace('ент','ЕНТ')} ${WIN[k][3]} ${st.gy} года.</p>`:''}
 <div class="gb"><div class="gx"><b>${T}</b>${pl(T,'тема','темы','тем').replace(/^\d+ /,'')} по программе ЕНТ</div><div class="gx">${FC?`<b>${dn} из ${need}</b>уроков пройдено`:(z=>`<b>${z}</b>${pl(z,'урок пройден','урока пройдено','уроков пройдено').replace(/^\d+ /,'')}`)(Object.values(st.les||{}).filter(x=>!x.k).length)}</div><div class="gx"><b>${t-came()+1}-й день</b>подготовки, начал ${dstr(came())}</div><div class="gx"><b>${qs} из ${q.length}</b>заданий сайта решал</div></div>
 ${FC?`<div class="vd ${v[0]}"><b>${v[1]}</b><p>${fin===Infinity?'':`На все темы выбранных предметов тебе нужно <b>${dd(fin)}</b>${fin>=14?`: это ${wks(Math.ceil(fin/7))}${fin>=30?', или '+mon(fin):''}`:''}. Закончишь ${dstr(t+fin)}. Твой ритм: ${dd(n)} в неделю, ${pl(sum,'урок','урока','уроков')} по предметам. `}${adv}</p>${ms?`<p style="margin-top:8px"><b>На этой неделе пропущено: ${dd(ms)}.</b> Догони, иначе срок сдвинется.</p>`:''}</div>`:ms&&!needK1()?`<p class="need"><b>На этой неделе пропущено: ${dd(ms)}.</b> Догони, когда сможешь.</p>`:''}
 ${st.goal?aimBox():''}
 ${FC&&size()==10&&fin<Infinity?`<p class="note">Срок посчитан для 10 заданий на предмет. Когда перейдешь на 20, хватит ${dd(Math.max(...A.map(s=>Math.ceil(leftL(s)/per(s)*7))))}.</p>`:''}
 ${FC&&A.length?`<h3>По каждому предмету</h3><div class="scroll sbj"><table><thead><tr><th>Предмет</th><th>Тем</th><th>Осталось уроков</th><th>В неделю</th><th>Закончишь</th></tr></thead><tbody>${[...A].sort((a,b)=>subjDays(b)-subjDays(a)).map(s=>`<tr><td>${S[s]}</td><td>${PROG[s]}</td><td>${String(leftL(s)).replace('.',',')}</td><td>${per(s)}</td><td>через ${dd(subjDays(s))}</td></tr>`).join('')}</tbody></table></div>${slow&&v[0]!='good'&&fin-faster>=7?`<p class="need" style="margin-top:12px">Дольше всего идет ${low(S[slow])}. Поставь ее еще один раз в неделю, и закончишь на ${dd(fin-faster)} раньше.</p>`.replace('чтение. Поставь ее','чтение. Поставь его'):''}`:''}
 ${FC&&fin&&fin<Infinity?`<h3>Сколько займут все темы при разном темпе</h3><div class="pc">${PACE.map(p=>{const z=paceDays(...p),w=verdict(z,left),mx=paceDays(...PACE[0])||1;return`<div><span>${dd(p[0])} в неделю по ${p[1]} предмета</span><b>${dd(z)}</b><small>${wks(Math.ceil(z/7))}, ${mon(z)}</small><i class="${w[0]}" style="width:${Math.max(6,z/mx*100)}%"></i></div>`}).join('')}</div><p class="note">Если ставить чаще те предметы, где осталось больше уроков.</p>`:''}
 <h3>Когда сдаешь</h3>${clsBtns()}<div class="pc win">${Object.keys(WIN).map(w=>{const l=winDay(w)-t,z=verdict(fin,l);return`<button data-a="ek" data-k="${w}" aria-pressed="${w==k}"><b>${WIN[w][0]}</b><span>${WIN[w][3]} ${st.gy}, ${WIN[w][4]}</span><small>${l>0?'осталось '+dd(l)+(FC?'. ':''):'срок прошел'}${FC?z[1]:''}</small></button>`}).join('')}</div>
 ${locks().some(g=>GATE[g][0]==11)?`<p class="need" style="margin-top:18px">${locks().filter(g=>GATE[g][0]==11).map(kname).join(', ')}: это темы 11 класса. К январскому ЕНТ школа может не успеть их пройти, поэтому сайт откроет их уже в июне ${st.gy-1} года.</p>`:''}
 <p class="note">Темы взяты из программ НЦТ для ЕНТ с 2026 года. Задания есть пока не по всем темам, мы их добавляем. Точные дни экзамена проверь на testcenter.kz.</p></div></section>`};
// Через две недели занятий по 10 заданий предлагаем перейти на 20
const grow=()=>{const a=Object.entries(st.les||{}).filter(([,x])=>!x.k).map(([,x])=>x.d);return size()==10&&!st.g20&&a.length>=8&&day()-Math.min(...a)>=14&&(!G3||day()>CHK2)?'<div class="need bl"><p><b>Две недели позади.</b> Если успеваешь разбирать ошибки и не устаешь, переходи на 20 заданий.</p><button data-a="sz" data-k="20">Перейти на 20</button><button data-a="g20">Пока рано</button></div>':''};
const planCard=()=>{const m=monday(),t=day()-m,g=going();return`<section class="sec"><div class="w"><h2>Уроки на неделю</h2><p class="note" style="margin:0 0 14px">Темы выбирать не нужно: программа сама дает следующую и возвращает ошибки.${g!=null?' Сначала закончи начатый урок.':kNow()=='K1'?' Уроки откроются после проверки.':''}</p>${grow()}${balBox()}
<div class="week">${week().map((_,i)=>{const p=subj(i),f=i<t&&!les(m+i)&&m+i<(st.first??day());return`<div class="ld ${i==t?'now':''}"><div><b>${DAYS[i]}${i==t?', сегодня':''}</b><span>${p.length?p.map(k=>S[k]+(i==t&&!les(m+i)?': '+low(theme(k)):'')).join('<br>'):'Выходной'}</span></div>${p.length&&!f?lesBtn(m+i):''}</div>`}).join('')}</div>
<details class="pl"><summary>Изменить предметы и нагрузку</summary><h3>1. В каком ты классе?</h3>${clsBtns()}${!st.gy?'<p class="need">Сначала укажи класс, тогда посчитаем, сколько времени тебе нужно.</p>':`<h3>2. Какой ритм?</h3><p style="margin:10px 0">Удобно сочетать один точный и один гуманитарный. Много дополнительных занятий в этот день? Оставь один предмет или выходной.</p><div class="tabs"><button data-a="sz" data-k="20" aria-pressed="${size()==20}">До 20 заданий на предмет</button><button data-a="sz" data-k="10" aria-pressed="${size()==10}">До 10 заданий</button></div>${(()=>{const u=new Set(week().flat()),n=Object.keys(S).filter(k=>!u.has(k));return n.length?`<p class="need">В плане нет: ${n.map(k=>S[k]).join(', ')}. Без порога по каждому предмету ЕНТ не засчитают.</p>`:''})()}<div class="week">${week().map((p,i)=>`<div class="wd ${i==t?'now':''}"><b>${DAYS[i]}</b>${[0,1,2].map(j=>`<select data-w="${i}:${j}" id="w${i}${j}" aria-label="${DAYS[i]}, предмет ${j+1}"><option value="">нет</option>${Object.keys(S).map(k=>`<option value="${k}" ${p[j]==k?'selected':''}>${SH[k]}</option>`).join('')}</select>`).join('')}</div>`).join('')}</div>${planSum()}`}</details>${gateBox()}</div></section>`};
const planSum=()=>{const f=planDays(),l=winDay(WIN[st.ek]?st.ek:'jan')-day(),v=verdict(f,l);return f===Infinity?'<p class="need">Выбери хотя бы один предмет.</p>':`<div class="vd ${v[0]}" style="background:var(--bg);margin-top:16px"><b>При таком плане: ${dd(f)}</b><p>Столько нужно на все темы выбранных предметов: ${wks(Math.ceil(f/7))}, ${mon(f)}, до ${dstr(day()+f)}. До ЕНТ ${dd(l)}. ${v[1]}.</p></div>`};
const heroLes=()=>{const g=going(),k=g??nextDay(),t=day(),m=monday(),done=les(t),p=k==null?[]:subj(k-m),nm=p.map(x=>low(S[x])).join(', ').replace(/, ([^,]*)$/,' и $1');
 if(g!=null)return[`Урок не закончен`,`Осталось вопросов: ${st.ses.queue.length}. Продолжи с того же места.`,'Продолжить урок','resume',''];
 const ck=kNow();if(ck){const i=(kc(ck)||{}).i||0;return[i?'Проверка не закончена':ck=='K1'?'Сначала проверка':'Месяц прошел: проверка',i?`Осталось заданий: ${30-i}. Продолжи с того же места.`:ck=='K1'?'30 заданий, около получаса, вместо обычного урока. Это не оценка, а точка старта. Решай сам, а если не знаешь, так и отметь.':'30 заданий, как в начале, но с другими числами. Решай сам, без подсказок.',i?'Продолжить':'Начать проверку','kgo',ck]}
 const l=k==null?[]:p.flatMap(s=>lessonOf(s,size()));
 if(k==null)return['Все уроки недели пройдены','Отдохни или повтори темы ниже.','','',''];
 const info=`Заданий: ${l.length}, примерно ${mins(l)} минут. ${p.includes('M')?'По математике от легких к сложным. ':''}Можно поставить на паузу.`;
 if(k<t)return[`Догоняем: ${DAYS[k-m].toLowerCase()}`,`${nm[0].toUpperCase()+nm.slice(1)}. ${info}`,'Догнать урок','les',k];
 if(k==t)return[`Сегодня: ${nm}`,info,'Начать урок','les',k];
 return[done?'Урок на сегодня пройден':'Сегодня выходной',`Следующий: ${DAYS[k-m].toLowerCase()}, ${nm}. Можно отдохнуть или пройти заранее.`,'Пройти заранее','les',k]};
app.addEventListener('change',e=>{const w=e.target.dataset.w;if(!w)return;const[i,j]=w.split(':').map(Number);st.week=week().map(x=>[...x]);st.week[i][j]=e.target.value;save();const y=scrollY;draw();app.querySelector('.pl').open=true;scrollTo(0,y);const f=document.getElementById(e.target.id);if(f)f.focus({preventScroll:true})});

// ===== Вчерашний тест: те же вопросы, у формул новые числа =====
const remember=(c,r)=>{const P=st.past||(st.past={}),k=day(),d=P[k]||(P[k]={L:[]}),z=c.id||c.g.join();if(d.L.some(x=>(x.id||x.g.join())==z)||d.L.length>=60)return;d.L.push(c.id?{id:c.id,r}:{g:c.g,q:c.q,a:c.o[0],e:c.e,r});for(const x in P)if(x<k-14)delete P[x]};
const lastPast=()=>{const P=st.past||{},k=Object.keys(P).map(Number).filter(x=>x<day()&&P[x].L.some(y=>y.g||by[y.id])).sort((a,b)=>b-a)[0];if(k==null)return null;const L=P[k].L.filter(y=>y.g||by[y.id]);return{k,L,again:P[k].again,label:ru(new Date(k*864e5).toISOString()),yest:k==day()-1}};
const pastEntry=x=>x.g?{q:x.q,a:x.a,e:x.e,al:FAL[x.g[0]],tag:F[x.g[0]].n,r:x.r}:entry(card(x.id),x.r);
const pastCard=()=>{const p=lastPast();if(!p)return'';const ok=p.L.filter(x=>x.r=='ok').length,n=p.L.length;return`<section class="sec past"><div class="w exw"><div><h2>${p.yest?'Вчерашний тест':'Тест за '+p.label}</h2><p>Вопросов: ${n}, с первого раза верно ${ok}.${p.again?` После заучивания: ${p.again.ok} из ${p.again.n}.`:' Выучи по PDF и проверь себя еще раз.'}</p><p id="pastm" role="status"></p></div><div class="tabs" style="margin:0"><button class="alt" data-a="pastpdf">PDF</button><button class="go" data-a="past">${p.again?'Пройти еще раз':'Пройти снова'}</button></div></div></section>`};
const twin=id=>{const d=by[id];if(!hard(d)||/^LX/.test(id))return id;const l=D.filter(x=>x[0]!=id&&x[1]==d[1]&&x[2]==d[2]&&x[8]==d[8]);return l.length?mix(l)[0][0]:id};
const startPast=()=>{const p=lastPast();if(!p)return;const rd=p.L.filter(x=>x.id&&by[x.id][1]=='R').sort((a,b)=>a.id<b.id?-1:1),o=mix(p.L.filter(x=>!rd.includes(x)));view='quiz';start([...o,...rd].map(x=>x.g?gen(...x.g):card(twin(x.id))),'past');st.ses.re=p.k;save()};
const endPast=s=>{if(s.re==null||s.fin||!st.past||!st.past[s.re])return;s.fin=1;st.past[s.re].again={ok:s.log.filter(x=>x.r=='ok').length,n:s.log.length};save()};
const cmpPast=s=>{if(s.re==null||!st.past||!st.past[s.re])return'';const p=st.past[s.re],a=p.L.filter(x=>x.r=='ok').length,b=s.log.filter(x=>x.r=='ok').length;return`<p class="need">Было верно ${a} из ${p.L.length}, стало ${b} из ${s.log.length}. ${b==s.log.length?'Выучено!':b>a?'Заучивание помогло.':'Повтори по PDF и попробуй снова.'}</p>`};
const userbar=()=>{const t=(st.days||{})[day()]||[0,0];return`<div class="w ub"><span>${esc(me.name)}${t[0]?`. Сегодня ответов: ${t[0]}, верных ${t[1]}`:''}${st.gy&&winDay(WIN[st.ek]?st.ek:'jan')>day()?`. <b>До ЕНТ ${dd(winDay(WIN[st.ek]?st.ek:'jan')-day())}</b>`:''}</span>${me.role=='admin'?'<button data-a="admin">Ученики</button>':`<span class="tag">${me.access_until>'2090'?'Доступ бессрочный':'Доступ до '+ru(me.access_until)}</span>`}<button data-a="guide">Как заниматься</button><button data-a="out">Выйти</button></div>`};
const count=(ok,dk)=>{const d=st.days||(st.days={}),k=day(),r=d[k]||(d[k]=[0,0]);r[0]++;if(ok)r[1]++;if(dk)r[2]=(r[2]||0)+1;for(const x in d)if(x<k-90)delete d[x]};

const loadAdm=async()=>{const[a,b,c]=await Promise.all([sb.from('profiles').select('*').order('created_at'),sb.from('progress').select('user_id,updated_at,q:state->q,hist:state->hist,days:state->days,hp:state->hp,gy:state->gy,ek:state->ek,no:state->no,kc:state->kc,g3:state->g3,les:state->les,wp:state->week'),sb.from('reports').select('*').order('created_at')]);if(a.error||b.error)throw a.error||b.error;adm={R:(c.data||[]).filter(x=>!x.done),L:a.data,P:Object.fromEntries(b.data.map(x=>[x.user_id,x])),open:null,del:null,made:null,pw:null}};
const share=(q,l)=>l.length?Math.round(l.reduce((n,d)=>n+Math.min((q[d[0]]||{s:0}).s,2)/2,0)/l.length*100):0;
const newPass=()=>{const a='abcdefghjkmnpqrstuvwxyz23456789',r=crypto.getRandomValues(new Uint32Array(10));return[...r].map(x=>a[x%a.length]).join('')};
// Эффективность Г3 по неделям для администратора
const g3Box=s=>{const g=s.g3;if(!g)return'';const q=s.q||{},W=Object.keys(g.w||{}).map(Number).sort((a,b)=>b-a),pc=(a,b)=>b?Math.round(a/b*100)+'% из '+b:'пока нет';
 const od=k=>D.filter(d=>d[1]==k&&q[d[0]]&&day()-q[d[0]].due>7).length;
 return`<details><summary>Порядок Г3 с ${dstr(g.d)}: как идет</summary><p>На старте: заданий решал ${g.b.q}, повторов просрочено больше недели ${g.b.late}. Сейчас просрочено больше недели: ${Object.keys(S).map(k=>S[k]+' '+od(k)).join(', ')}.</p>${W.map(w=>{const x=g.w[w],wp=s.wp&&s.wp.length==7?s.wp:WEEK,pl=[0,1,2,3,4,5,6].filter(i=>w+i<=day()&&w+i>=g.d&&wp[i].some(Boolean)),dn=pl.filter(i=>(s.les||{})[w+i]).length;return`<p><b>Неделя с ${dstr(w)}.</b> Уроков ${dn} из ${pl.length}.</p><div class="scroll"><table><thead><tr><th>Предмет</th><th>Верно через 7 дней</th><th>Верно с другими числами</th><th>Новых</th><th>Минут</th></tr></thead><tbody>${Object.keys(S).filter(k=>x[k]).map(k=>`<tr><td>${S[k]}</td><td>${pc(x[k][1],x[k][0])}</td><td>${pc(x[k][4],x[k][3])}</td><td>${x[k][2]}</td><td>${Math.round(x[k][5]/60)}</td></tr>`).join('')}</tbody></table></div>`}).join('')||'<p>Уроков по этому порядку еще не было.</p>'}</details>`};
const admRow=p=>{const s=adm.P[p.id]||{},q=s.q||{},dd=s.days||{},t=day(),n=p.access_until?leftDays(p.access_until):-1,wk=Object.entries(dd).filter(([k])=>k>t-7).reduce((a,[,v])=>a+v[0],0),h=s.hist||[],act=n>=0,op=adm.open==p.id;
return`<article class="stu"><div class="sh"><div><b>${esc(p.name)}</b><span class="tag">${nice(p.phone)}</span></div><span class="pill ${act?n<=7?'soon':'on':'offp'}">${act?p.access_until>'2090'?'бессрочный':`до ${ru(p.access_until)}, осталось ${n} дн.`:'доступ закрыт'}</span></div>
<div class="kp"><div><b>${share(q,D)}%</b>усвоено</div><div><b>${wk}</b>ответов за 7 дней</div><div><b>${h.length?h[h.length-1].tot:'нет'}</b>${h.length?'баллов на ЕНТ':'пробных ЕНТ'}</div><div><b>${s.updated_at?ru(iso(new Date(s.updated_at))).slice(0,5):'нет'}</b>был на сайте</div></div>
<div class="tabs"><button data-a="ext" data-k="${p.id}:1">+1 месяц</button><button data-a="ext" data-k="${p.id}:3">+3 месяца</button>${act?`<button data-a="shut" data-k="${p.id}">Закрыть доступ</button>`:''}<button data-a="more" data-k="${p.id}" aria-expanded="${op}">${op?'Свернуть':'Подробнее'}</button></div>
${op?`<div class="det">${Object.keys(S).map(k=>{const v=share(q,D.filter(d=>d[1]==k));return`<div class="rb"><span>${S[k]}</span><b>${v}%</b><div class="bar"><i style="width:${v}%"></i></div></div>`}).join('')}
<p><b>Сдает ЕНТ:</b> ${s.gy?`${(WIN[s.ek]||WIN.jan)[0].toLowerCase().replace('ент','ЕНТ')} ${s.gy} года`:'класс не указан'}</p>
${['K1','K2'].filter(z=>CK[z]&&(s.kc||{})[z]&&s.kc[z].d).map(z=>{const t=kTot(s.kc[z],z),r=kSum(s.kc[z],z);return`<p><b>${z=='K1'?'Стартовая проверка':'Проверка через месяц'}, ${dstr(s.kc[z].d)}:</b> верно ${t.ok}, ошибок ${t.bad}, «Еще не знаю» ${t.dk}, время ${kMin(t.ms)}. ${Object.keys(r).map(q=>`${S[q]} ${r[q].ok} из ${r[q].n}`).join('; ')}.</p>`}).join('')||'<p><b>Стартовая проверка:</b> еще не пройдена</p>'}
${g3Box(s)}
<p><b>Слабые темы:</b> ${esc(Object.keys(S).flatMap(k=>[...new Set(D.filter(d=>d[1]==k).map(d=>d[2]))].filter(z=>{const l=D.filter(d=>d[1]==k&&d[2]==z);return l.some(d=>q[d[0]])&&share(q,l)<40}).map(z=>S[k]+', '+z)).join('; ')||'пока нет данных')}</p>
<p><b>Не понял и еще не прошел проверку:</b> ${esc([...new Set(Object.entries(s.hp||{}).filter(([i,v])=>by[i]&&v.ok!==true).map(([i])=>S[by[i][1]]+', '+by[i][2]))].join('; ')||'нет')}</p>
<p><b>Отметил «Еще не проходили»:</b> ${esc(Object.keys(s.no||{}).filter(z=>s.no[z]>t).map(kname).join('; ')||'нет')}</p>
<p><b>Нажал «Не знаю» за 7 дней:</b> ${Object.entries(dd).filter(([k])=>k>t-7).reduce((a,[,v])=>a+(v[2]||0),0)}</p>
<p><b>Пробные ЕНТ:</b> ${h.length?h.map(z=>`${ru(new Date(z.d*864e5).toISOString())}: ${+z.tot} из 140`).join('; '):'не сдавал'}</p>
<div class="days" role="img" aria-label="Ответы за 14 дней">${Array.from({length:14},(_,i)=>{const v=(dd[t-13+i]||[0])[0];return`<i title="${v}" style="height:${Math.min(100,v*1.5)+3}%"></i>`}).join('')}</div><p class="note" style="margin-top:4px">Ответы по дням за две недели</p>
<div class="tabs"><button data-a="npw" data-k="${p.id}">Новый пароль</button><button data-a="del" data-k="${p.id}">Удалить ученика</button></div>
${adm.del==p.id?`<div class="need">Удалить ученика и весь его прогресс? Вернуть будет нельзя.<div class="tabs" style="margin:12px 0 0"><button data-a="delyes" data-k="${p.id}">Да, удалить</button><button data-a="delno">Отмена</button></div></div>`:''}</div>`:''}</article>`};
const repBox=()=>{const g={};adm.R.forEach(x=>(g[x.question_id]||(g[x.question_id]=[])).push(x.note));const k=Object.keys(g);return k.length?`<section class="stu"><h2>Жалобы на задания: ${k.length}</h2>${k.map(i=>{const d=by[i];return`<div class="det"><p class="tag">${esc(i)}${d?', '+esc(S[d[1]]+', '+d[2]):', скрыто'}. ${esc([...new Set(g[i])].join(', '))}, всего ${g[i].length}</p>${d?`<p><b>${esc(d[3])}</b></p><p>Ответ на сайте: ${esc(d[4][0])}</p>`:''}<div class="tabs"><button data-a="repok" data-k="${esc(i)}">Все верно, закрыть</button>${d?`<button data-a="rephide" data-k="${esc(i)}">Скрыть задание</button>`:''}</div></div>`}).join('')}</section>`:''};
const admView=()=>{const L=adm.L.filter(p=>p.role!='admin'),on=L.filter(p=>allowed(p)).length;return`<div class="w adm"><div class="top"><button data-a="${D.length?'home2':'out'}">${D.length?'К тренажеру':'Выйти'}</button></div><h1>Ученики</h1><p style="margin:10px 0 22px">Всего ${L.length}, доступ открыт у ${on}.</p>${err()}
${adm.made?`<div class="need">Передайте ученику. Пароль показан один раз.<pre id="cred">${esc(adm.made)}</pre><button data-a="copy">Скопировать</button></div>`:''}
<div class="ag"><div>${repBox()}${L.map(admRow).join('')||'<p class="txt">Учеников пока нет. Добавьте первого.</p>'}</div>
<aside><form class="msg form" data-f="add"><h2>Новый ученик</h2>${fld('an','Имя','autocomplete="off" required')}${fld('ap','Номер телефона','type="tel" autocomplete="off" required')}${fld('aw','Пароль',`autocomplete="off" minlength="8" value="${newPass()}" required`)}<label for="am">Доступ</label><select id="am"><option value="1">1 месяц</option><option value="3" selected>3 месяца</option><option value="6">6 месяцев</option><option value="12">12 месяцев</option></select><button class="go">Добавить и открыть доступ</button></form>
<form class="msg form" data-f="vid"><h2>Видео к теме</h2><label for="vt">Тема</label><select id="vt">${Object.keys(S).map(k=>`<optgroup label="${S[k]}">${[...new Set(D.filter(d=>d[1]==k).map(d=>d[2]))].map(z=>`<option value="${esc(k+'/'+z)}">${esc(z)}${VIDEO[k+'/'+z]?' (есть видео)':''}</option>`).join('')}</optgroup>`).join('')}</select>${fld('vu','Ссылка YouTube','type="url" placeholder="https://youtu.be/..."')}<button class="go">Сохранить</button><p class="note">Пустая ссылка убирает видео.</p></form>
<form class="msg form" data-f="imp"><h2>База заданий</h2><p>Сейчас в базе: ${D.length}.</p><label for="fi">Файл с заданиями (.json)</label><input id="fi" type="file" accept=".json,application/json" required><button class="go">Загрузить</button><p class="note">Новые задания добавятся, а с тем же номером обновятся.</p></form></aside></div></div>`};
const call=async b=>{const{data,error}=await sb.functions.invoke('admin',{body:b});if(error){let t='Нет связи с сервером';try{t=(await error.context.json()).error||t}catch(e){}throw Error(t)}return data};
const patch=async(id,v)=>{const{data,error}=await sb.from('profiles').update(v).eq('id',id).select();if(error||!data.length)throw Error('Не удалось сохранить');Object.assign(adm.L.find(p=>p.id==id),data[0])};
const cred=(p,w)=>`Сайт: ${location.origin+location.pathname}\nЛогин: ${nice(p)}\nПароль: ${w}`;
const act=async f=>{msg='';try{await f()}catch(e){msg=e.message||'Ошибка'}draw()};
const cloudClick=async(a,k,b)=>{
 if(a=='out'){try{await push()}catch(e){dirty=true}const id=me&&lkey();await sb.auth.signOut();if(!dirty&&id)try{localStorage.removeItem(id)}catch(e){}st=fresh();me=null;D.length=0;msg='';view='login';draw()}
 else if(a=='pdf')makePdf(b);
 else if(a=='pastpdf')makePdf(b,1);else if(a=='past')startPast();
 else if(a=='les')startLes(+k);
 else if(a=='noyet')notYet();
 else if(a=='pic')openPic(k,view);
 else if(a=='sc'){st.ses.sc=1;const y=scrollY;draw();scrollTo(0,y)}
 else if(a=='pback'||a=='pdone'){const n=pnext;(st.it||(st.it={}))[pk]=day();if(st.ses)st.ses.t0=Date.now();save();view=pback;if(a=='pdone'&&n!=null)startLes(n);else draw();if(pback!='quiz')scrollTo(0,0)}
 else if(a=='early'||a=='back'){if(a=='early')(st.op||(st.op={}))[k]=1;else delete st.no[k];save();const y=scrollY;draw();const q=app.querySelector('.gt');if(q)q.open=true;scrollTo(0,y)}
 else if(a=='cls'){st.gy=gradOf(+k);if(winDay('jan')<=day())st.ek=winDay('mar')>day()?'mar':'sum';else st.ek=st.ek||'jan';const op=app.querySelector('.pl'),o=op&&op.open;save();const y=scrollY;draw();if(o)app.querySelector('.pl').open=true;scrollTo(0,y)}
 else if(a=='ek'){st.ek=k;save();const y=scrollY;draw();scrollTo(0,y)}
 else if(a=='fix'){const[i,s,x]=k.split(':'),w=week().map(z=>[0,1,2].map(j=>z[j]||''));const j=x?w[i].indexOf(x):w[i].findIndex(z=>!z);if(j>=0){w[i][j]=s;st.week=w;save()}const y=scrollY;draw();scrollTo(0,y)}
 else if(a=='kgo')kStart(k);else if(a=='kans')kAns(+k);else if(a=='kpause')kPause();else if(a=='kres'){view='checkres';draw();scrollTo(0,0)}
 else if(a=='g20'){st.g20=1;save();const y=scrollY;draw();scrollTo(0,y)}
 else if(a=='sz'){st.sz=+k;save();const y=scrollY;draw();app.querySelector('.pl').open=true;scrollTo(0,y)}
 else if(a=='guide'){view='guide';draw();scrollTo(0,0)}
 else if(a=='honest'){st.pl=day();st.gd=1;save();view=after;draw();scrollTo(0,0)}
 else if(a=='retry'){view='load';draw();boot()}
 else if(a=='admin')act(async()=>{await loadAdm();view='admin'});
 else if(a=='ext')act(async()=>{const[id,m]=k.split(':'),p=adm.L.find(x=>x.id==id),t=iso(new Date);await patch(id,{access_until:plus(p.access_until>t?p.access_until:t,+m)})});
 else if(a=='shut')act(()=>{const d=new Date;d.setDate(d.getDate()-1);return patch(k,{access_until:iso(d)})});
 else if(a=='more'){adm.open=adm.open==k?null:k;adm.del=null;draw()}
 else if(a=='del'){adm.del=k;draw()}else if(a=='delno'){adm.del=null;draw()}
 else if(a=='delyes')act(async()=>{await call({action:'delete',id:k});adm.L=adm.L.filter(p=>p.id!=k);adm.open=adm.del=null});
 else if(a=='repok'||a=='rephide')act(async()=>{if(a=='rephide'){const{data,error}=await sb.from('questions').update({active:false}).eq('id',k).select();if(error||!data.length)throw Error('Не удалось скрыть задание')}
  const{error}=await sb.from('reports').update({done:true}).eq('question_id',k).select();if(error)throw Error('Не удалось закрыть жалобу');if(a=='rephide')await loadBase();adm.R=adm.R.filter(x=>x.question_id!=k)});
 else if(a=='npw')act(async()=>{const w=newPass();await call({action:'password',id:k,password:w});adm.made=cred(adm.L.find(p=>p.id==k).phone,w);scrollTo(0,0)});
 else if(a=='copy')navigator.clipboard.writeText(adm.made).catch(()=>{})};
app.addEventListener('submit',async e=>{e.preventDefault();const f=e.target.dataset.f,v=i=>document.getElementById(i).value,btn=e.target.querySelector('.go');btn.disabled=true;msg='';
 const keep={};e.target.querySelectorAll('input:not([type=file]):not([type=password]),select').forEach(i=>keep[i.id]=i.value);
 try{
  if(f=='login'){const p=phoneOf(v('phone'));if(!p)throw Error('Проверь номер телефона');const{error}=await sb.auth.signInWithPassword({email:mail(p),password:v('pass')});if(error)throw Error(/invalid/i.test(error.message)?'Номер или пароль не подходят':'Не удалось войти. Проверь интернет и попробуй еще раз.');justIn=true;view='load';draw();return boot()}
  if(f=='setup'){if(v('pass')!=v('pass2'))throw Error('Пароли не совпадают');const p=phoneOf(v('phone'));if(!p)throw Error('Проверьте номер телефона');const w=v('pass');await call({action:'setup',code:v('code').trim(),name:v('name'),phone:p,password:w});const{error}=await sb.auth.signInWithPassword({email:mail(p),password:w});if(error)throw Error('Администратор создан. Откройте страницу входа.');history.replaceState(null,'',location.pathname);justIn=true;view='load';draw();return boot()}
  if(f=='add'){const p=phoneOf(v('ap'));if(!p)throw Error('Проверьте номер телефона');const w=v('aw');await call({action:'create',name:v('an'),phone:p,password:w,until:plus(iso(new Date),+v('am'))});const o=adm.open;await loadAdm();adm.open=o;adm.made=cred(p,w);draw();return scrollTo(0,0)}
  if(f=='vid'){const s=v('vt'),i=s.indexOf('/'),subject=s.slice(0,i),topic=s.slice(i+1),url=v('vu').trim();if(url&&!/^https:\/\//.test(url))throw Error('Ссылка должна начинаться с https://');const{error}=url?await sb.from('videos').upsert({subject,topic,url}):await sb.from('videos').delete().eq('subject',subject).eq('topic',topic);if(error)throw Error('Не удалось сохранить видео');if(url)VIDEO[s]=url;else delete VIDEO[s];return draw()}
  if(f=='imp'){let j;try{j=JSON.parse(await document.getElementById('fi').files[0].text())}catch(e){throw Error('Это не файл базы')}if(!Array.isArray(j.questions)||!Array.isArray(j.texts))throw Error('В файле нет заданий');for(const[t,l]of[['texts',j.texts],['questions',j.questions]])for(let i=0;i<l.length;i+=100){const{error}=await sb.from(t).upsert(l.slice(i,i+100));if(error)throw Error('Загрузка остановилась: '+error.message)}await loadBase();return draw()}
 }catch(x){msg=x.message||'Ошибка';draw();for(const i in keep){const el=document.getElementById(i);if(el)el.value=keep[i]}}});
addEventListener('visibilitychange',()=>{if(view=='check'&&kc(kid)){const c=kc(kid);if(document.hidden){c.ms[c.i]=(c.ms[c.i]||0)+Math.min(Date.now()-kt,6e5);save()}kt=Date.now()}if(!me||!allowed(me))return;if(document.hidden)push();else if(!dirty)pull(false).catch(()=>{})});
addEventListener('online',()=>dirty&&push());

let view='load';
const draw=()=>VIEWS[view]?app.innerHTML=VIEWS[view]():view=='exam'?exam():view=='intro'?intro():view=='res'?result():view=='quiz'&&st.ses?quiz():home();
app.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const{a,k}=b.dataset;
 if(a=='resume'){view='quiz';draw()}
 else if(a=='topic'){view='quiz';start(pick(D.filter(d=>d[1]==st.tab&&d[2]==k),10).map(card),k)}
 else if(a=='form'){view='quiz';start([0,1,2,0,1,2].map(x=>gen(+k,x)),'f')}
 else if(a=='tab'){st.tab=k;save();draw()}
 else if(a=='ans')answer(+k);else if(a=='next')next();
 else if(a=='pause'){view='home';draw();scrollTo(0,0)}
 else if(['kgo','kans','kpause','kres','g20','pic','sc','pback','pdone','noyet','early','back','les','sz','cls','ek','fix','out','retry','pdf','pastpdf','past','honest','guide','admin','ext','shut','more','del','delno','delyes','npw','copy','repok','rephide'].includes(a))cloudClick(a,k,b);
 else if(['hm','ck','rp','rep'].includes(a))helpClick(a,k);
 else if(a!='home')exClick(a,k);
 else{st.ses=null;view='home';save();draw();scrollTo(0,0)}});
addEventListener('keydown',e=>{if(view!='quiz'&&view!='exam')return;const o=app.querySelectorAll('.opt[data-a=ans]:enabled,.opt[data-a=ex]:enabled');if(o[e.key-1])o[e.key-1].click()});
// Отдых для глаз раз в 20 минут
const R=document.getElementById('rest');setInterval(()=>{if((view=='quiz'||view=='exam')&&!document.hidden){R.innerHTML='<div class="rest" role="status"><span>Дай глазам отдохнуть: посмотри вдаль 20 секунд.</span><button>Готово</button></div>';R.querySelector('button').onclick=()=>R.innerHTML=''}},12e5);
draw();boot();
}
