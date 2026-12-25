// Клиент статической игры для GitHub Pages
;(()=>{
const desktopMode=false,mobileBeta=false
function mobileView(){}
function updateHub(){}
function login(){location.assign('https://vasyatokiny.majorapron1024.chatgpt.site/')}
const api=window.vasyaGame
const displayName=p=>esc(p.name)
// Item IDs and the price curve are persistent. New collections should append IDs.
const MAX_STAKE=100_000_000
const itemTypes=['Кинжал','Шлем','Топор','Бластер','Катана','Кристалл','Арбалет','Щит','Молот','Кунай','Коса','Корона','Керамбит','Трезубец','Сюрикен','Меч']
const finishes=[
 ['Пульсар',190,245],['Лава',10,40],['Голограмма',270,184],['Полынь',146,78],
 ['Буря',221,192],['Сакура',328,7],['Янтарь',36,57],['Яд',87,148],
 ['Космос',253,314],['Лагуна',179,211],['Спектр',312,190],['Рубин',348,15],
 ['Малахит',158,193],['Сверхнова',22,331],['Ультрафиолет',277,233],['Мороз',201,169],
 ['Затмение',237,35],['Вишня',340,285],['Аврора',167,268],['Солярис',42,17]
]
const grades=['Обычные','Редкие','Эпические','Мифические','Легендарные']
const collection=Array.from({length:320},(_,id)=>{
 const type=id%16, finish=(Math.floor(id/16)+7*type)%20
 const price=Math.round(50*(100_000_000/50)**(id/319))
 return {id,type,finish,grade:Math.floor(id/64),name:itemTypes[type]+' · '+finishes[finish][0],price}
})
// Keep all 320 existing IDs and prices, then add two independently priced sets.
itemTypes.push('Око бури','Карабин','Крылья','Рейлган','Гримуар','Револьвер','Диадема','Балисонг',
 'Скипетр','Винтовка','Дух лисы','Перчатка','Феникс','Дробовик','Талисман','Дрон')
finishes.push(['Призма',281,124],['Пепел',15,215],['Мираж',49,176],['Кобальт',234,265],
 ['Молния',55,280],['Кораллы',6,170],['Бездна',209,321],['Морок',269,340],['Тайга',118,204],['Комета',189,32])
const sets=['Классика','Арканы','Арсенал']
const usedPrices=new Set(collection.map(o=>o.price))
for(let n=0;n<480;n++){
 const type=16+n%16,finish=(Math.floor(n/16)+7*type)%30
 let price=Math.round(100*960000**(n/479))
 while(usedPrices.has(price))price++
 usedPrices.add(price)
 collection.push({id:320+n,type,finish,grade:Math.floor(n/96),name:itemTypes[type]+' · '+finishes[finish][0],price})
}
sets.push('Реликвии','Из кейсов')
grades.push('Реликтовые')
itemTypes.push('Астролябия','Глефа','Кольцо','Маска','Руна','Лира','Веер','Фонарь',
 'Сердце','Кристальный лук','Часы','Звезда','Амфора','Рапира','Мантикора','Сфера')
for(let n=0;n<480;n++){
 const type=32+n%16,finish=(Math.floor(n/16)+7*type)%30,price=Math.round(101000000*(10000/101)**(n/479))
 usedPrices.add(price)
 collection.push({id:800+n,type,finish,grade:5,name:itemTypes[type]+' · '+finishes[finish][0],price})
}
const odds=[26,20,16,12,9,7,4,3,2,1]
const prizeValues=[.22,.35,.5,.75,1,1.4,2,3,5,12]
const caseTypes=[
 ['Прилив',250,186,225,'Waves'],['Цветение',1000,335,288,'Flower2'],['Вулкан',5000,15,44,'Flame'],
 ['Полярная ночь',25000,221,175,'Snowflake'],['Змеиный сад',100000,122,68,'Leaf'],
 ['Гипноз',1000000,280,213,'Moon'],['Корона солнца',10000000,43,12,'Crown'],['Сингулярность',100000000,255,325,'Orbit']
].map(([name,total,hue,second,symbol],index)=>{
 const finish=finishes.push([name,hue,second])-1
 const prizes=odds.map((weight,j)=>{
   const type=32+((index*3+j)%16),id=collection.length
   let price=Math.round(total*prizeValues[j])
   while(usedPrices.has(price))price++
   usedPrices.add(price)
   collection.push({id,type,finish,grade:Math.floor(j/2),name:itemTypes[type]+' · '+name,price,caseId:index})
   return {item:id,weight}
 })
 return {index,name,hue,second,symbol,prizes,chest:total*0.8,key:total*0.2}
})
const setOf=c=>c.caseId!==undefined?4:c.type>=32?3:c.type<16?0:1+c.type%2
const byPrice=collection.filter(c=>c.caseId===undefined).sort((a,b)=>a.price-b.price)
const chance=(base,target)=>collection[base].price/collection[target].price
const defaults={hue:260,hero:'mars',layout:'cards',backdrop:'glow',feed:0,order:'popular',edge:'round',font:'manrope',motion:'full'}
function preferences(raw){
 const pick=(key,values)=>values.includes(raw?.[key])?raw[key]:defaults[key]
 return {
   hue:Number.isInteger(raw?.hue)&&raw.hue>=0&&raw.hue<=360?raw.hue:defaults.hue,
   hero:pick('hero',['mars','real','btc','upgrade','cases','none']),
   layout:pick('layout',['cards','compact','list']),
   backdrop:pick('backdrop',['glow','stars','plain','mesh','aurora','dots']),
   edge:pick('edge',['round','sharp','soft']),
   font:pick('font',['manrope','system','mono']),
   motion:pick('motion',['full','reduced']),
   feed:pick('feed',[0,1,2,3,4,5,6,7,8]),
   order:pick('order',['popular','new','soon','high'])
 }
}

// Highest privilege first. The primary owner never appears in the assignment list.
const roleTitles={
 owner:'Владелец',secondOwner:'Второй владелец',deputyOwner:'Зам. владельца',
 admin:'Администратор',deputyAdmin:'Зам. администратора',
 betaTester:'Бета-тестер',tester:'Тестер',player:'Игрок'
}
const assignableRoles=['secondOwner','deputyOwner','admin','deputyAdmin','betaTester','tester']
const canSettle=role=>['owner','secondOwner','deputyOwner','admin'].includes(role)
const canCreate=role=>canSettle(role)||role==='deputyAdmin'
const canColor=a=>a?.role==='owner'||a?.roles?.includes('admin')===true
const nickDefaults={mode:'plain',start:'#ad89ff',end:'#63ffe3',glow:0,neon:false}
function nickSettings(raw){
 const color=v=>typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v)
 if(!raw||!['plain','color','gradient','spectrum'].includes(raw.mode)||!color(raw.start)||!color(raw.end)||
    !Number.isInteger(raw.glow)||raw.glow<0||raw.glow>20||typeof raw.neon!=='boolean')return null
 const {mode,start,end,glow,neon}=raw
 return {mode,start,end,glow,neon}
}
const $=s=>document.querySelector(s)
const icon=name=>'<svg aria-hidden="true"><use href="#'+name+'"/></svg>'
const coin='<img class="coin" src="./coin.webp" alt="ВасятТокины">'
const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c])
const number=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ')
const date=(t,full=false)=>new Date(t).toLocaleDateString('ru-RU',{day:'numeric',month:full?'long':'short',year:'numeric',...(full?{hour:'2-digit',minute:'2-digit'}:{})}).replace(' г.','').replace('. ',' ')
const odd=n=>'×'+(n/100).toFixed(2)
const pages=['События','Мои ставки','Избранное'],navIcons=['Compass','Ticket','Bookmark']
const topics=['LayoutGrid','Bitcoin','Trophy','Cpu','Gamepad2','Rocket','Clapperboard','Trees','Ellipsis']
let state, page=0, category=0, slide=0, busy=false, timer, adminPass='', focusEvent
const dlg=$('#dialog')
const find=id=>state.events.find(e=>e.id===id)
const openFor=e=>e.result===null&&e.deadline>Date.now()
const label=e=>e.result===-1?'Событие отменено':e.result!==null?'Итог · '+esc(e.options[e.result][0]):!openFor(e)?'Ждём результата':e.stake?'Ставка принята':'Приём ставок'
function toast(msg){
 clearTimeout(timer);$('#toast').textContent=msg;$('#toast').hidden=false
 timer=setTimeout(()=>$('#toast').hidden=true,3200)
}
function pageSelect(p){
 page=p;category=p?0:design.feed;$('#query').value='';$('#sort').value=p===1?'new':p?'popular':design.order
 render();window.scrollTo(0,0)
}
function renderWallet(){
 const label=$('#wallet b')
 label.textContent=state.signed?number(state.balance):'Войти'
 label.classList.toggle('long',label.textContent.length>=10)
 $('#wallet').setAttribute('aria-label',state.signed?'Игровой баланс · '+label.textContent:'Войти')
}
function render(){
 syncDesign()
 $('#nav').innerHTML=pages.map((p,i)=>`<button data-act="page" data-i="${i}" class="${i===page?'active':''}">${icon(navIcons[i])}${p}</button>`).join('')
 $('#nav').insertAdjacentHTML('beforeend','<button data-act="rank">'+icon('Trophy')+'Рейтинг</button>')
 if(desktopMode)$('#pcPages').innerHTML=$('#nav').innerHTML
 $('.avatar').innerHTML=icon('UserRound')+(state.account?.verified?badge():'')
 renderWallet()
 $('#heading').textContent=pages[page]
 renderHero();list();updateHub()
}
function renderHero(d=design){
 const el=$('#hero')
 el.classList.remove('forgeBanner')
 if(!page&&d.hero==='cases')return caseBanner(el)
 if(!page&&d.hero==='upgrade')return upgradeBanner(el)
 const features=[d.hero,...['mars','btc','real'].filter(id=>id!==d.hero)].map(find).filter(e=>e&&openFor(e))
 el.hidden=page!==0||d.hero==='none'||!features.length
 if(el.hidden)return
 slide=(slide+features.length)%features.length
 const e=features[slide]
 el.style.backgroundImage='url(./'+({mars:'mars',btc:'banner-0',real:'banner-1'})[e.id]+'.webp)'
 el.innerHTML=`<div class="feature" data-id="${e.id}">
 <div class="featureLabel">${icon('Flame')}Главное событие</div>
 <h2><button data-act="detail">${e.id==='mars'?'Высадится ли человек<br>на Марсе до 2030 года?':esc(e.title)}</button></h2>
 <div class="meta">${icon('CalendarDays')}До ${date(e.deadline)}<i></i>${icon('Users')}${number(e.players)} ${plural(e.players)}</div>
 <div class="choices">${choices(e,true)}</div></div>
 ${features.length>1?`<div class="carousel"><button data-act="prev" aria-label="Предыдущее событие">${icon('ChevronLeft')}</button>${features.map((_,i)=>`<button aria-label="Слайд ${i+1}" class="dot ${i===slide?'current':''}" data-act="slide" data-i="${i}"></button>`).join('')}<button data-act="next" aria-label="Следующее событие">${icon('ChevronRight')}</button></div>`:''}`
}
function plural(n){return n%100>=11&&n%100<=14?'участников':n%10===1?'участник':[2,3,4].includes(n%10)?'участника':'участников'}
function choices(e,hero=false){
 if(e.stake||!openFor(e))return `<button class="status" data-act="detail">${icon(e.stake?'Ticket':'Clock3')}${e.stake?esc(e.options[e.choice][0])+' · '+number(e.stake)+' '+coin:label(e)}</button>`
 const opts=e.options.map(([name,rate],i)=>`<button class="outcome o${i}" data-act="bet" data-i="${i}"><span>${esc(name)}</span><b>${odd(rate)}</b></button>`)
 return opts.length>2&&!hero?`<button class="status" data-act="detail">${opts.length} вариантов · до ${odd(Math.max(...e.options.map(o=>o[1])))}</button>`:opts.join('')
}
function favorite(e){
 return `<button class="fav ${e.saved?'marked':''}" data-act="save" aria-pressed="${!!e.saved}" aria-label="${e.saved?'Убрать из избранного':'В избранное'}">${icon('Bookmark')}</button>`
}
function list(){
 const cats=['Все',...state.categories]
 $('#filters').innerHTML=cats.map((c,i)=>`<button data-act="filter" data-i="${i}" class="${category===i?'selected':''}">${icon(topics[i])}${c}</button>`).join('')
 const q=$('#query').value.toLowerCase().trim(),sort=$('#sort').value
 const all=state.events.filter(e=>(!category||cats[category]===e.category)&&(!page||(page===1?e.stake:e.saved))&&e.title.toLowerCase().includes(q)&&(sort!=='done'||e.result!==null))
 const max=e=>Math.max(...e.options.map(o=>o[1]))
 all.sort((a,b)=>(page===0&&(Number(openFor(b))-Number(openFor(a))))||({popular:b.players-a.players,new:(b.placed??b.created)-(a.placed??a.created),soon:a.deadline-b.deadline,high:max(b)-max(a)}[sort]||0))
 if(!page&&sort==='popular'&&!q&&!category&&all[0]?.id==='mars'&&all[0].players===0)all.push(all.shift())
 $('#grid').innerHTML=all.map(e=>`<article data-id="${e.id}">
 <div class="cardTop"><img src="./topic-${e.image}.webp" alt=""><div><small>${e.category}</small><h3><button data-act="detail">${esc(e.title)}</button></h3></div>${favorite(e)}</div>
 <div class="choices">${choices(e)}</div>
 <div class="foot">${e.stake?`<span>${label(e)}</span><span>${e.result===-1?'Возврат '+number(e.stake):e.result===null?'Выплата '+number(e.payout):e.result===e.choice?'Выигрыш '+number(e.payout):'Проигрыш'}</span>`:`<span>${icon('Clock3')}${openFor(e)?'До ':''}${date(e.deadline)}</span><span>${icon('Users')}${number(e.players)} ${plural(e.players)}</span>`}</div></article>`).join('')||
 `<div class="empty">${icon(navIcons[page])}<h3>${q||category||sort==='done'?'Событий не найдено':page===1?'У вас пока нет ставок':'В избранном пока пусто'}</h3><button class="primary" data-act="page" data-i="0">Все события</button></div>`
}
function modal(title,body){
 stopFlight();stopGame()
 dlg.innerHTML=`<div class="modalTitle"><h2>${title}</h2><button data-act="close" aria-label="Закрыть">${icon('X')}</button></div>${body}<div class="error" role="alert"></div>`
 if(!dlg.open)dlg.showModal()
 dlg.scrollTop=0
}
function help(){
 modal('Как играть',`<div class="balance">${coin}<div><small>Игровой баланс</small><strong>${number(state.balance)}</strong></div></div>
 <p>На старте игрок получает 10 000 ВасятТокинов, администратор — 25 000. Купить их за деньги или вывести нельзя.</p>
 <p>Выберите событие, нажмите на вариант и укажите целое число монет. Можно сделать одну ставку на каждое событие. После подтверждения изменить её нельзя.</p>
 <p>При верном прогнозе сумма умножается на коэффициент. Например, 100 при ×10 принесут 1 000 монет, включая ставку. Дробная часть отбрасывается.</p>
 <p>Лимит одной ставки в прогнозах и «Ракете» — 100 млн монет. В апгрейдере шанс равен отношению цены вашего предмета к цене цели. При неудаче предмет сгорает. Предмет из инвентаря можно продать за его полную игровую цену.</p><p>Для открытия кейса купите сам кейс и ключ той же серии. Перед покупкой можно посмотреть все десять призов и шансы на них. Кейс и ключ расходуются при открытии, приз попадает в инвентарь апгрейдера.</p><p>В демо ставки на события хранятся локально. Подведение итогов доступно на основном сайте. При проигрыше ставка сгорает, при отмене возвращается. Дополнительные монеты можно получить в мини-играх и по промокодам.</p>${earnButtons()}`)
}
function detail(e,i){
 focusEvent=e.id
 const can=openFor(e)&&!e.stake
 const chosen=can&&i!==undefined
 const winner=e.result===e.choice&&e.stake&&e.result!==null
 modal(chosen?'Сделать ставку':'Событие',`<div data-id="${e.id}">
 <div class="summary"><img src="./topic-${e.image}.webp" alt=""><h3>${esc(e.title)}</h3>${favorite(e)}</div>
 <p class="meta">${icon('Clock3')}До ${date(e.deadline,true)} · ${e.players} ${plural(e.players)}</p>
 ${e.rules?`<p class="rules">${esc(e.rules)}</p>`:''}
 <div class="opts">${e.options.map(([name,rate],j)=>`<button data-act="bet" data-i="${j}" class="${i===j||e.choice===j?'picked':''}" ${can?'':'disabled'}>${e.result===j?icon('Check'):''}${esc(name)}<b>${odd(rate)}</b></button>`).join('')}</div>
 ${chosen?`<form id="bet" data-i="${i}"><label>Сумма ставки <span>Баланс · ${number(state.balance)}</span><input type="number" required id="stake" min="1" max="${Math.min(MAX_STAKE,state.balance)}" value="${Math.min(100,state.balance)}"></label>
 <div class="quick">${[100,500,1000,Math.min(state.balance,MAX_STAKE)].map((n,j)=>`<button type="button" data-act="amount" data-i="${n}" ${n>state.balance?'disabled':''}>${j===3?'Макс.':number(n)}</button>`).join('')}</div>
 <div class="row">Возможная выплата <b id="payout"></b></div>
 <button class="primary wide" ${state.balance<1?'disabled':''}>Подтвердить ставку</button>
 <small>Одна ставка на событие, до 100 млн монет. Отменить или изменить её нельзя.</small></form>`:can?'<p>Выберите вариант, чтобы указать сумму.</p>':`<p>${label(e)}</p>${e.stake?`<p>Ваша ставка · ${number(e.stake)}<br>${e.result===null?'Возможная выплата · '+number(e.payout):e.result===-1?'Возврат · '+number(e.stake):winner?'Выигрыш · '+number(e.payout):'Ставка проиграла'}</p>`:''}`}
 </div>`)
 if(chosen)calc()
}
function calc(){
 const form=$('#bet'),n=Number($('#stake').value)
 $('#payout').innerHTML=($('#stake').checkValidity()?number(Math.floor(n*find(focusEvent).options[form.dataset.i][1]/100)):'—')+' '+coin
}
function error(msg){if(dlg.open)$('#dialog .error').textContent=msg;else toast(msg)}
document.addEventListener('click',async ev=>{
 const b=ev.target.closest('[data-act]')
 if(!b||busy||!state)return
 const action=b.dataset.act,i=Number(b.dataset.i),id=b.closest('[data-id]')?.dataset.id,e=find(id)
 if(!state.signed&&(['save','bet','create','settle','profile','wallet','promo','play','rocket'].includes(action)||(action==='page'&&i)))return login()
 switch(action){
 case 'cases':await loadCases();break
 case 'caseAction':await handleCase(b);break
 case 'rank':await ranking(b.dataset.tab||'balance');break
 case 'appearance':designScreen();break
 case 'designReset':designScreen(defaults);break
 case 'upgrader':await openUpgrader();break
 case 'forge':await forgeAction(b);break
 case 'promo':promo();break
 case 'games':games();break
 case 'play':await startGame(b.dataset.game);break
 case 'answer':await answerGame(i);break
 case 'page':dlg.close();mobileView(false);pageSelect(i);break
 case 'slide':slide=i;renderHero();break
 case 'next':case 'prev':slide+=action==='next'?1:-1;renderHero();break
 case 'filter':category=i;list();break
 case 'detail':detail(e);break
 case 'bet':detail(e,i);break
 case 'amount':$('#stake').value=i;calc();break
 case 'help':help();break
 case 'wallet':case 'profile':await profile();break
 case 'ledger':await profile(b.dataset.filter);break
 case 'ledgerRefresh':await profile(historyFilter);break
 case 'ledgerNext':await profile(historyFilter,historyPage+25);break
 case 'ledgerPrev':await profile(historyFilter,Math.max(0,historyPage-25));break
 case 'login':case 'register':login(action==='register');break
 case 'rocket':await openRocket();break
 case 'fuel':$('#fuel').value=i;break
 case 'cash':await checkFlight(flightUI,true);break
 case 'close':dlg.close();break
 case 'save':
   busy=true
   try{state=await api({action:'save',id,saved:!e.saved});render();if(dlg.open)b.outerHTML=favorite(find(id));else toast(e.saved?'Убрано из избранного':'Добавлено в избранное')}
   catch(err){error(err.message)}finally{busy=false}
 }
})
dlg.onclose=()=>{if(dlg.open)return;endPreview();dlg.innerHTML='';adminPass='';stopFlight();stopGame()}
dlg.oncancel=e=>{if(busy)e.preventDefault()}
dlg.addEventListener('input',ev=>{if(ev.target.id==='stake')calc();$('#dialog .error').textContent=''})
dlg.addEventListener('submit',async ev=>{
 ev.preventDefault();if(busy)return
 const f=ev.target,data=Object.fromEntries(new FormData(f))
 busy=true;dlg.setAttribute('aria-busy','true')
 try{
   if(f.id==='design')return await saveDesign(f)
   if(f.id==='launch')return await launch(data)
   if(f.id==='promo'){
     state=await api({action:'redeem',code:data.code})
     render();promo(state.bonus.amount)
   }
   if(f.id==='bet'){
     state=await api({action:'bet',id:focusEvent,stake:Number($('#stake').value),choice:Number(f.dataset.i)})
     dlg.close();render();toast('Ставка принята')
   }
 }catch(err){error(err.message)}finally{busy=false;dlg.removeAttribute('aria-busy')}
})
$('#query').oninput=$('#sort').onchange=()=>state&&list()
async function load(){
 const before=state
 try{const data=await api();if(!busy&&!dlg.open&&before===state){state=data;render()}}
 catch(e){if(!state){mobileView(false);$('#grid').innerHTML='<div class="empty">События не загрузились. <a href="">Повторить</a></div>'}}
}

load()
setInterval(()=>{if(!document.hidden&&!busy&&!dlg.open)load()},30000)
const gameInfo={
 memory:['Звёздная память','Brain','Повторите 5 вспышек в том же порядке.'],
 math:['Устный счёт','Calculator','Решите три примера без ошибок.'],
 focus:['Найди лишнее','ScanEye','Найдите отличающийся знак на трёх полях.']
}
const earnButtons=()=>'<div class="earn">'+$('.heading .earn').innerHTML+'</div>'
let round=null
function stopGame(){
 if(round)clearTimeout(round.timer)
 round=null
}
function promo(amount=0){
 modal('Промокод',`<div class="giftPanel">${amount?coin:icon('Gift')}
 <div><strong>${amount?'+'+number(amount)+' ВасятТокинов':'Бонус к балансу'}</strong>
 <small>${amount?'Новый баланс · '+number(state.balance):'Каждый код действует один раз на аккаунт.'}</small></div></div>
 ${state.account?.role==='owner'?'<button class="owner" data-act="promoList">'+icon('Gift')+'Все коды и создание</button>':''}
 <p>Пробный код <b>DEMO</b> даёт 15 000 игровых монет один раз. Он действует только в этой копии.</p><form id="promo"><label>Введите промокод<input name="code" maxlength="100" placeholder="Ваш код" required autocorrect="off" autocomplete="off" spellcheck="false" autocapitalize="off"></label>
 <button class="wide primary">Активировать</button></form>
 ${state.redeemed.length?`<p class="historyLabel">Полученные бонусы</p><div class="history">${state.redeemed.map(n=>`<span>${icon('Check')}+${number(n)} ${coin}</span>`).join('')}</div>`:''}
 <button data-act="games" class="owner">${icon('Gamepad2')}К мини-играм</button>`)
}
function games(){
 modal('Мини-игры',`<p>Три бесплатные игры дают монеты за первые три победы в каждой игре за день.</p>
 <div class="gameList"><button class="gameCard" data-act="cases"><span class="gameArt">${icon('PackageOpen')}</span><span class="gameText"><strong>Кейсы и ключи</strong><small>Соберите восемь серий предметов.</small></span><span class="prize">80 шт.</span></button><button class="gameCard upgradeCard" data-act="upgrader"><span class="gameArt">${icon('ChevronsUp')}</span><span class="gameText"><strong>Апгрейдер</strong><small>Прокачайте предмет или продайте его за монеты.</small></span><span class="prize">${collection.length} шт.</span></button><button class="gameCard rocketCard" data-act="rocket"><span class="gameArt">${icon('Rocket')}</span><span class="gameText"><strong>Ракета</strong><small>Поставьте монеты и заберите их до крушения.</small></span><span class="prize">до ×30</span></button>${state.games.map(({game,amount,limit,wins})=>{
   const [name,art,desc]=gameInfo[game]
   return `<button data-act="play" data-game="${game}" class="gameCard ${game}">
    <span class="gameArt">${icon(art)}</span>
    <span class="gameText"><strong>${name}</strong><small>${desc}</small>
    <span class="progress">${Array.from({length:limit},(_,i)=>`<i class="${i<wins?'won':''}"></i>`).join('')} ${wins} из ${limit}</span></span>
    <span class="prize">${wins<limit?'+'+amount+' '+coin:'Практика'}</span></button>`
 }).join('')}</div><small>В бесплатных играх награды обновляются в 00:00 по Москве. На раунд даётся 10 минут. После трёх побед можно играть без наград.</small>
 <button data-act="promo" class="owner">${icon('Gift')}Ввести промокод</button>`)
}
async function startGame(game){
 if(!gameInfo[game])return
 busy=true;dlg.setAttribute('aria-busy','true')
 try{
   const {id,board}=await api({action:'start',game})
   const g=state.games.find(x=>x.game===game)
   modal(gameInfo[game][0],`<div class="roundLine"><span id="hint"></span><span class="prize">${g.wins<g.limit?'+'+g.amount+' '+coin:'Практика'}</span></div><div id="board" class="${game}"></div><button class="owner" data-act="games">${icon('Gamepad2')}К мини-играм</button>`)
   round={id,game,board,answer:[],ready:false}
   if(game==='memory')showPattern(round)
   else drawPuzzle()
 }catch(err){error(err.message)}finally{busy=false;dlg.removeAttribute('aria-busy')}
}
function showPattern(current){
 const board=$('#board')
 $('#hint').textContent='Запомните порядок вспышек'
 board.innerHTML=Array.from({length:9},(_,i)=>`<button disabled data-act="answer" data-i="${i}" aria-label="Звезда ${i+1}">${icon('Star')}</button>`).join('')
 let pos=0
 function blink(){
   if(current!==round)return
   if(pos===current.board.length){
     current.ready=true
     $('#hint').textContent='Повторите · 0 из 5'
     for(const tile of board.children)tile.disabled=false
     return
   }
   const tile=board.children[current.board[pos++]]
   tile.classList.add('flash')
   current.timer=setTimeout(()=>{
     tile.classList.remove('flash')
     current.timer=setTimeout(blink,200)
   },650)
 }
 current.timer=setTimeout(blink,900)
}
function drawPuzzle(){
 const {game,board,answer}=round
 const step=answer.length
 const item=board[step]
 const hint=game==='focus'?'Найдите лишнее':'Решите пример'
 $('#hint').textContent=hint+' · '+(step+1)+' из 3'
 if(game==='math'){
   $('#board').innerHTML=`<strong>${item.text} = ?</strong>`+item.choices.map((n,i)=>`<button data-act="answer" data-i="${i}">${n}</button>`).join('')
 }else{
   const [regular,other]=[['Sun','Sparkles'],['Diamond','Heart'],['Moon','Star']][step]
   $('#board').innerHTML=Array.from({length:16},(_,i)=>`<button data-act="answer" data-i="${i}" aria-label="Символ ${i+1}">${icon(i===item?other:regular)}</button>`).join('')
 }
 round.ready=true
}
async function answerGame(index){
 if(!round?.ready)return
 round.ready=false
 const {answer,game,board,id}=round
 answer.push(index)
 if(game==='memory'){
   const tile=$('#board').children[index]
   tile.textContent=answer.length;tile.disabled=true;tile.classList.add('chosen')
   $('#hint').textContent='Повторите · '+answer.length+' из 5'
 }
 if(answer.length<board.length){
   if(game==='memory')round.ready=true
   else drawPuzzle()
   return
 }
 busy=true
 $('#hint').textContent='Проверяем ответы…'
 try{
   state=await api({action:'finish',round:id,game,answer})
   render()
   const {won,amount,score,total,expected}=state.bonus
   const info=state.games.find(g=>g.game===game)
   const recap=game==='math'&&!won?'<p>'+board.map((q,i)=>q.text+' = '+q.choices[expected[i]]).join('<br>')+'</p>':''
   modal(gameInfo[game][0],`<div class="resultGame">${won?coin:icon('RefreshCw')}
   <h3>${won?(amount?'+'+number(amount)+' ВасятТокинов':'Все ответы верны!'):'Верно · '+score+' из '+total}</h3>
   <p>${won?(amount?'Баланс · '+number(state.balance):'Это была тренировка. Новые награды в 00:00 по Москве.'):'Попробуйте ещё раз. Монеты не списываются.'}</p>${recap}
   <small>Наград за сегодня · ${info.wins} из ${info.limit}</small></div>
   <button class="wide primary" data-act="play" data-game="${game}">${info.wins<info.limit?'Сыграть ещё':'Тренироваться без наград'}</button>
   <button class="owner" data-act="games">${icon('Gamepad2')}Все мини-игры</button>`)
 }catch(err){games();error(err.message)}finally{busy=false}
}
let historyPage=0,historyFilter=''
async function profile(filter='',offset=0,fresh=null){
 const player=state.account
 if(!player)return login()
 historyFilter=filter;historyPage=offset
 const tabs=[['','Все'],['in','Начисления'],['out','Списания']]
 modal('Личный кабинет',`
   <div class="balance personal">${coin}<div>
   <span class="playerName">${displayName(player)} ${player.verified?badge():''}</span>
   <small>@${esc(player.login)} · ${esc(player.method)}</small>
   ${roleTags(player.roles)}
   <strong id="myBalance">${number(state.balance)}</strong><small>ВасятТокины</small></div>
   </div>
   <div class="localLinks"><a href="https://vasyatokiny.majorapron1024.chatgpt.site/">Играть в своём аккаунте ↗</a> <button data-act="rank">${icon("Trophy")}Рейтинг</button>
    <button data-act="appearance">${icon('Palette')}Оформление</button>
   </div>
   ${earnButtons()}
   <div class="row"><h3>История операций</h3><button data-act="ledgerRefresh" aria-label="Обновить историю">${icon('RefreshCw')}</button></div>
   <div class="switchBar filtersLedger">${tabs.map(([v,label])=>`<button data-act="ledger" data-filter="${v}" class="${filter===v?'on':''}">${label}</button>`).join('')}</div>
   <div class="ledger" aria-live="polite"><p>Загружаем операции…</p></div>
   <div class="ledgerFooter"></div>
   <div class="profileLinks"><button data-act="page" data-i="1">${icon('Ticket')}Мои ставки</button><button data-act="page" data-i="2">${icon('Bookmark')}Избранное</button><button data-act="help">${icon('CircleHelp')}Правила</button></div>`)
 const content=$('.ledger')
 try{
   const ledger=fresh||await api({action:'ledger',filter,offset})
   if(!content.isConnected)return
   if(!fresh&&ledger.marks&&JSON.stringify([player.role,player.roles,player.verified,player.nickStyle])!==JSON.stringify([ledger.marks.role,ledger.marks.roles,ledger.marks.verified,ledger.marks.nickStyle])){
     Object.assign(player,ledger.marks)
     state.balance=ledger.balance
     render()
     return profile(filter,offset,ledger)
   }
   state.balance=ledger.balance
   renderWallet()
   $('#myBalance').textContent=number(state.balance)
   content.innerHTML=ledger.items.map(operation).join('')||'<p>Здесь появятся операции с монетами.</p>'
   $('.ledgerFooter').innerHTML=(offset?'<button data-act="ledgerPrev">Назад</button>':'')+(ledger.more?'<button data-act="ledgerNext">Дальше</button>':'')
 }catch{
   content.innerHTML='<p>Не удалось загрузить историю. Остальные функции кабинета доступны.</p><button class="owner" data-act="ledgerRefresh">Повторить</button>'
 }
}
function operation(item){
 const {kind,amount,moment,rate}=item
 let text=item.detail
 const labels={opening:'Стартовый баланс',bet:'Ставка',win:'Выигрыш',refund:'Возврат ставки',launch:'Ракета · ставка',cash:'Ракета · выплата',reward:'Мини-игра'}
 const symbols={opening:'Coins',bet:'Ticket',win:'Trophy',refund:'Undo2',launch:'Rocket',cash:'Rocket',reward:'Gamepad2'}
 if(kind==='reward'){
   if(text.startsWith('promo:')){labels.reward='Промокод';symbols.reward='Gift';text=''}
   else if(text.startsWith('debit:')){labels.reward='Списание владельцем';symbols.reward='Minus';text=''}
   else if(text.startsWith('grant:')){labels.reward='Начисление владельца';symbols.reward='Coins';text=''}
   else if(/^(chest|key):/.test(text)){
     const [kind,idx]=text.split(':')
     labels.reward=kind==='chest'?'Покупка кейса':'Покупка ключа'
     symbols.reward=kind==='chest'?'Box':'KeyRound';text=caseTypes[idx]?.name||''
   }
   else if(/^(buy|sell):/.test(text)){
     labels.reward=text.startsWith('buy:')?'Покупка предмета':'Продажа предмета'
     symbols.reward='Gem';text=collection.find(c=>c.price===Math.abs(amount))?.name||'Апгрейдер'
   }
   else text=gameInfo[text.split(':')[2]]?.[0]||'Награда'
 }
 if(kind==='launch'&&text==='Ставка')text=''
 const details=[text,rate?odd(rate):''].filter(Boolean).join(' · ')
 const when=moment?date(moment,true):kind==='opening'?'При создании аккаунта':'Дата не сохранена'
 return `<div class="operation ${amount>0?'plus':'minus'}"><span>${icon(symbols[kind])}</span><div><strong>${labels[kind]}</strong>
 ${details?`<small>${esc(details)}</small>`:''}<small>${esc(when)}</small></div><b>${amount>0?'+':'−'}${number(Math.abs(amount))} ${coin}</b></div>`
}
const badge=()=>`<span class="verified" role="img" aria-label="Подтверждённый аккаунт" title="Подтверждённый аккаунт">${icon('BadgeCheck')}</span>`
const manager=(action='create')=>(action==='settle'?canSettle:canCreate)(state.account?.role)
function roleTags(roles){
 if(!roles?.length)return ''
 return '<div class="roleTags">'+roles.map(key=>`<span class="roleTag ${key}">${roleTitles[key]}</span>`).join('')+'</div>'
}
const backButton='<button class="owner" data-act="profile">'+icon('UserRound')+'В кабинет</button>'
let playerSearch='',managedPlayers=[],managedOffset=0,managedScroll=0
async function ranking(tab='balance',manage=false,offset=0,search='',savedUser=''){
 if(manage)playerSearch=search
 busy=true
 try{
   const {rows,more}=await api({action:manage?'players':'standings',tab,offset,search})
   if(manage){managedPlayers=rows;managedOffset=offset}
   const bets=tab==='bets'
   modal(manage?'Управление игроками':'Рейтинг игроков',`
   ${manage?`<form id="playerSearch" class="inlineSearch"><input name="search" type="search" aria-label="Поиск игроков" placeholder="Имя или @юзернейм" maxlength="32" value="${esc(search)}"><button class="primary">Найти</button></form>
   ${search?'<button class="owner" data-act="players">Все игроки</button>':''}`:`
   <div class="switchBar"><button data-act="rank" data-tab="balance" class="${bets?'':'on'}">${icon('Coins')}По монетам</button><button data-act="rank" data-tab="bets" class="${bets?'on':''}">${icon('Ticket')}По ставкам</button></div>
   <p class="finePrint">${bets?'Количество ставок на события за всё время. При равенстве выше игрок с большей суммой ставок.':'Игроки с самым большим балансом ВасятТокинов.'}</p>`}
   <div class="standings">${rows.map((player,i)=>`<div class="rankRow ${manage?'manageRow':''} ${player.me?'self':''}">
   ${!manage?`<span class="place">${i<3?icon('Medal'):''}${i+1}</span>`:''}
   <div><strong>${displayName(player)} ${player.verified?badge():''}</strong>
   <small>${player.login?'@'+esc(player.login):'Игрок'}${player.me?' · Вы':''}${manage?' · '+esc(player.method||'ChatGPT'):''}</small>${roleTags(player.roles)}</div>
   <b>${number(bets?player.bets:player.balance)} ${bets?icon('Ticket'):coin}</b>
   ${manage&&player.user===savedUser?'<div role="status" class="roleSaved">Изменения сохранены</div>':''}
   ${manage?`<section class="manageActions" data-user="${esc(player.user)}" data-login="${esc(player.login)}" data-balance="${player.balance}">
    <button data-act="roleEditor" data-i="${i}">${icon('UserCog')}Роли и галочка</button>
    <button data-act="grant">${icon('Plus')}Начислить</button>
    <button class="debit" data-act="debit">${icon('Minus')}Списать</button>`:''}
   ${manage&&player.canReset?`<button data-act="resetPlayer" data-login="${esc(player.login)}" aria-label="Выдать код восстановления">${icon('KeyRound')}Код</button>`:''}${manage?'</section>':''}</div>`).join('')||(manage?'<p>Игроки не найдены.</p>':'<p>Ставок пока нет.</p>')}</div>
   ${manage?`<div class="ledgerFooter">${offset?'<button data-act="players" data-i="'+(offset-50)+'">Назад</button>':''}${more?'<button data-act="players" data-i="'+(offset+50)+'">Дальше</button>':''}</div>${backButton}`:more?'<small>Показаны первые 50 игроков.</small>':''}`)
   if(savedUser){
     dlg.scrollTop=managedScroll
     $('.roleSaved')?.scrollIntoView?.({block:'nearest'})
   }
 }catch(err){error(err.message)}finally{busy=false}
}

let flightUI=null
function stopFlight(){
 if(flightUI){
   clearTimeout(flightUI.poll)
   cancelAnimationFrame(flightUI.frame)
   flightUI=null
 }
}
const spaceship=`<svg class="ship" viewBox="0 0 80 112" aria-hidden="true">
 <defs>
 <linearGradient id="alloy"><stop stop-color="#b39ef6"/><stop offset=".47" stop-color="#fff"/><stop offset="1" stop-color="#7e68ca"/></linearGradient>
 <linearGradient id="visor" x2="0.5" y2="1"><stop stop-color="#90fcff"/><stop offset="1" stop-color="#3669fc"/></linearGradient>
 <linearGradient id="fire" x2="0" y2="1"><stop stop-color="white"/><stop offset=".4" stop-color="#ffe979"/><stop offset="1" stop-color="#fd5187"/></linearGradient>
 </defs>
 <g stroke="none">
 <path class="plume" fill="url(#fire)" d="M29 70Q23 88 40 112Q57 88 51 70Z"/>
 <path fill="#8949fa" d="M24 43Q3 55 6 79L28 67H52L74 79Q77 55 56 43Z"/>
 <path fill="url(#alloy)" d="M40 1Q11 25 25 67H55Q69 25 40 1"/>
 <path fill="#bd62ff" d="M40 1Q32 8 27 19Q40 15 53 19Q48 8 40 1"/>
 <rect x="25" y="65" width="30" height="8" rx="3" fill="#7954de"/>
 <circle cx="40" cy="38" r="13" fill="#352261"/><circle cx="40" cy="38" r="10" fill="url(#visor)"/>
 <path fill="#fff" d="M32 37Q37 27 44 31Z"/></g></svg>`
function sky(){
 return `<div class="sky"><div class="planet"></div>
 <svg class="trajectory" viewBox="0 0 100 100" preserveAspectRatio="none"><path pathLength="100" d="M13 85 Q65 83 87 14"/></svg>
 <div class="craft">${spaceship}</div>
 <div class="rocketMessage"><div id="phase">Готова к старту</div><strong id="rate">×1.00</strong><div id="yield">Только игровые монеты</div></div></div>`
}
function recentFlights(){
 return `<div class="recent">${state.flights.filter(f=>f.ended).slice(0,5).map(f=>`<span class="${f.payout?'got':'lost'}">${odd(f.multiplier)}</span>`).join('')}</div>`
}
async function openRocket(){
 busy=true
 try{
   state=await api();render()
   const active=state.flights.find(f=>!f.ended)
   if(!state.signed)return login()
   if(active)return inFlight(active,state.now)
   rocketLobby()
 }catch(err){error(err.message)}finally{busy=false}
}
function rocketLobby(done){
 const max=Math.min(MAX_STAKE,state.balance)
 modal('Ракета',`${sky()}${recentFlights()}
 <form id="launch">
 <label>Ставка <span>Баланс · ${number(state.balance)}</span><input id="fuel" name="stake" type="number" step="1" inputmode="numeric" min="1" max="${max}" value="${Math.min(done?.stake||100,max)}" required></label>
 <div class="quick">${[50,100,1000,max].map((n,j)=>`<button type="button" data-act="fuel" data-i="${n}" ${n>max?'disabled':''}>${j===3?'Макс.':number(n)}</button>`).join('')}</div>
 <label>Забрать автоматически<select name="target">${[125,150,175,200,250,300,400,500,750,1000,1500,2000,3000].map(n=>`<option value="${n}" ${n===(done?.target||3000)?'selected':''}>${odd(n)}${n===3000?' · максимум':''}</option>`).join('')}</select></label>
 <button class="wide primary" ${!max?'disabled':''}>${icon('Rocket')}Запустить ракету</button>
 </form>
 <p class="finePrint">Лимит ставки — 100 млн монет. Заберите монеты до крушения, иначе ставка сгорит. Сервер фиксирует коэффициент при получении запроса. При закрытии игры автовывод остаётся в силе.</p>
 <button class="owner" data-act="games">${icon('Gamepad2')}Все мини-игры</button>`)
 if(done){
   $('.sky').classList.add(done.payout?'success':'crashed')
   $('#rate').textContent=odd(done.multiplier)
   $('#phase').textContent=done.payout?'Монеты получены':'Крушение'
   $('#yield').textContent=done.payout?'Выплата · '+number(done.payout):'Ставка сгорела · −'+number(done.stake)
 }
}
async function launch(data){
 const id=crypto.randomUUID()
 try{
   const result=await api({action:'launch',stake:Number(data.stake),target:Number(data.target),id})
   updateFlight(result)
   inFlight(result.flight,result.now)
 }catch(err){
   await openRocket();error(err.message)
 }
}
function updateFlight({flight,balance}){
 state.flights=[flight,...state.flights.filter(f=>f.id!==flight.id)].slice(0,6)
 state.balance=balance
 renderWallet()
}
function inFlight(flight,now){
 modal('Ракета',`${sky()}<div class="row">Ставка <b>${number(flight.stake)} ${coin}</b></div>
 <div class="row">Автовывод <b>${odd(flight.target)}</b></div>
 <button disabled id="take" class="wide primary" data-act="cash">Подготовка…</button>
 <p class="finePrint">Коэффициент растёт до случайного момента крушения. Закрытие окна не отменяет полёт.</p>`)
 const ui=flightUI={id:flight.id,offset:now-performance.now(),sync:performance.now(),taking:false}
 const path=$('.trajectory path'),ship=$('.craft'),btn=$('#take'),rateEl=$('#rate'),phase=$('#phase'),amount=$('#yield')
 function paint(){
   if(ui!==flightUI)return
   const elapsed=performance.now()+ui.offset-flight.start
   const rate=Math.min(flight.target,Math.floor(100*Math.exp(Math.max(0,elapsed)/6000)))
   const point=Math.max(0,Math.min(1,Math.log(rate/100)/Math.log(flight.target/100)))
   const t=Math.sqrt(point)
   const x=13+104*t-30*t*t,y=85-4*t-67*t*t
   ship.style.left=x+'%';ship.style.top=y+'%'
   ship.style.transform='translate(-50%,-55%) rotate('+(66-44*t)+'deg)'
   path.style.strokeDashoffset=100-t*100
   const stale=performance.now()-ui.sync>2500
   const payout=Math.floor(flight.stake*rate/100)
   rateEl.textContent=odd(rate)
   phase.textContent=stale?'Проверяем связь…':elapsed<0?'Старт через '+Math.ceil(-elapsed/1000):rate===flight.target?'Проверяем итог…':'В полёте'
   amount.textContent='Возможная выплата · '+number(payout)
   btn.disabled=elapsed<0||ui.taking
   btn.textContent=ui.taking?'Проверяем…':elapsed<0?'Подготовка…':'Забрать · '+number(payout)
   ui.frame=requestAnimationFrame(paint)
 }
 paint()
 ui.poll=setTimeout(()=>checkFlight(ui,false),400)
}
async function checkFlight(ui,cash){
 if(!ui||ui!==flightUI||ui.taking)return
 if(cash){ui.taking=true;clearTimeout(ui.poll);$('#take').disabled=true}
 try{
   const res=await api({action:cash?'cash':'flight',id:ui.id})
   if(ui!==flightUI||(!cash&&ui.taking))return
   updateFlight(res)
   if(res.flight.ended)return rocketLobby(res.flight)
   ui.sync=performance.now();ui.offset=res.now-ui.sync
 }catch(err){if(ui===flightUI&&cash)error('Проверяем итог на сервере. Если полёт продолжается, нажмите ещё раз.')}
 if(ui===flightUI&&(cash||!ui.taking)){
   ui.taking=false
   clearTimeout(ui.poll);ui.poll=setTimeout(()=>checkFlight(ui,false),420)
 }
}
// Original vector items. Geometry is shared by the finishes in each family.
let artSerial=0
function itemArt(item){
 const {type,finish}=item,[,a,b]=finishes[finish],u='art'+(++artSerial)
 const paint=k=>'url(#'+u+k+')'
 const path=(d,k='gem',extra='')=>`<path d="${d}" fill="${k.startsWith('#')?k:paint(k)}" ${extra}/>`
 const light=d=>path(d,'#ffffffaa'),dark=d=>path(d,'#080c3880')
 const gem=d=>path(d)+path(d,'grain')
 const dot=(x,y,r,k='gem')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${paint(k)}"/>`
 const spin=(n,body)=>Array.from({length:n},(_,i)=>`<g transform="rotate(${i*360/n} 80 58)">${body}</g>`).join('')
 const mirror=body=>body+'<g transform="translate(160 0) scale(-1 1)">'+body+'</g>'
 const blade=(body,angle=-32)=>`<g transform="rotate(${angle} 80 58)">${body}</g>`
 const grip=(n=6)=>path('M6 52H'+(10+n*6)+'V64H6Z','iron')+
  Array.from({length:n},(_,i)=>`<rect x="${9+i*6}" y="51" width="5" height="14" rx="1.7" fill="${paint(i%3?'night':'gem')}"/>`).join('')+
  path('M7 49V67L0 63V53Z','iron')
 const crystal=gem('M80 5L110 28 120 67 80 109 40 67 50 28Z')+
  dark('M40 67L67 60 80 109ZM50 28L80 5 67 60ZM93 60L110 28 120 67 80 109Z')+
  light('M50 28L67 60 40 67ZM67 60L80 5 93 60ZM93 60L120 67 110 28Z')+
  path('M80 109L67 60H93Z','#f0ffff46')
 const guard=path('M37 33L52 45V71L37 83 42 61V55Z','iron')+dot(46,58,9,'night')+dot(46,58,6)
 const relic=(x,y,r)=>dot(x,y,r+3,'iron')+dot(x,y,r+1,'night')+dot(x,y,r)+
  light(`M${x-r*.72} ${y-r*.1}q${r*.15} ${-r*.75} ${r*.9} ${-r*.64}l${-r*.22} ${r*.2}Z`)
 const butt=path('M4 43H48L43 64 21 66 8 79H4Z','night')+gem('M8 46H43L29 58 7 66Z')+
  path('M39 59L55 60 49 84H34Z','iron')+dark('M39 67L51 70 48 81H37Z')
 const barrel=path('M79 40H154V50H79Z','iron')+path('M140 37H156V53H140Z','night')
 const core=gem('M32 36H104L112 43 103 58 79 60 66 66 31 60Z')+
  dark('M35 59H77L90 39 104 42 100 58 73 66Z')+path('M38 40H81L73 50H34Z','night')+light('M37 37H104L84 41H40Z')
 const wing=gem('M79 60Q45 57 8 6L14 44 31 58 17 54 30 77 48 83 36 85 59 103 80 82Z')+
   dark('M8 6L36 42 80 72 73 82 35 59 17 54 31 58 14 44ZM30 77L58 76 80 82 36 85 48 83Z')+
   light('M8 6L31 43 59 62 25 46ZM20 58L36 72 62 75 29 75Z')
 const extra=[
  ()=>spin(8,gem('M69 30L80 1 88 30 80 24Z')+light('M80 1L80 24 69 30Z'))+dot(80,58,39,'iron')+dot(80,58,35,'night')+
    gem('M33 58Q80 2 127 58Q80 111 33 58Z')+dot(80,58,23,'night')+relic(80,58,17)+path('M80 42L88 58 80 74 73 58Z','night')+light('M66 51L78 47 74 55Z'),
  ()=>blade(butt+barrel+path('M68 55H86L92 88 75 93Z','iron')+gem('M73 66H86L90 85 78 87Z')+
    path('M56 34V26H85V34Z','iron')+core+relic(54,48,6)+gem('M110 35H133V54H105Z'),-17),
  ()=>mirror(wing)+path('M80 21L103 64 80 109 57 64Z','iron')+gem('M80 28L96 64 80 103 64 64Z')+dark('M80 28V103L64 64Z')+relic(80,64,10),
  ()=>blade(butt+barrel+path('M71 31L151 27 140 38H82ZM77 58L139 52 151 64H68Z','iron')+
    gem('M69 29L137 32 149 18 143 37 67 43ZM78 51H143L151 76 128 60 77 69Z')+core+relic(74,49,13)+light('M86 46H151V48H86Z'),-22),
  ()=>mirror(path('M80 32Q55 13 14 20V92Q45 82 80 104Z','night')+path('M80 28Q54 9 19 14V85Q45 80 80 99Z','iron')+
    gem('M80 25Q50 2 25 11V77Q50 74 80 94Z')+dark('M80 25L71 28V88L80 94Z')+
    light('M31 25L62 31V35L31 28ZM31 37L53 40V44L31 40ZM31 60L59 66V70L31 63Z'))+relic(80,58,19)+path('M80 43L88 59 80 73 72 59Z','iron'),
  ()=>blade(path('M40 43H70L59 95 19 103Q9 92 33 70Z','night')+gem('M42 57L57 62 48 90 23 95 28 81Z')+
    path('M32 30H148V54H80L71 67H37Z','iron')+gem('M72 23H139V50H73Z')+path('M79 39H149V47H79Z','night')+
    path('M127 14H135V24H125Z','iron')+relic(59,47,19)+spinCylinder(),-18),
  ()=>mirror(path('M80 50L8 16 31 73 80 98Z','iron')+gem('M80 55L19 28 37 65 80 92Z')+
    dark('M19 28L56 61 80 59 80 90 37 65Z')+gem('M38 14L74 43 65 67 48 59Z')+light('M38 14L74 43 56 39Z'))+
    path('M80 3L103 54 80 109 57 54Z','iron')+gem('M80 10L96 54 80 103 64 54Z')+light('M80 10V54H64Z')+relic(80,57,9),
  ()=>blade(gem('M6 38L84 49V58L5 53ZM5 66L84 58V70L7 81Z')+path('M78 52H154L122 67H78Z','iron')+
    gem('M87 52L154 51 115 61H87Z')+dark('M10 41L67 49V52L10 49ZM10 68L67 64V68L10 76Z')+relic(77,59,8),-25),
  ()=>blade(grip(16)+path('M81 41L111 36 151 12 135 52 145 73 124 90 83 75Z','iron')+
    gem('M87 49L111 43 146 20 130 49 139 71 122 83 88 72Z')+dark('M89 69L128 45 140 69 122 84Z')+relic(117,59,20),-33),
  ()=>blade(butt+barrel+path('M76 58H90V86H75ZM54 28H63V42H54ZM84 28H93V42H84Z','iron')+core+
    path('M41 16H101V30H41Z','night')+gem('M40 12H54V34H40ZM88 9H107V35H88Z')+light('M55 18H88V21H55Z')+
    path('M97 56L126 89H120L94 64 80 92H74Z','iron'),-14),
  ()=>mirror(gem('M80 35L58 29 22 5 31 48 24 64 51 85 80 110Z')+
    dark('M22 5L42 61 58 30ZM24 64L57 69 80 110 51 85Z')+
    path('M31 16L50 32 40 42ZM40 52L74 62 65 77 47 69Z','night')+light('M44 57L68 64 62 68Z'))+
    path('M69 88H91L80 98Z','night')+relic(80,39,9),
  ()=>blade(path('M27 29L50 43 53 12 72 9 77 25 85 5 101 12 102 35 116 19 133 33 121 72 103 101 62 109 32 84 15 43Z','night')+
    gem('M23 39L44 45 53 59 60 35 77 36 87 28 107 41 125 35 111 73 72 91 45 77Z')+
    path('M46 81L111 65 109 87 56 106Z','iron')+gem('M54 85L105 73 101 84 59 99Z')+relic(81,57,14),-10),
  ()=>mirror(wing+gem('M80 73Q62 93 47 104L79 95Z'))+gem('M80 109Q93 70 92 45L108 35 89 33 82 10 70 37 65 70Z')+
    light('M80 109L82 10 72 40 65 70Z')+dot(85,39,3,'night')+relic(80,67,8),
  ()=>blade(butt+path('M58 31H152V57H57Z','night')+path('M89 34H154V44H89Z','iron')+core+
    gem('M90 46H136L129 65H97Z')+dark('M94 51H134L131 58H95Z')+path('M140 28H154V59H140Z','iron'),-20),
  ()=>spin(6,path('M62 36L80 4 98 36 80 46Z','iron')+gem('M67 32L80 11 92 32 80 43Z')+
    dark('M80 11L92 32 80 43Z'))+relic(80,58,25)+spin(3,light('M80 35L91 56 80 50 69 56Z')),
  ()=>mirror(path('M15 28H76V45H39V73H68V84H26Z','iron')+dot(28,32,21,'night')+relic(28,32,12)+
    dot(36,80,20,'night')+relic(36,80,12))+gem('M80 20L119 51 102 91 80 106 58 91 41 51Z')+
    dark('M41 51H119L80 106Z')+relic(80,58,21)+light('M64 49H96L92 55H68Z')
  ,()=>spin(8,path('M77 26L80 3 84 26Z','iron'))+dot(80,58,43,'iron')+dot(80,58,40,'night')+
    spin(4,gem('M62 36L80 19 98 37 83 55 80 38 76 53Z')+light('M62 36L80 19V38Z'))+relic(80,58,16),
  ()=>blade(grip(16)+path('M93 50Q141 53 157 12Q161 58 112 72L101 90Z','iron')+
    gem('M89 45Q131 51 157 12Q147 50 110 64L98 79Z')+dark('M101 56Q130 51 147 36L107 66 98 79Z')+relic(105,55,7),-20),
  ()=>dot(80,67,43,'iron')+dot(80,67,39)+dot(80,67,32,'night')+
    path('M80 107A40 40 0 0 1 43 52L59 52A29 29 0 0 0 80 98Z','iron')+
    gem('M46 23L61 5H99L114 23 80 61Z')+light('M46 23L74 9 66 23 80 61Z')+dark('M80 61L94 23H114Z'),
  ()=>mirror(gem('M80 25L47 28 17 4 25 57 43 70 52 93 80 109Z')+
    path('M32 43L71 53 64 68 45 63Z','night')+light('M34 47L66 55 58 58ZM21 13L50 35 62 30Z')+
    dark('M41 69L64 78 80 109 52 93Z')+path('M54 68L64 100 59 78Z','iron'))+relic(80,31,11),
  ()=>spin(3,gem('M80 2L112 48 94 46 80 27 66 46 48 48Z')+light('M80 2V27L48 48Z'))+
   dot(80,58,25,'iron')+dot(80,58,22,'night')+gem('M82 34L64 60H78L73 82 96 53H83Z'),
  ()=>mirror(gem('M80 100Q20 110 34 21L21 6 55 20Q25 84 80 78Z')+
    light('M42 25V73H45V25ZM56 28V88H59V28ZM70 30V81H73V30Z')+
    path('M80 27L34 16 41 30 80 35Z','iron'))+relic(80,89,13),
  ()=>Array.from({length:9},(_,i)=>`<g transform="rotate(${(i-4)*14} 80 104)">`+
    gem('M80 105L67 14 82 3 94 14Z')+dark('M80 105V12L94 14Z')+
    light('M70 18L82 10 92 18 82 14Z')+'</g>').join('')+relic(80,103,7),
  ()=>path('M62 18L68 3H92L98 18 92 21 86 9H74L68 21Z','iron')+
    gem('M80 13L125 34 112 91 80 112 48 91 35 34Z')+dark('M80 112L48 91 35 34H125L112 91Z')+
    path('M38 31H122V41H38ZM49 85H111V93H49Z','iron')+relic(80,63,19)+light('M81 44L69 66 79 77 91 68Z'),
  ()=>mirror(gem('M80 107L24 53 26 25 45 9 65 9 80 29Z')+dark('M80 107L49 50 26 25 24 53Z')+
    light('M28 34L49 16H62L51 23ZM80 29L67 51 80 107Z'))+relic(80,53,13),
  ()=>blade(path('M17 16L137 60 17 101 120 59Z','iron')+gem('M9 10Q99 7 125 43L143 59 125 73Q99 111 9 106L50 88Q97 92 112 58Q97 24 50 28Z')+
   dark('M11 11Q109 14 122 59Q94 26 50 28ZM9 106L50 88Q97 92 112 58Q113 99 9 106Z')+path('M2 54H133L128 45 159 58 128 72 133 62H2Z','iron')+relic(111,58,10),-10),
  ()=>mirror(gem('M33 8H80V109H33L56 83 72 57 40 27Z')+path('M31 9H80V19H31ZM31 96H80V106H31Z','iron')+
   dark('M38 19H80V58L65 41H51ZM80 60L71 84 50 96H80Z')+light('M53 33H80V56Z'))+relic(80,58,5),
  ()=>spin(5,gem('M80 1L92 43 80 63 68 43Z')+light('M80 1V57L68 43Z'))+relic(80,58,17),
  ()=>mirror(path('M80 9H47L64 30Q12 66 59 101L48 111H80Z','iron')+
    gem('M80 19H60L71 32Q28 69 62 98H80Z')+dark('M73 33Q51 72 80 96L61 98Q29 68 73 33Z')+
    path('M61 35Q21 17 37 68L47 80 50 67Q23 31 60 42Z','iron'))+relic(80,66,15),
  ()=>blade(grip()+path('M41 51L160 58 42 65Z','iron')+gem('M43 49L155 58 43 58Z')+
    gem('M40 23L56 33 49 53 66 80 49 96 31 74 40 58 27 29Z')+relic(46,57,9),-30),
  ()=>mirror(wing+gem('M80 24L61 4 57 45 46 56 68 87 80 101Z')+
    dark('M80 74L58 53 50 58 80 101Z')+light('M59 49L76 54 70 59Z')+
    path('M64 63L69 88 71 69Z','iron'))+relic(80,35,8),
  ()=>dot(80,58,44,'iron')+dot(80,58,41)+dark('M43 75Q102 85 114 33Q137 92 80 100Z')+
    light('M48 53Q50 20 86 24Q59 36 48 53Z')+path('M29 59Q-4 108 95 59Q154 24 122 27Q176 15 106 64Q-5 119 29 59Z','iron')+relic(83,51,10)
 ]
 function spinCylinder(){
   return Array.from({length:6},(_,i)=>`<g transform="rotate(${i*60} 59 47)">${dot(59,35,3,'night')}</g>`).join('')
 }
 const bodies=type<16?[
  blade(grip()+guard+gem('M51 46H121L157 58 110 72H51L59 63Z')+dark('M51 46L86 58H157L110 72H51L59 63Z')+light('M51 46H121L150 56 117 50 72 51Z')+path('M54 68H104L157 58 110 72H51Z','iron')),
  mirror(gem('M80 6L53 14 38 32 34 60 41 86 66 105 80 101Z')+
   dark('M80 8L59 24 48 41 37 53 38 32 53 14ZM41 78L68 95 73 84 80 81V102L66 105 41 86Z')+
   path('M80 48L42 39 48 62 70 70 80 64Z','night')+light('M45 43L80 51V54L50 49ZM43 68L64 78 69 91Z')+
   path('M80 65L74 72 66 100 80 94Z','iron')+gem('M40 53L20 21 29 66 41 83Z')+light('M40 53L20 21 37 60Z')),
  blade(grip(16)+path('M103 50H148V66H103Z','iron')+
   gem('M93 8Q123 28 150 22L141 44 131 50V67L141 72 150 95Q123 88 93 108L105 78 95 65V51L105 38Z')+
   dark('M93 8L123 38 137 36 123 58 138 77 123 78 93 108 105 78 95 65V51L105 38Z')+
   path('M93 8Q123 28 150 22L141 31Q114 31 93 8M93 108Q123 88 150 95L141 85Q114 85 93 108','iron')+dot(115,58,12,'night')+dot(115,58,8),-17),
  blade(path('M23 45H65V60L49 70 46 99H15L11 92 25 61Z','night')+
   gem('M28 64H48L39 93H17Z')+dark('M23 80L39 93H17Z')+
   path('M56 59Q57 81 78 65V55H82V68Q64 88 51 71Z','iron')+
   path('M14 33H132V56H114L97 65H26L20 54H8Z','iron')+
   gem('M21 25H129L141 32V48L88 49 76 57H15L23 43H9Z')+
   path('M98 31H148V45H88Z','night')+light('M21 25H129L133 28H33L22 40H13Z')+
   dark('M53 41L91 35 76 57H28Z')+
   path('M32 17H48L52 25H29ZM116 18H124L127 25H114Z','night')+dot(36,43,7,'iron')+dot(36,43,5),-18),
  blade(grip(6)+path('M45 49Q119 56 165 34Q146 69 45 63Z','iron')+gem('M45 49Q119 56 165 34Q146 62 45 59Z')+path('M39 41L51 39 49 77 40 76Z','night')+light('M47 58Q135 62 162 37Q136 65 47 61Z')),
  crystal,
  blade(grip(14)+path('M42 60L97 7 110 5 99 24 77 43V73L99 92 110 111 97 109Z','iron')+
   gem('M103 2L97 21 78 46 70 58 78 70 97 95 103 114 87 108 53 67 52 50 87 8Z')+
   dark('M103 2L64 58 103 114 87 108 53 67 52 50 87 8Z')+
   path('M41 54H124L117 44 157 58 117 72 124 62H41Z','iron')+gem('M45 56H133L157 58 123 63 130 60H45Z')+dot(64,58,9,'night')+dot(64,58,5),-26),
  path('M80 3L129 22 121 72 104 94 80 111 56 94 39 72 31 22Z','iron')+gem('M80 10L122 27 114 70 97 91 80 103 63 91 46 70 38 27Z')+
   dark('M80 10V103L63 91 46 70 38 27Z')+mirror(path('M80 79L54 57 49 33 80 50 64 48 80 67Z','iron'))+
   path('M80 26L91 53 80 86 69 53Z','night')+gem('M80 33L86 53 80 70 74 53Z')+light('M80 33L80 53 74 53Z'),
  blade(grip(16)+path('M90 13H144V103H90Z','iron')+gem('M83 23L93 12H133L146 23V93L133 104H93L83 93Z')+dark('M83 23L93 12V103L83 93ZM128 15L146 23V93L128 100Z')+
   path('M80 32H151V42H80ZM80 74H151V84H80Z','night')+dot(113,58,18,'iron')+dot(113,58,14)+light('M104 60L116 45 113 55H123L107 72 111 60Z'),-26),
  blade(grip()+dot(10,58,14,'iron')+dot(10,58,9,'night')+gem('M44 58L71 32 158 58 71 84Z')+
   dark('M44 58H158L71 84Z')+light('M44 58L71 32 158 58 71 39ZM71 39L86 58H61Z')+path('M71 48L80 58 71 68 62 58Z','night')),
  blade(grip(19)+gem('M116 22L154 16 132 45Q114 94 37 107Q101 76 105 41Z')+
   dark('M116 22L154 16 109 65 87 75 105 41Z')+path('M37 107Q114 94 132 45L154 16Q124 97 37 107Z','iron')+dot(118,48,13,'night')+dot(118,48,9),-34),
  mirror(gem('M80 12L55 52 17 26 35 89 80 98Z')+dark('M80 12L55 52 70 74 80 81ZM17 26L35 89 51 79Z')+
   path('M32 80L80 87V101L35 94Z','iron')+dot(17,26,6,'iron'))+dot(80,13,7)+path('M80 39L97 63 80 88 63 63Z','iron')+gem('M80 46L91 63 80 80 69 63Z')+light('M80 46V63H69Z'),
  blade(path('M12 41L73 46 88 68 34 64 18 71Z','night')+dot(15,54,18,'iron')+dot(15,54,12,'night')+dot(15,54,9)+
   gem('M36 49L79 48 81 61 46 57Z')+gem('M70 37Q142 37 145 109Q124 69 74 67L85 57Z')+
   dark('M70 37Q119 59 145 109Q124 69 74 67L85 57Z')+light('M70 37Q142 37 145 109Q138 48 76 42Z')+path('M75 41L90 64 75 74 80 55Z','iron'),-32),
  blade(grip(13)+path('M73 49L99 23 128 23V32H104L85 55V61L104 84H128V93H99L73 67Z','iron')+
   gem('M81 52H129L124 41 161 58 124 75 129 64H81ZM114 27L148 9 135 34H114ZM114 89L148 107 135 82H114Z')+
   dark('M81 58H161L124 75 129 64H81ZM114 27L148 9 135 34ZM114 89L148 107 135 82Z')+dot(82,58,9,'iron')+dot(82,58,6),-29),
  spin(5,gem('M65 47L87 1 91 31 106 45 86 60Z')+light('M65 47L87 1 75 41Z')+dark('M87 1L91 31 106 45 73 48Z'))+dot(80,58,22,'iron')+dot(80,58,17,'night')+dot(80,58,11)+dot(80,58,6,'night'),
  blade(grip()+gem('M47 41L126 47 160 58 126 69 47 75Z')+dark('M47 58H160L126 69 47 75Z')+
   light('M47 41L126 47 160 58 125 50 47 47ZM47 57H142L47 60Z')+
   path('M34 22L68 38 50 43V73L68 78 34 94 42 64V52Z','iron')+guard)
 ]:null
 const pattern=['M0 0L12 12M-6 6L6 18M6 -6L18 6','M0 6L6 0 12 6 6 12Z','M0 3H8V9H12','M0 8L6 3 12 8','M3 3H7V7H3Z'][Math.floor(finish/4)%5]
 const grad=(k,colors)=>`<linearGradient id="${u+k}" x2=".28" y2="1">${colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`
 return `<svg class="skin" viewBox="0 0 160 116" aria-hidden="true"><defs>
 ${grad('gem',['#fff',`hsl(${a} 100% 74%)`,`hsl(${a} 96% 52%)`,`hsl(${b} 92% 43%)`,`hsl(${b} 100% 75%)`])}
 ${grad('iron',['#fff','#9dadd5','#f2fbff','#6b7291','#c4d2ec'])}
 ${grad('night',['#545675','#202138','#080e22','#484664'])}
 <pattern id="${u}grain" width="12" height="12" patternUnits="userSpaceOnUse"><path d="${pattern}" stroke="#fff" opacity=".23" stroke-width="1.3"/></pattern>
 </defs><g stroke="none">${bodies?bodies[type]:extra[type-16]()}</g></svg>`
}
let forge
const itemColor=c=>'hsl('+finishes[c.finish][1]+' 95% 70%)'
const itemPrice=c=>number(c.price)+' '+coin
const itemHint=c=>`<span class="skinName">${c.name}</span><b>${itemPrice(c)}</b>`
const forgeButton=(action,text,attr='')=>`<button data-act="forge" data-cmd="${action}" ${attr}>${text}</button>`
function setInput(item,id){
 const c=!id&&collection[item].caseId!==undefined?byPrice[0]:collection[item]
 forge.base=c
 forge.id=id
 forge.target=byPrice.find(o=>o.price>=c.price*2)||byPrice.at(-1)
 if(c===forge.target)forge.target=null
}
function refreshPocket(data){
 forge.items=data.items
 state.balance=data.balance
 renderWallet()
}
async function openUpgrader(selectedId){
 busy=true
 try{
   forge={items:[],message:'',set:-1}
   if(state.signed)refreshPocket(await api({action:'locker'}))
   const owned=forge.items.find(i=>i.id===selectedId)||forge.items[0]
   setInput(owned?.item??0,owned?.id)
   modal('Апгрейдер',`<div id="forge"><div id="machine"></div><div id="picker"></div></div>`)
   showMachine()
   picker(owned?'bag':'shop')
 }catch(err){error(err.message)}finally{busy=false}
}
function showMachine(){
 const {base,target,id,items,message}=forge
 const pct=target?100*chance(base.id,target.id):0
 const value=pct===0?'—':(pct<0.01?'&lt;0,01':pct>99.99?'&gt;99,99':Number(pct.toFixed(2)).toLocaleString('ru-RU'))+'%'
 const slot=(c,label,cmd)=>forgeButton(cmd,`<small>${label}</small>${c?itemArt(c)+itemHint(c):'<strong>Максимальный уровень</strong>'}`,
   `class="slot" style="--metal:${c?itemColor(c):'var(--accent)'}" ${!c?'disabled':''}`)
 $('#machine').innerHTML=`
 <div class="forgeTop">${state.signed?`<b>${number(state.balance)} ${coin}</b>`:'<button data-act="login">Войти в кабинет</button>'}
 ${forgeButton('bag',icon('Package')+'Инвентарь · '+items.length)}</div>
 <div class="machinePanel">
 ${slot(base,id?'Ваш предмет':'К покупке',id?'bag':'shop')}
 <div class="meter" style="--chance:${pct}%"><div class="hand"></div><strong>${value}</strong><small>Шанс</small></div>
 ${slot(target,'Цель','target')}
 </div>
 <div class="multiples">${[1.5,2,3,5,10].map(n=>forgeButton('multiple','×'+String(n).replace('.',','),`data-n="${n}" ${base.price*n>byPrice.at(-1).price?'disabled':byPrice.find(o=>o.price>=base.price*n)===target?'class="on"':''}`)).join('')}</div>
 <div class="forgeActions">${!state.signed?'<button class="primary" data-act="login">Войти для игры</button>':
 id?forgeButton('upgrade',icon('ChevronsUp')+'Улучшить',`class="primary" ${!target?'disabled':''}`)+forgeButton('sell','Продать за '+itemPrice(base),'class="secondary"'):
 forgeButton('buy',icon('ShoppingBag')+'Купить за '+itemPrice(base),`class="primary" ${base.price>state.balance?'disabled':''}`)}</div>
 <div class="notice" role="status">${message?'<div>'+message+'</div>':''}${state.signed&&!id&&base.price>state.balance?'Недостаточно монет. Выберите более дешёвый предмет.':
 !target?'Это самый дорогой предмет коллекции.':id?'При успехе получите цель, при неудаче потеряете свой предмет.':'Купите предмет или выберите его в инвентаре. При неудаче он сгорит.'}</div>`
}
function picker(mode){
 if(mode!==forge.mode)forge.set=-1
 forge.mode=mode
 forge.page=0
 $('#picker').innerHTML=`<div class="switchBar">
 ${[['shop','Магазин'],['bag','Инвентарь'],['target','Цель']].map(([key,title])=>forgeButton(key,title,`class="${mode===key?'on':''}"`)).join('')}</div>
 <div class="setTabs">${['Все',...sets.slice(0,mode==='bag'?5:4)].map((name,i)=>forgeButton('set',name,`data-n="${i-1}" aria-pressed="${i-1===forge.set}"`)).join('')}</div>
 <div class="forgeSearch">
 <input id="itemQuery" aria-label="Поиск по названию" type="search" placeholder="Поиск предметов">
 <select id="rarity" aria-label="Редкость"><option value="">Все редкости</option>${grades.map((g,i)=>`<option value="${i}">${g}</option>`).join('')}</select>
 <select id="priceOrder" aria-label="Сортировка по цене"><option value="1">Сначала дешёвые</option><option value="-1">Сначала дорогие</option></select>
 </div><div id="shelf"></div>`
 $('#itemQuery').oninput=$('#rarity').onchange=$('#priceOrder').onchange=()=>{forge.page=0;shelf()}
 shelf()
}
function shelf(){
 const {mode,items,base,target,id,page}=forge
 const q=$('#itemQuery').value.toLowerCase().trim(),rarity=$('#rarity').value
 const list=(mode==='bag'?items.map(i=>({...collection[i.item],key:i.id})) :byPrice)
  .filter(c=>(forge.set===-1||setOf(c)===forge.set)&&(mode!=='target'||c.price>base.price)&&(rarity===''||c.grade===Number(rarity))&&c.name.toLowerCase().includes(q))
  .sort((a,b)=>(a.price-b.price)*Number($('#priceOrder').value))
 const size=12,selected=mode==='target'?target:base
 const controls=`<div class="shelfTop"><small>${mode==='bag'?'У вас':mode==='shop'?'В магазине':'Дороже вашего'} · ${list.length}</small>
 ${list.length>size?`<div>${forgeButton('prev',icon('ChevronLeft'),'aria-label="Предыдущая страница" '+(page?'':'disabled'))}
 ${page+1} / ${Math.ceil(list.length/size)}
 ${forgeButton('next',icon('ChevronRight'),'aria-label="Следующая страница" '+((page+1)*size>=list.length?'disabled':''))}</div>`:''}</div>`
 $('#shelf').innerHTML=controls+'<div class="itemGrid">'+list.slice(page*size,(page+1)*size).map(c=>{
   const picked=mode==='bag'?c.key===id:selected?.id===c.id&&(mode==='target'||!id)
   return forgeButton('pick',(setOf(c)?'<span class="itemSet">'+sets[setOf(c)]+'</span>':'<span class="itemSet">Классика</span>')+itemArt(c)+itemHint(c),
     `class="skinCard" aria-pressed="${picked}" style="--metal:${itemColor(c)}" data-n="${c.id}" data-key="${c.key||''}"`)
 }).join('')+'</div>'+(!list.length?(mode==='bag'&&!items.length?`<p>Инвентарь пуст. Выберите первый предмет в магазине.</p>${forgeButton('shop','В магазин','class="owner"')}`:'<p>Подходящих предметов нет.</p>'):'')
}
async function forgeAction(b){
 const cmd=b.dataset.cmd,n=Number(b.dataset.n),{id,base,target,mode}=forge
 $('#dialog .error').textContent=''
 if(['shop','bag','target'].includes(cmd)){
   picker(cmd)
   if(b.closest('#machine'))$('#picker').scrollIntoView?.({block:'nearest'})
   return
 }
 if(cmd==='set'){
   forge.set=n;forge.page=0
   document.querySelectorAll('.setTabs button').forEach(el=>el.setAttribute('aria-pressed',el===b))
   return shelf()
 }
 if(cmd==='prev'||cmd==='next'){forge.page+=cmd==='next'?1:-1;return shelf()}
 if(cmd==='pick'||cmd==='multiple'){
   forge.message=''
   if(cmd==='multiple')forge.target=byPrice.find(o=>o.price>=base.price*n)
   else if(mode==='target')forge.target=collection[n]
   else setInput(n,b.dataset.key||null)
   showMachine();shelf()
   dlg.scrollTop=0
   return
 }
 if(cmd==='sell'){
   $('.forgeActions').innerHTML=forgeButton('confirmSale','Подтвердить продажу · '+itemPrice(base),'class="primary"')+forgeButton('cancel','Отмена','class="secondary"')
   return
 }
 if(cmd==='cancel')return showMachine()
 if(!['buy','upgrade','confirmSale'].includes(cmd))return
 busy=true
 dlg.setAttribute('aria-busy','true')
 const action=cmd==='confirmSale'?'sell':cmd
 const requestId=action==='buy'?(forge.purchaseId??=crypto.randomUUID()):id
 try{
   const result=await api({action,id:requestId,item:base.id,target:target?.id})
   if(action==='upgrade'){
     $('.notice').textContent='Идёт улучшение…'
     const hand=$('.hand')
     if(design.motion!=='reduced'&&hand.animate&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
       await hand.animate([{transform:'rotate(0)'},{transform:`rotate(${1080+360*result.roll}deg)`}],{duration:1600,easing:'cubic-bezier(.15,.55,.18,1)',fill:'forwards'}).finished
   }
   refreshPocket(result)
   forge.purchaseId=null
   if(action==='buy'){
     forge.id=requestId
     forge.message='<strong class="got">Покупка в инвентаре.</strong>'
   }else if(result.won){
     setInput(target.id,id)
     forge.message='<strong class="got">Успех! '+target.name+' в инвентаре.</strong>'
   }else{
     const owned=forge.items[0]
     setInput(owned?.item??base.id,owned?.id)
     forge.message=action==='sell'?'<strong class="got">Предмет продан. +'+number(base.price)+' монет</strong>':
       '<strong class="lost">Неудача. '+base.name+' сгорел.</strong>'
   }
   showMachine()
   picker(forge.id&&forge.target?'target':forge.id?'bag':'shop')
   dlg.scrollTop=0
 }catch(err){
   $('.notice').textContent=err.message
   try{
     refreshPocket(await api({action:'locker'}))
     const owned=forge.items.find(i=>i.id===requestId)
     setInput(owned?.item??base.id,owned?.id)
     forge.purchaseId=null
     forge.message=esc(err.message)+' Инвентарь обновлён.'
     showMachine();picker('bag')
   }catch{}
 }finally{busy=false;dlg.removeAttribute('aria-busy')}
}
let design=defaults,designKey,previewing=false
function readGuestDesign(){
 try{return preferences(JSON.parse(localStorage.getItem('vt-look')))}catch{return defaults}
}
function paint(d){
 const root=document.documentElement
 root.style.setProperty('--h',String(d.hue))
 root.style.setProperty('--depth',d.hue>=40&&d.hue<=197?'35%':'56%')
 root.dataset.edge=d.edge
 root.dataset.font=d.font
 root.dataset.motion=d.motion
 root.dataset.layout=d.layout
 root.dataset.backdrop=d.backdrop
 document.querySelector('meta[name=theme-color]').content='hsl('+d.hue+' 36% 8%)'
}
function syncDesign(){
 const next=state.signed?preferences(state.settings):readGuestDesign()
 const key=JSON.stringify([state.signed,next])
 if(key===designKey)return
 designKey=key
 design=next
 paint(design)
 slide=0
 if(page===0){category=design.feed;$('#sort').value=design.order}
}
function upgradeBanner(el){
 el.hidden=false
 el.style.backgroundImage=''
 el.classList.add('forgeBanner')
 el.innerHTML=`<div class="feature"><div class="featureLabel">${icon('Gem')}${collection.length} предметов</div>
 <h2>Апгрейдер</h2><p>Выберите предмет и попробуйте улучшить его.</p>
 <button class="primary" data-act="upgrader">${icon('ChevronsUp')}Открыть апгрейдер</button></div>
 <div class="showSkin">${itemArt(collection[4])}${itemArt(collection[193])}${itemArt(collection[126])}</div>`
}
function designScreen(d=design){
 const select=(name,label,opts)=>`<label>${label}<select name="${name}">${opts.map(([key,title])=>`<option value="${key}" ${d[name]===key?'selected':''}>${title}</option>`).join('')}</select></label>`
 const hues=[[260,'Аметист'],[215,'Сапфир'],[177,'Лагуна'],[133,'Мята'],[25,'Янтарь'],[337,'Пион']]
 modal('Оформление сайта',`
 <form id="design">
 <div class="mockup"><div>${icon('Palette')}<strong>ВасятТокины</strong></div><b>События</b></div>
 <label for="hue">Цвет сайта</label>
 <div class="swatches">${hues.map(([h,label])=>`<button type="button" title="${label}" aria-label="${label}" data-hue="${h}" style="--swatch:${h}">${icon('Check')}</button>`).join('')}</div>
 <input id="hue" name="hue" aria-label="Свой оттенок" type="range" min="0" max="360" value="${d.hue}">
 <div class="splitFields">
 ${select('backdrop','Фон',[['glow','Свечение'],['stars','Звёзды'],['plain','Однотонный'],['aurora','Северное сияние'],['mesh','Сетка'],['dots','Созвездие']])}
 ${select('layout','Вид событий',[['cards','Карточки'],['compact','Компактный'],['list','Список']])}</div>
 <div class="splitFields">
 ${select('edge','Углы карточек',[['round','Обычные'],['soft','Круглые'],['sharp','Прямые']])}
 ${select('font','Шрифт',[['manrope','Manrope'],['system','Системный'],['mono','Моноширинный']])}</div>
 ${select('motion','Анимации',[['full','Обычные'],['reduced','Минимум движения']])}
 ${select('hero','Главный баннер',[['mars','Марс'],['btc','Биткоин'],['real','Футбол'],['upgrade','Апгрейдер'],['cases','Кейсы и ключи'],['none','Без баннера']])}
 <div class="splitFields">
 ${select('feed','Категория',['Все',...state.categories].map((c,i)=>[i,esc(c)]))}
 ${select('order','Сортировка',[['popular','Популярные'],['new','Новые'],['soon','По сроку'],['high','По коэффициенту']])}</div>
 <button class="primary wide">Сохранить</button>
 <small>${state.signed?'Настройки сохранятся в вашем аккаунте.':'Настройки сохранятся в этом браузере.'}</small>
 </form><button class="owner" data-act="designReset">${icon('Undo2')}Вернуть исходный вид</button>`)
 const form=$('#design')
 previewing=true
 const update=()=>{
   const temp=designValues(form)
   paint(temp)
   renderHero(temp)
   form.querySelectorAll('[data-hue]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.hue)===temp.hue))
 }
 form.oninput=update
 form.querySelectorAll('[data-hue]').forEach(b=>b.onclick=()=>{$('#hue').value=b.dataset.hue;update()})
 update()
}
function designValues(form){
 const obj=Object.fromEntries(new FormData(form))
 return preferences({...obj,hue:+obj.hue,feed:+obj.feed})
}
async function saveDesign(form){
 const settings=designValues(form)
 if(state.signed)state.settings=(await api({action:'appearance',settings})).settings
 else localStorage.setItem('vt-look',JSON.stringify(settings))
 previewing=false
 designKey=null
 dlg.close()
 pageSelect(0)
 toast('Оформление сохранено')
}
function endPreview(){
 if(previewing){previewing=false;paint(design);renderHero()}
}
let supply
const caseTint=s=>'--case:'+s.hue+';--edge:'+s.second
const priceTag=n=>'<b class="priceTag">'+number(n)+' '+coin+'</b>'
function caseArt(s){
 const bolt=Array.from({length:3},(_,i)=>`<path d="M${46+15*i} 91l-6 10h8l6-10Z" fill="#141625"/>`).join('')
 const emblem=s.index%2?'M100 48L119 55 124 71 116 84 100 90 84 84 76 71 81 55Z':'M100 44L127 67 100 94 73 67Z'
 return `<svg class="caseArt" style="${caseTint(s)}" viewBox="0 0 200 130" aria-hidden="true">
 <g stroke="none">
 <path fill="#101321" d="M67 28V12L75 5H126L134 12V28H121V17H80V28Z"/>
 <path fill="#aaaeca" d="M68 13L75 5H126L133 13 123 10H78Z"/>
 <path fill="var(--lid)" d="M18 45L33 22H167L182 45V102L171 115H29L18 102Z"/>
 <path fill="#11101d" d="M18 57H182V104L172 115H28L18 104Z"/>
 <path fill="var(--base)" d="M22 66H178V102L168 111H32L22 102Z"/>
 <path fill="var(--brightCase)" d="M20 43L34 23H166L180 43Z"/>
 <path fill="#ffffff38" d="M39 25H160L170 32H30Z"/>
 <path fill="#15192b" d="M18 42H182V48H18ZM16 57H184V67H16Z"/>
 <path fill="var(--shine)" d="M19 58H181V61H19Z"/>
 <path fill="#2c3044" d="M29 40L42 20H58L47 41V113H29ZM171 40L158 20H142L153 41V113H171Z"/>
 <path fill="#9ea8c1" d="M29 40L42 20H58L53 24H46L35 40V111H29ZM171 40L158 20H142L149 24H155L166 40V111H171Z"/>
 <path fill="#141625" d="M15 84H41V117H24L15 108ZM185 84H159V117H176L185 108Z"/>
 <path fill="#777e98" d="M16 85H40V89H21V109L16 105ZM184 85H160V89H179V109L184 105Z"/>
 ${bolt}<path d="${emblem}" fill="#101323" stroke="var(--shine)" stroke-width="3"/>
 <use href="#${s.symbol}" x="87" y="55" width="26" height="26" stroke-width="2" fill="none" stroke="var(--shine)"/>
 <g transform="translate(143 103) rotate(-35)"><path d="M-21 -5H37V10H30V4H23V12H15V4H-21Z" fill="var(--shine)" stroke="#141625" stroke-width="3"/>
 <circle cx="-24" cy="0" r="13" fill="#191a2b" stroke="var(--shine)" stroke-width="6"/><path d="M-9 -2H33" stroke="white" opacity=".8"/></g>
 </g></svg>`
}
function caseAction(cmd,s,body,attrs=''){
 return `<button data-act="caseAction" data-cmd="${cmd}" data-i="${s.index}" ${attrs}>${body}</button>`
}
async function loadCases(){
 busy=true
 try{
   supply=state.signed?await api({action:'caseStock'}):{stock:caseTypes.map(()=>({chest:0,key:0})),recent:[]}
   if(state.signed){state.balance=supply.balance;renderWallet()}
   caseMenu()
 }catch(err){error(err.message)}finally{busy=false}
}
function caseMenu(){
 modal('Кейсы и ключи',`<div id="caseRoom">
 <div class="caseIntro">${state.signed?priceTag(supply.balance):'<button class="owner" data-act="login">Войти в кабинет</button>'}
 <button data-act="upgrader">${icon('Package')}Инвентарь</button></div>
 <p>Для открытия нужны кейс и ключ одной серии. В карточке указана цена комплекта в игровых монетах.</p>
 <div class="caseGrid">${caseTypes.map(s=>{
   const stock=supply.stock[s.index]
   return caseAction('detail',s,`<span class="caseCounts">${icon('Box')}${stock.chest}${icon('KeyRound')}${stock.key}</span>
    ${caseArt(s)}<strong>${s.name}</strong>${priceTag(s.chest+s.key)}`,`class="caseTile" style="${caseTint(s)}"`)
 }).join('')}</div>
 ${supply.recent.length?'<h3>Последние открытия</h3>'+supply.recent.map(row=>`<div class="caseHistory">${itemArt(collection[row.prize])}<div>${collection[row.prize].name}<small>${date(row.created,true)}</small></div>${priceTag(collection[row.prize].price)}</div>`).join(''):''}</div>`)
}
function caseDetail(s,message=''){
 const stock=supply.stock[s.index],ready=stock.chest>0&&stock.key>0
 const part=(kind,label,symbol)=>caseAction(kind,s,`<span>${icon(symbol)}${label} · ${stock[kind]} шт.</span><span>Купить ${priceTag(s[kind])}</span>`,
   `class="componentBuy" ${state.signed&&supply.balance<s[kind]?'disabled':''}`)
 modal('Кейс «'+s.name+'»',`<div id="caseRoom" style="${caseTint(s)}">
  <div class="caseIntro">${caseAction('all',s,icon('Boxes')+'Все кейсы')}${state.signed?priceTag(supply.balance):''}</div>
  <div class="caseStage">${caseArt(s)}<div>
   ${part('chest','Кейс','Box')}${part('key','Ключ','KeyRound')}
   ${state.signed?caseAction('open',s,icon('LockKeyhole')+'Открыть кейс','class="primary wide" '+(ready?'':'disabled')):'<button data-act="login" class="primary wide">Войти для открытия</button>'}
   <small class="caseNote" role="status">${message||(ready?'При открытии спишутся один кейс и один ключ.':state.signed&&(!stock.key?s.key:0)+(!stock.chest?s.chest:0)>supply.balance?'Не хватает монет на комплект.':'Ключ подходит только к этой серии.')}</small></div>
  </div>
  <h3>Что может выпасть</h3><p>Один предмет за открытие. Его можно продать за указанную цену или улучшить.</p>
  <div class="drops">${s.prizes.map(({item,weight})=>{
    const c=collection[item]
    return `<div class="skinCard" style="--metal:${itemColor(c)}"><small>${weight}%</small>${itemArt(c)}<span>${itemTypes[c.type]}</span>${priceTag(c.price)}</div>`
  }).join('')}</div></div>`)
}
async function showDrop(s,reward){
 const c=collection[reward.item]
 const stage=$('.caseStage')
 stage.classList.add('opening')
 stage.innerHTML=`<div class="chestPop">${caseArt(s)}<span>Открываем кейс…</span></div>`
 if(!document.hidden&&design.motion!=='reduced'&&stage.animate&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  await stage.querySelector('svg').animate([{transform:'scale(.82)'},{transform:'scale(1.05) rotate(-5deg)'},{transform:'scale(1.13) rotate(5deg)'},{transform:'scale(1.2)',filter:'brightness(3)'},{transform:'scale(.6)',opacity:0}],{duration:1250,easing:'ease-in'}).finished
 modal('Предмет в инвентаре',`<div class="caseResult" style="${caseTint(s)}">
  <div class="prizeArt">${itemArt(c)}</div><h2>${c.name}</h2>${priceTag(c.price)}
  ${caseAction('use',s,icon('ChevronsUp')+'Улучшить или продать','class="primary wide"')}
  ${caseAction('detail',s,'Вернуться к кейсу','class="owner"')}</div>`)
}
async function handleCase(b){
 const cmd=b.dataset.cmd,s=caseTypes[+b.dataset.i]
 if(cmd==='all')return caseMenu()
 if(cmd==='detail')return caseDetail(s)
 if(!state.signed)return login()
 if(cmd==='use')return openUpgrader(supply.prize.id)
 const action=cmd==='open'?'openCase':'buySupply'
 busy=true
 dlg.setAttribute('aria-busy','true')
 try{
   const id=b.dataset.operation??=crypto.randomUUID()
   supply=await api({action,kind:cmd,id,box:s.index})
   state.balance=supply.balance;renderWallet()
   if(action==='openCase')await showDrop(s,supply.prize)
   else caseDetail(s,cmd==='key'?'Ключ куплен.':'Кейс куплен.')
 }catch(err){
   try{
     supply=await api({action:'caseStock'})
     state.balance=supply.balance;renderWallet()
     caseDetail(s,esc(err.message)+' Запасы обновлены.')
   }catch{error(err.message)}
 }finally{busy=false;dlg.removeAttribute('aria-busy')}
}
function caseBanner(el){
 const s=caseTypes[6]
 el.hidden=false
 el.style.backgroundImage=''
 el.classList.add('forgeBanner')
 el.innerHTML=`<div class="feature"><div class="featureLabel">${icon('Box')}8 серий</div><h2>Кейсы и ключи</h2>
 <p>80 эксклюзивных предметов для апгрейда.</p><button class="primary" data-act="cases">Выбрать кейс</button></div>
 <div class="showSkin caseSkin">${caseArt(s)}</div>`
}

})()
