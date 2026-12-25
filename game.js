// Версия для GitHub Pages. Общая база и вход через сервер здесь отключены.
window.vasyaGame=(()=>{
const json=data=>data
const migrations="CREATE TABLE `attempts` (\n\t`user` text PRIMARY KEY NOT NULL,\n\t`start` integer NOT NULL,\n\t`count` integer NOT NULL\n);\n--> statement-breakpoint\nCREATE TABLE `bets` (\n\t`user` text NOT NULL,\n\t`event` text NOT NULL,\n\t`choice` integer NOT NULL,\n\t`stake` integer NOT NULL,\n\t`payout` integer NOT NULL,\n\t`created` integer NOT NULL,\n\tPRIMARY KEY(`user`, `event`),\n\tFOREIGN KEY (`event`) REFERENCES `events`(`id`) ON UPDATE no action ON DELETE no action\n);\n--> statement-breakpoint\nCREATE INDEX `bets_event` ON `bets` (`event`);--> statement-breakpoint\nCREATE TABLE `events` (\n\t`id` text PRIMARY KEY NOT NULL,\n\t`title` text NOT NULL,\n\t`category` text NOT NULL,\n\t`deadline` integer NOT NULL,\n\t`options` text NOT NULL,\n\t`rules` text NOT NULL,\n\t`image` integer NOT NULL,\n\t`created` integer NOT NULL,\n\t`result` integer\n);\n--> statement-breakpoint\nCREATE TABLE `saved` (\n\t`user` text NOT NULL,\n\t`event` text NOT NULL,\n\tPRIMARY KEY(`user`, `event`),\n\tFOREIGN KEY (`event`) REFERENCES `events`(`id`) ON UPDATE no action ON DELETE no action\n);\n;\nCREATE TABLE `rewards` (\n\t`user` text NOT NULL,\n\t`source` text NOT NULL,\n\t`amount` integer NOT NULL,\n\t`created` integer NOT NULL,\n\tPRIMARY KEY(`user`, `source`)\n);\n--> statement-breakpoint\nCREATE TABLE `rounds` (\n\t`user` text NOT NULL,\n\t`game` text NOT NULL,\n\t`id` text NOT NULL,\n\t`answer` text NOT NULL,\n\t`expires` integer NOT NULL,\n\tPRIMARY KEY(`user`, `game`)\n);\n;\nCREATE TABLE `accounts` (\n\t`id` text PRIMARY KEY NOT NULL,\n\t`login` text,\n\t`name` text NOT NULL,\n\t`method` text NOT NULL,\n\t`salt` text,\n\t`hash` text,\n\t`created` integer NOT NULL\n);\n--> statement-breakpoint\nCREATE UNIQUE INDEX `accounts_login_unique` ON `accounts` (`login`);--> statement-breakpoint\nCREATE TABLE `challenges` (\n\t`id` text PRIMARY KEY NOT NULL,\n\t`kind` text NOT NULL,\n\t`value` text NOT NULL,\n\t`expires` integer NOT NULL\n);\n--> statement-breakpoint\nCREATE INDEX `challenges_expiry` ON `challenges` (`expires`);--> statement-breakpoint\nCREATE TABLE `flights` (\n\t`user` text NOT NULL,\n\t`id` text NOT NULL,\n\t`stake` integer NOT NULL,\n\t`created` integer NOT NULL,\n\t`start` integer NOT NULL,\n\t`crash` integer NOT NULL,\n\t`target` integer NOT NULL,\n\t`auto` integer NOT NULL,\n\t`ended` integer,\n\t`multiplier` integer,\n\t`payout` integer,\n\tPRIMARY KEY(`user`, `id`)\n);\n--> statement-breakpoint\nCREATE INDEX `user_flights` ON `flights` (`user`,`ended`,`created`);--> statement-breakpoint\nCREATE TABLE `passkeys` (\n\t`id` text PRIMARY KEY NOT NULL,\n\t`user` text NOT NULL,\n\t`key` text NOT NULL,\n\t`counter` integer NOT NULL\n);\n--> statement-breakpoint\nCREATE TABLE `sessions` (\n\t`token` text PRIMARY KEY NOT NULL,\n\t`user` text NOT NULL,\n\t`expires` integer NOT NULL\n);\n--> statement-breakpoint\nCREATE INDEX `sessions_expiry` ON `sessions` (`expires`);--> statement-breakpoint\nALTER TABLE `events` ADD `resolved` integer;;\nALTER TABLE `accounts` ADD `email` text;--> statement-breakpoint\nALTER TABLE `accounts` ADD `role` text DEFAULT 'player' NOT NULL;--> statement-breakpoint\nALTER TABLE `accounts` ADD `renamed` integer;--> statement-breakpoint\nALTER TABLE `accounts` ADD `opening` integer DEFAULT 10000 NOT NULL;--> statement-breakpoint\nCREATE UNIQUE INDEX `accounts_email_unique` ON `accounts` (`email`);;\nCREATE TABLE `appearance` (\n\t`user` text PRIMARY KEY NOT NULL,\n\t`settings` text NOT NULL\n);\n--> statement-breakpoint\nCREATE TABLE `inventory` (\n\t`user` text NOT NULL,\n\t`id` text NOT NULL,\n\t`item` integer NOT NULL,\n\t`updated` integer NOT NULL,\n\tPRIMARY KEY(`user`, `id`)\n);\n--> statement-breakpoint\nCREATE INDEX `inventory_active` ON `inventory` (`user`,`item`);--> statement-breakpoint\nCREATE TABLE `promos` (\n\t`key` text PRIMARY KEY NOT NULL,\n\t`code` text NOT NULL,\n\t`source` text NOT NULL,\n\t`amount` integer NOT NULL,\n\t`created` integer NOT NULL\n);\n--> statement-breakpoint\nCREATE UNIQUE INDEX `promos_source_unique` ON `promos` (`source`);;\nALTER TABLE `accounts` ADD `extra_roles` text;--> statement-breakpoint\nALTER TABLE `accounts` ADD `verified` integer;--> statement-breakpoint\nALTER TABLE `accounts` ADD `role_version` integer DEFAULT 0 NOT NULL;;\nCREATE TABLE `openings` (\n\t`user` text NOT NULL,\n\t`id` text NOT NULL,\n\t`box` integer NOT NULL,\n\t`prize` integer NOT NULL,\n\t`instance` text NOT NULL,\n\t`created` integer NOT NULL,\n\tPRIMARY KEY(`user`, `id`)\n);\n--> statement-breakpoint\nCREATE UNIQUE INDEX `openings_instance_unique` ON `openings` (`instance`);--> statement-breakpoint\nCREATE INDEX `opened_by_box` ON `openings` (`user`,`box`);--> statement-breakpoint\nALTER TABLE `accounts` ADD `nick_style` text;;"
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
const validRequestId=id=>typeof id==='string'&&/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(id)
const positiveAmount=n=>Number.isSafeInteger(n)&&n>0
const normalizeCode=value=>clean(value).normalize('NFKC').toLowerCase()
function originalCodes(env){
 const codes=JSON.parse(env.PROMO_CODES||'[]').concat(JSON.parse(env.EXTRA_PROMOS||'[]'))
 return codes.map((code,i)=>({code,amount:promoAmounts[i],source:'promo:'+i})).filter(c=>c.amount&&clean(c.code))
}
async function redeem(env,uid,p){
 const db=env.DB,key=normalizeCode(p.code)
 const entry=originalCodes(env).find(c=>normalizeCode(c.code)===key)||
   await db.prepare('SELECT source,amount FROM promos WHERE key=?').bind(key).first()
 if(!entry)return bad('Такого промокода нет. Проверьте написание.')
 const {amount,source}=entry
 const result=await db.prepare(`INSERT OR IGNORE INTO rewards(user,source,amount,created)
   SELECT ?,?,?,? WHERE (${balanceSQL})<=?`).bind(uid,source,amount,Date.now(),uid,uid,uid,uid,Number.MAX_SAFE_INTEGER-amount).run()
 if(!result.meta.changes)return bad('Вы уже использовали этот промокод или достигли предела баланса.',409)
 return state(db,uid,{amount})
}
async function locker(db,uid,result={}){
 const [items,wallet]=await db.batch([
   db.prepare('SELECT id,item FROM inventory WHERE user=? AND item>=0 ORDER BY updated DESC').bind(uid),
   db.prepare(balanceSQL).bind(uid,uid,uid,uid)
 ])
 return json({...result,items:items.results,balance:wallet.results[0].balance})
}
async function itemAPI(db,uid,p){
 const {id,action,item,target}=p,now=Date.now()
 if(action==='locker')return locker(db,uid)
 if(!validRequestId(id)||!Number.isInteger(item)||!collection[item])return bad('Выберите предмет.')
 const {price}=collection[item]
 if(action==='buy'){
   if(collection[item].caseId!==undefined)return bad('Этот предмет выпадает только в кейсе.')
   // IDs are never reused, including after a sale or a failed upgrade.
   const [insert]=await db.batch([
     db.prepare(`INSERT OR IGNORE INTO inventory(user,id,item,updated)
       SELECT ?,?,?,? WHERE (${balanceSQL})>=? RETURNING id`).bind(uid,id,item,now,uid,uid,uid,uid,price),
     db.prepare(`INSERT OR IGNORE INTO rewards(user,source,amount,created)
       SELECT user,?,?,? FROM inventory WHERE user=? AND id=?
       AND NOT EXISTS(SELECT 1 FROM openings WHERE instance=?)`).bind('buy:'+id,-price,now,uid,id,id)
   ])
   if(!insert.results.length)return bad('Покупка не выполнена. Проверьте баланс и инвентарь.',409)
   return locker(db,uid)
 }
 // Compare the exact item and owner at write time. Upgrades can only increase the price.
 if(action==='sell'){
   const [credit]=await db.batch([
     db.prepare(`INSERT OR IGNORE INTO rewards(user,source,amount,created)
       SELECT user,?,?,? FROM inventory WHERE user=? AND id=? AND item=? AND (${balanceSQL})<=? RETURNING amount`)
       .bind('sell:'+id,price,now,uid,id,item,uid,uid,uid,uid,Number.MAX_SAFE_INTEGER-price),
     db.prepare(`UPDATE inventory SET item=-2,updated=? WHERE user=? AND id=? AND item=?
       AND EXISTS(SELECT 1 FROM rewards WHERE user=? AND source=?)`).bind(now,uid,id,item,uid,'sell:'+id)
   ])
   if(!credit.results.length)return bad('Продажа не выполнена. Проверьте баланс и инвентарь.',409)
   return locker(db,uid)
 }
 if(!Number.isInteger(target)||!collection[target]||collection[target].caseId!==undefined||collection[target].price<=price)return bad('Выберите более дорогую цель.')
 const roll=crypto.getRandomValues(new Uint32Array(1))[0]/4294967296
 const won=roll<chance(item,target)
 const changed=await db.prepare('UPDATE inventory SET item=?,updated=? WHERE user=? AND id=? AND item=?')
   .bind(won?target:-1,now,uid,id,item).run()
 if(!changed.meta.changes)return bad('Предмет уже использован или отсутствует. Обновите инвентарь.',409)
 return locker(db,uid,{won,roll})
}
async function caseStock(db,uid,prize=null){
 const [purchases,opened,recent,wallet]=await db.batch([
   db.prepare(`SELECT substr(source,1,instr(source,':')-1) kind,
     CAST(substr(source,instr(source,':')+1) AS INTEGER) box,count(*) qty FROM rewards
     WHERE user=? AND (source GLOB 'chest:*' OR source GLOB 'key:*') GROUP BY kind,box`).bind(uid),
   db.prepare('SELECT box,count(*) qty FROM openings WHERE user=? GROUP BY box').bind(uid),
   db.prepare('SELECT box,prize,created FROM openings WHERE user=? ORDER BY created DESC LIMIT 8').bind(uid),
   db.prepare(balanceSQL).bind(uid,uid,uid,uid)
 ])
 const stock=caseTypes.map(()=>({chest:0,key:0}))
 for(const {box,kind,qty} of purchases.results)stock[box][kind]=qty
 for(const {box,qty} of opened.results){stock[box].chest-=qty;stock[box].key-=qty}
 return json({stock,recent:recent.results,balance:wallet.results[0].balance,prize})
}
async function caseAPI(db,uid,p){
 const {action,id,box,kind}=p
 if(action==='caseStock')return caseStock(db,uid)
 if(!Number.isInteger(box)||!caseTypes[box]||!validRequestId(id))return bad('Проверьте выбранный кейс.')
 const series=caseTypes[box],now=Date.now()
 if(action==='buySupply'){
   if(!['chest','key'].includes(kind))return bad('Выберите кейс или ключ.')
   const price=series[kind]
   const res=await db.prepare(`INSERT OR IGNORE INTO rewards(user,source,amount,created)
     SELECT ?,?,?,? WHERE (${balanceSQL})>=?`)
     .bind(uid,kind+':'+box+':'+id,-price,now,uid,uid,uid,uid,price).run()
   if(!res.meta.changes)return bad('Покупка не выполнена. Проверьте баланс и запасы.',409)
   return caseStock(db,uid)
 }
 let roll=crypto.getRandomValues(new Uint32Array(1))[0]/4294967296*100
 const {item}=series.prizes.find(p=>(roll-=p.weight)<0)
 const instance=crypto.randomUUID()
 // Each confirmed opening consumes one purchase of each type in this series.
 // Both counts and the write are in one transaction, including delivery to the inventory.
 const [used]=await db.batch([
   db.prepare(`INSERT OR IGNORE INTO openings(user,id,box,prize,instance,created)
     SELECT ?,?,?,?,?,? WHERE (SELECT count(*) FROM openings WHERE user=? AND box=?) <
     min((SELECT count(*) FROM rewards WHERE user=? AND source GLOB ?),
         (SELECT count(*) FROM rewards WHERE user=? AND source GLOB ?)) RETURNING id`)
     .bind(uid,id,box,item,instance,now,uid,box,uid,'chest:'+box+':*',uid,'key:'+box+':*'),
   db.prepare(`INSERT INTO inventory(user,id,item,updated)
     SELECT user,instance,prize,created FROM openings WHERE instance=? AND user=? AND id=?`)
     .bind(instance,uid,id)
 ])
 if(!used.results.length)return bad('Нужны кейс и ключ одной серии. Проверьте инвентарь.',409)
 return caseStock(db,uid,{item,id:instance})
}
const renameWindow=14*86400000
// A null verification flag preserves badges on pre-existing staff accounts.
function accountMarks(row){
 const role=row.role||'player'
 const extra=row.extra_roles?JSON.parse(row.extra_roles):[]
 const roles=[...(role==='owner'?['owner']:[]),...assignableRoles.filter(key=>role===key||extra.includes(key))]
 const verified=row.verified==null?['owner','admin'].includes(role):!!row.verified
 const nickStyle=canColor({role,roles})&&row.nick_style?nickSettings(JSON.parse(row.nick_style)):null
 return {role,roles,verified,nickStyle}
}
async function publicProfile(db,user){
 if(!user)return null
 const row=await db.prepare('SELECT name,login,method,role,extra_roles,verified,nick_style,email,renamed,hash IS NOT NULL hasPassword FROM accounts WHERE id=?').bind(user).first()
 if(!row)return null
 const {extra_roles,nick_style,...profile}=row
 return {...profile,...accountMarks(row),nextRename:row.renamed?row.renamed+renameWindow:0}
}
// Aggregate each activity separately so that joining bets never multiplies rewards.
const scoresSQL=`WITH users AS (
 SELECT id FROM accounts UNION SELECT user FROM bets UNION SELECT user FROM rewards UNION SELECT user FROM flights
), predictions AS (
 SELECT b.user,count(*) total,sum(b.stake) volume,
   sum(CASE WHEN e.result=-1 THEN 0 WHEN e.result=b.choice THEN b.payout-b.stake ELSE -b.stake END) delta
 FROM bets b JOIN events e ON e.id=b.event GROUP BY b.user
), bonus AS (SELECT user,sum(amount) amount FROM rewards GROUP BY user),
 sky AS (SELECT user,sum(CASE WHEN payout IS NOT NULL THEN payout WHEN auto<crash AND auto<=? THEN CAST(stake*target/100 AS INTEGER) ELSE 0 END-stake) change FROM flights GROUP BY user)
 SELECT u.id,a.name,a.login,a.role,a.extra_roles,a.verified,a.nick_style,a.role_version,a.method,(a.hash IS NOT NULL) hasPassword,
 coalesce(a.opening,10000)+coalesce(p.delta,0)+coalesce(s.change,0)+coalesce(r.amount,0) balance,
 coalesce(p.total,0) total,coalesce(p.volume,0) volume FROM users u LEFT JOIN accounts a ON a.id=u.id
 LEFT JOIN predictions p ON p.user=u.id LEFT JOIN bonus r ON r.user=u.id LEFT JOIN sky s ON s.user=u.id`
async function standings(db,uid,p,manage=false){
 if(manage&&(await publicProfile(db,uid))?.role!=='owner')return bad('Доступ только для владельца.',403)
 const byBets=p.tab==='bets'
 const search=manage?clean(p.search).toLowerCase().replace(/^@/,'').slice(0,32):''
 const filter=search?' WHERE instr(a.login,?)>0 OR instr(lower(a.name),?)>0 OR instr(a.name,?)>0 OR instr(a.name,?)>0 ':' '
 const order=manage?'ORDER BY a.created DESC,u.id':byBets?'WHERE p.total>0 ORDER BY total DESC,volume DESC,u.id':'ORDER BY balance DESC,total DESC,u.id'
 const offset=manage&&Number.isSafeInteger(p.offset)&&p.offset>0?p.offset:0
 const {results}=await db.prepare(scoresSQL+filter+order+' LIMIT 51 OFFSET ?').bind(Date.now(),...(search?[search,search,clean(p.search).slice(0,32),search[0].toUpperCase()+search.slice(1)]:[]),offset).all()
 const legacy=results.filter(r=>!r.login)
 if(legacy.length){
   // Older ChatGPT players have activity but no local profile yet.
   const inserts=legacy.map(r=>{
     const login=newLogin()
     return !r.method
       ?db.prepare('INSERT OR IGNORE INTO accounts(id,login,name,method,created) VALUES(?,?,?,?,?)').bind(r.id,login,'Игрок '+login.slice(3,9),'ChatGPT',0)
       :db.prepare('UPDATE OR IGNORE accounts SET login=? WHERE id=? AND login IS NULL').bind(login,r.id)
   })
   for(let i=0;i<inserts.length;i+=20)await db.batch(inserts.slice(i,i+20))
   const profiles=await db.prepare('SELECT id,name,login FROM accounts WHERE id IN ('+legacy.map(()=>'?').join(',')+')').bind(...legacy.map(r=>r.id)).all()
   for(const r of legacy)Object.assign(r,profiles.results.find(row=>r.id===row.id))
 }
 const rows=results.slice(0,50).map(r=>({
   name:r.name||'Игрок',login:r.login,...accountMarks(r),admin:canCreate(r.role),me:r.id===uid,
   bets:r.total,balance:r.balance,volume:r.volume,
   ...(manage?{user:r.id,version:r.role_version??0,method:r.method,canReset:!!r.hasPassword&&!canCreate(r.role)}:{})
 }))
 return json({rows,more:results.length>50})
}
const flightDuration=rate=>Math.ceil(Math.log(rate/100)*6000)
const flightRate=elapsed=>Math.min(3000,Math.floor(100*Math.exp(Math.max(0,elapsed)/6000)))
const flightFields='id,stake,start,target,ended,multiplier,payout'
async function currentFlight(db,user,now){
 const flight=await db.prepare('SELECT * FROM flights WHERE user=? AND ended IS NULL LIMIT 1').bind(user).first()
 if(!flight||now<Math.min(flight.crash,flight.auto))return
 const success=flight.auto<flight.crash
 const multiplier=success?flight.target:flightRate(flight.crash-flight.start)
 const payout=success?Math.floor(flight.stake*multiplier/100):0
 await db.prepare('UPDATE flights SET ended=?,multiplier=?,payout=? WHERE user=? AND id=? AND ended IS NULL')
   .bind(Math.min(flight.crash,flight.auto),multiplier,payout,user,flight.id).run()
}
async function flightAPI(db,user,p,now){
 const {id,stake,target,action}=p
 if(action==='launch'){
   if(!Number.isInteger(stake)||stake<1||stake>MAX_STAKE||!Number.isInteger(target)||target<110||target>3000||
      typeof id!=='string'||!/^[a-f0-9-]{36}$/.test(id))return bad('Проверьте сумму и коэффициент.')
   const start=now+1800
   const randomFraction=crypto.getRandomValues(new Uint32Array(1))[0]/4294967296
   const crash=start+flightDuration(Math.min(3100,108+Math.floor(100*randomFraction/(1-randomFraction))))
   const inserted=await db.prepare(`INSERT OR IGNORE INTO flights(user,id,stake,created,start,crash,target,auto)
      SELECT ?,?,?,?,?,?,?,? WHERE NOT EXISTS(SELECT 1 FROM flights WHERE user=? AND ended IS NULL)
      AND ?<= (${balanceSQL})`).bind(user,id,stake,now,start,crash,target,start+flightDuration(target),user,stake,user,user,user,user).run()
   if(!inserted.meta.changes)return bad('Запуск отклонён. Проверьте баланс и текущий полёт.',409)
 }else if(action==='cash'){
   const flight=await db.prepare('SELECT start FROM flights WHERE user=? AND id=? AND ended IS NULL').bind(user,clean(id)).first()
   if(flight&&flight.start>now)return bad('Дождитесь старта.')
   if(flight){
     const rate=flightRate(now-flight.start)
     await db.prepare(`UPDATE flights SET ended=?,multiplier=?,payout=CAST(stake*?/100 AS INTEGER)
        WHERE user=? AND id=? AND ended IS NULL AND start<=? AND crash>? AND auto>?`)
        .bind(now,rate,rate,user,id,now,now,now).run()
   }
 }
 const [info,wallet]=await db.batch([
   db.prepare('SELECT '+flightFields+' FROM flights WHERE user=? AND id=?').bind(user,clean(id)),
   db.prepare(balanceSQL).bind(user,user,user,user)])
 const flight=info.results[0]
 if(!flight)return bad('Этот полёт не найден.',404)
 return json({flight,balance:wallet.results[0].balance,now:Date.now()})
}
async function ledger(db,user,p){
 const offset=Number.isSafeInteger(p.offset)&&p.offset>0?p.offset:0
 const filter=p.filter==='in'?'WHERE amount>0':p.filter==='out'?'WHERE amount<0':''
 const groups=[
   [`SELECT 'opening' kind,coalesce((SELECT opening FROM accounts WHERE id=?),10000) amount,
    nullif((SELECT created FROM accounts WHERE id=?),0) moment,'' detail,0 rate,'start' ref
    UNION ALL SELECT 'reward',amount,created,source,0,source FROM rewards WHERE user=?`,3],
   [`SELECT 'bet' kind,-b.stake amount,b.created moment,e.title detail,0 rate,b.event ref,b.choice,e.options
     FROM bets b JOIN events e ON e.id=b.event WHERE b.user=?
     UNION ALL SELECT CASE WHEN e.result=-1 THEN 'refund' ELSE 'win' END,
     CASE WHEN e.result=-1 THEN b.stake ELSE b.payout END,e.resolved,e.title,0,b.event,NULL,NULL
     FROM bets b JOIN events e ON e.id=b.event WHERE b.user=? AND (e.result=b.choice OR e.result=-1)`,2],
   [`SELECT 'launch' kind,-stake amount,created moment,
    CASE WHEN ended IS NULL THEN 'В полёте' WHEN payout=0 THEN 'Крушение' ELSE 'Ставка' END detail,
    CASE WHEN payout=0 THEN multiplier ELSE 0 END rate,id ref FROM flights WHERE user=?
    UNION ALL SELECT 'cash',payout,ended,'',multiplier,id FROM flights WHERE user=? AND payout>0`,2]
 ]
 // Keep compound SELECTs small on D1. Merge each source's newest entries in one consistent snapshot.
 const [marks,wallet,...parts]=await db.batch([
   db.prepare('SELECT role,extra_roles,verified,nick_style FROM accounts WHERE id=?').bind(user),
   db.prepare(balanceSQL).bind(user,user,user,user),
   ...groups.map(([sql,count])=>db.prepare('SELECT * FROM ('+sql+') '+filter+' ORDER BY moment DESC,kind DESC,ref DESC LIMIT ?')
     .bind(...Array(count).fill(user),offset+26))])
 const all=parts.flatMap(r=>r.results).sort((a,b)=>(b.moment||0)-(a.moment||0)||b.kind.localeCompare(a.kind)||b.ref.localeCompare(a.ref))
 const items=all.slice(offset,offset+25).map(({options,choice,...row})=>{
   if(row.kind==='bet'&&options){
     const option=JSON.parse(options)[choice]
     if(option){row.detail+=' · '+option[0];row.rate=option[1]}
   }
   return row
 })
 return json({marks:accountMarks(marks.results[0]||{}),balance:wallet.results[0].balance,items,more:all.length>offset+25})
}
const moreEvents=[
 ['treble27',1,9,'Выиграет ли один клуб три главных трофея в сезоне 2026/27?','2027-02-01',1250,106,'Один и тот же мужской клуб должен выиграть высшую лигу своей страны, главный национальный кубок и Лигу чемпионов УЕФА в сезоне 2026/27.'],
 ['cinema27',5,14,'Преодолеет ли новый фильм отметку в 3 млрд долларов в 2027 году?','2026-12-31',2000,103,'Хотя бы один фильм с первой премьерой в 2027 году должен собрать более 3 млрд долларов в мировом прокате до конца года по данным Box Office Mojo.'],
 ['moonbase29',4,15,'Останется ли экипаж на Луне на 30 дней до 2030 года?','2028-12-31',3000,102,'До 1 января 2030 года хотя бы один астронавт должен непрерывно провести на поверхности Луны не менее 30 земных суток. Источник — официальные сообщения оператора миссии.'],
 ['frost27',6,17,'Будет ли в Москве −25 °C в январе?','2026-12-31',315,137,'С 1 по 31 января 2027 года минимум на метеостанции ВДНХ должен составить −25 °C или ниже. Источник — данные Гидрометцентра.'],
 ['cup27',1,9,'Сколько голов забьют в финале Лиги чемпионов?','2027-05-01',0,0,'Мужской финал УЕФА сезона 2026/27. Считаются голы в основное и дополнительное время без серии пенальти.',[['0–1 гол',330],['2–3 гола',185],['4 и больше',420]]],
 ['eth27',0,10,'Превысит ли Ethereum $6 000 за весну?','2027-02-28',490,117,'Максимум ETH/USDT на Binance за март, апрель и май 2027 года по UTC должен быть строго выше 6 000.'],
 ['console27',3,12,'Анонсирует ли Sony PlayStation 6 в 2027 году?','2026-12-31',280,145,'Засчитывается официальная презентация консоли с названием PlayStation 6 в 2027 году. Утечки и слухи не учитываются.'],
 ['race27',1,13,'Какая команда возьмёт Кубок конструкторов в 2027 году?','2027-02-28',0,0,'Победителя определяют по окончательной таблице чемпионата Формулы-1 на сайте FIA.',[['Ferrari',365],['McLaren',270],['Mercedes',420],['Red Bull',525],['Другая команда',1000]]],
 ['sun27',4,11,'Будет ли в феврале вспышка класса X на Солнце?','2027-01-31',205,175,'Хотя бы одна вспышка X1.0 или мощнее по наблюдениям GOES за февраль 2027 года по UTC. Источник — NOAA.'],
 ['box27',5,14,'Сколько фильмов соберут миллиард долларов в 2027 году?','2027-01-15',0,0,'Учитываются мировые сборы за календарный 2027 год из таблицы Worldwide Box Office сервиса Box Office Mojo. Порог — 1 млрд долларов включительно.',[['Ни одного',1000],['1–2 фильма',230],['3–4 фильма',310],['5 и больше',460]]],
 ['tennis27',1,18,'Продлится ли финал Australian Open дольше трёх часов?','2027-01-15',188,195,'Одиночный мужской финал 2027 года. Время матча берётся из официального протокола. При отказе игрока от продолжения игры ставки возвращаются.'],
 ['glasses27',2,16,'Выпустит ли Apple умные очки в 2027 году?','2026-12-31',365,132,'Официальные продажи очков Apple с прозрачными линзами и цифровыми функциями должны начаться хотя бы в одной стране. Гарнитуры виртуальной реальности не учитываются.'],
 ['lunar27',4,15,'Сядет ли частный аппарат на Луну до июля?','2026-12-31',245,160,'С января по июнь 2027 года частная компания должна подтвердить мягкую посадку своего аппарата и передачу сигнала с поверхности Луны.'],
 ['chip27',2,20,'Представит ли NVIDIA новую флагманскую видеокарту в 2027 году?','2026-12-31',175,210,'На сайте NVIDIA должен появиться официальный анонс новой самой производительной игровой GeForce для настольных ПК в течение 2027 года.'],
 ['flight27',4,19,'Будет ли больше 300 орбитальных запусков в 2027 году?','2027-01-31',142,305,'Учитывается мировое число успешных орбитальных запусков за 2027 год по итоговой сводке Джонатана Макдауэлла на planet4589.org.'],
 ['comet27',4,22,'Увидим ли мы яркую комету в 2027 году?','2026-12-31',290,146,'В базе наблюдений COBS за 2027 год должны быть оценки одной кометы от двух разных наблюдателей с блеском не слабее 2 звёздной величины.'],
 ['taxi27',2,23,'Откроют ли в Москве беспилотное такси для всех до 2028 года?','2026-12-31',380,129,'В 2027 году оператор должен официально открыть заказы такси без водителя в салоне для обычных пассажиров. Закрытое тестирование не считается.'],
 ['coffee27',7,24,'Вырастет ли цена кофе в России на 10% за 2027 год?','2026-12-31',180,204,'Сравниваем средние потребительские цены Росстата на натуральный растворимый кофе за декабрь 2027 и декабрь 2026. Рост на 10% или больше означает «Да».'],
 ['whale27',6,21,'Объявят ли в 2027 году о новом виде китообразных?','2026-12-31',580,113,'Нужна научная публикация с описанием нового современного вида китообразных, признанного комитетом по таксономии Society for Marine Mammalogy в списке за 2027 год.'],
 ['steam27',3,12,'Сколько игроков одновременно зайдут в Steam весной?','2027-02-28',0,0,'Сравниваем пиковое число одновременно подключённых пользователей Steam за март–май 2027 года по графику SteamDB.',[['Меньше 40 млн',520],['От 40 до 50 млн',158],['50 млн и выше',385]]],
 ['oscars27',5,5,'Возьмёт ли один фильм пять «Оскаров» в 2027 году?','2027-03-01',240,153,'Хотя бы один фильм должен получить пять или больше конкурсных наград на церемонии 2027 года по данным Киноакадемии.'],
 ['btcjan27',0,0,'Каким будет курс биткоина в конце января?','2027-01-20',0,0,'Цена закрытия дневной свечи BTC/USDT на Binance за 31 января 2027 года по UTC. Нижняя граница каждого диапазона включена.',[['Ниже $75 000',330],['$75 000 – $99 999,99',250],['$100 000 – $149 999,99',380],['От $150 000',990]]],
 ['nba27',1,8,'Сколько матчей сыграют в финале НБА 2027 года?','2027-05-01',0,0,'Считается количество матчей финальной серии сезона 2026/27 по официальной статистике НБА.',[['4 матча',610],['5 матчей',350],['6 матчей',275],['7 матчей',395]]]
]
const promoAmounts=[15000,5000,65000,2500,4000,6000,8000,10000,12000]
const prizes={memory:500,math:400,focus:300}
const limit=3
const day=()=>new Date(Date.now()+10800000).toISOString().slice(0,10)
const dailyKey=game=>'game:'+day()+':'+game+':'
const random=n=>Math.floor(Math.random()*n)
function presentGame(game){
  if(game==='memory'){
    const pattern=[]
    while(pattern.length<5){
      const tile=random(9)
      if(!pattern.includes(tile))pattern.push(tile)
    }
    return {board:pattern,answer:pattern}
  }
  if(game==='focus'){
    const board=Array.from({length:3},()=>random(16))
    return {board,answer:board}
  }
  const answer=[]
  const board=['+','−','×'].map(op=>{
    const a=op==='×'?random(8)+4:random(60)+35
    const b=op==='×'?random(9)+3:random(24)+11
    const result=op==='×'?a*b:op==='+'?a+b:a-b
    const correct=random(4)
    answer.push(correct)
    const choices=[result-3,result+4,result+1]
    choices.splice(correct,0,result)
    return {text:a+' '+op+' '+b,choices}
  })
  return {board,answer}
}
async function play(db,uid,p){
 const game=clean(p.game)
 if(!Object.hasOwn(prizes,game))return bad('Игра не найдена.')
 if(p.action==='start'){
   const id=crypto.randomUUID(),{board,answer}=presentGame(game)
   await db.prepare(`INSERT INTO rounds(user,game,id,answer,expires) VALUES(?,?,?,?,?)
     ON CONFLICT(user,game) DO UPDATE SET id=excluded.id,answer=excluded.answer,expires=excluded.expires`)
     .bind(uid,game,id,JSON.stringify(answer),Date.now()+600000).run()
   return json({id,board})
 }
 if(!Array.isArray(p.answer)||!p.answer.every(Number.isInteger))return bad('Проверьте ответы.')
 const answer=JSON.stringify(p.answer),prefix=dailyKey(game),now=Date.now(),id=clean(p.round)
 // The unique daily reward slot and consumption of the round commit together.
 const [reward,round]=await db.batch([
   db.prepare(`INSERT OR IGNORE INTO rewards(user,source,amount,created)
     SELECT user,? || n,?,? FROM rounds CROSS JOIN
       (SELECT count(*) AS n FROM rewards WHERE user=? AND source GLOB ?)
     WHERE user=? AND game=? AND id=? AND answer=? AND expires>? AND n<? RETURNING amount`)
     .bind(prefix,prizes[game],now,uid,prefix+'*',uid,game,id,answer,now,limit),
   db.prepare('DELETE FROM rounds WHERE user=? AND game=? AND id=? RETURNING answer,expires').bind(uid,game,id)
 ])
 const entry=round.results[0]
 if(!entry||entry.expires<=now)return bad('Раунд завершён или истёк. Начните новый.',409)
 const expected=JSON.parse(entry.answer)
 const score=expected.filter((value,i)=>value===p.answer[i]).length
 return state(db,uid,{amount:reward.results[0]?.amount||0,won:entry.answer===answer,score,total:expected.length,expected})
}
const categories=['Крипто','Спорт','Технологии','Игры','Космос','Кино','Природа','Другое']
const defaultImage=[0,1,2,3,4,5,6,7]
const initial=[
 ['mars',4,4,'Высадится ли человек на Марсе до 2030 года?','2029-12-31',1000,108,'Хотя бы один человек должен ступить на поверхность Марса до 1 января 2030 года по Москве. Подтверждение — официальное сообщение организатора миссии.'],
 ['btc',0,0,'Достигнет ли биткоин $200 000 в 2027 году?','2027-12-31',340,135,'Цена BTC/USDT на Binance должна хотя бы раз достичь 200 000 в течение 2027 года по московскому времени.'],
 ['real',1,1,'Выиграет ли «Реал Мадрид» Лигу чемпионов 2026/27?','2027-05-01',425,120,'Победителя определяют по официальным итогам мужской Лиги чемпионов УЕФА сезона 2026/27.'],
 ['ai',2,2,'Выпустит ли OpenAI GPT-6 до конца 2027 года?','2027-12-31',165,225,'Считается публичный запуск модели с названием GPT-6 в ChatGPT или API. Закрытое тестирование не учитывается.'],
 ['game',3,3,'Выйдет ли GTA VI на ПК до 2028 года?','2027-12-31',245,152,'Игра должна стать доступна для покупки и запуска на ПК по данным Rockstar Games.'],
 ['moon',4,4,'Вернутся ли астронавты NASA на Луну до 2029 года?','2028-12-31',210,175,'NASA должно подтвердить высадку экипажа на поверхность Луны. Облёт Луны не считается.'],
 ['movie',5,5,'Получит ли фильм на иностранном языке «Оскар» за лучший фильм?','2027-03-01',580,113,'На церемонии 2027 года главный приз должен получить фильм преимущественно не на английском языке. Источник — сайт Киноакадемии.'],
 ['nature',6,6,'Увидят ли северное сияние в Москве зимой 2027/28?','2027-11-30',370,130,'С 1 декабря 2027 до 29 февраля 2028 года наблюдение в Москве должен подтвердить Московский планетарий или ИКИ РАН.'],
 ['phone',2,7,'Представит ли Apple складной iPhone в 2027 году?','2027-12-31',195,185,'Нужен официальный анонс смартфона iPhone со складным экраном на сайте Apple.'],
 ['nba',1,8,'Станут ли «Лейкерс» чемпионами НБА в 2027 году?','2027-04-01',810,109,'Учитываются официальные итоги плей-офф НБА сезона 2026/27.']
]
const balanceSQL=`SELECT coalesce((SELECT opening FROM accounts WHERE id=?),10000) + (SELECT coalesce(sum(coalesce(payout,0)-stake),0) FROM flights WHERE user=?) + (SELECT coalesce(sum(amount),0) FROM rewards WHERE user=?) + coalesce(sum(CASE WHEN e.result=-1 THEN stake WHEN e.result=b.choice THEN payout ELSE 0 END - stake),0) AS balance
 FROM bets b JOIN events e ON e.id=b.event WHERE b.user=?`
const insertEvent='INSERT OR IGNORE INTO events(id,title,category,deadline,options,rules,image,created) VALUES(?,?,?,?,?,?,?,?)'
const bad=(message,status=400)=>json({error:message},status)
const clean=(v)=>typeof v==='string'?v.trim():''
async function state(db,uid,bonus) {
  if(!await db.prepare("SELECT id FROM events WHERE id='moonbase29'").first()){
    await db.batch(initial.concat(moreEvents).map(([id,c,img,title,date,a,b,rules,options],i)=>db.prepare(insertEvent).bind(
      id,title,categories[c],Date.parse(date+'T23:59:59+03:00'),JSON.stringify(options||[['Да',a],['Нет',b]]),rules,img,i<initial.length?-i:initial.length+moreEvents.length-i)))
  }
  const key=uid||''
  const [events,wallet,history,flights,theme]=await db.batch([
    db.prepare(`SELECT e.*, b.stake,b.choice,b.payout,b.created AS placed,
      (s.event IS NOT NULL) AS saved, (SELECT count(*) FROM bets WHERE event=e.id) AS players
      FROM events e LEFT JOIN bets b ON b.event=e.id AND b.user=?
      LEFT JOIN saved s ON s.event=e.id AND s.user=? ORDER BY e.created DESC`).bind(key,key),
    db.prepare(balanceSQL).bind(key,key,key,key),
    db.prepare('SELECT source,amount FROM rewards WHERE user=? AND (source GLOB ? OR source GLOB ?) ORDER BY created DESC').bind(key,'game:'+day()+':*','promo:*'),
    db.prepare('SELECT '+flightFields+' FROM flights WHERE user=? ORDER BY created DESC LIMIT 6').bind(key),
    db.prepare('SELECT settings FROM appearance WHERE user=?').bind(key)])
  const account=await publicProfile(db,uid)
  const games=Object.entries(prizes).map(([game,amount])=>({game,amount,limit,wins:history.results.filter(r=>r.source.startsWith(dailyKey(game))).length}))
  const redeemed=history.results.filter(r=>r.source.startsWith('promo:')).map(r=>r.amount)
  return json({settings:preferences(JSON.parse(theme.results[0]?.settings||"{}")),events:events.results.map(e=>({...e,options:JSON.parse(e.options)})),balance:wallet.results[0].balance,signed:!!uid,categories,games,redeemed,bonus,account,flights:flights.results,now:Date.now()})
}

async function demoAction(db,p){
 const uid='local',now=Date.now(),env={DB:db,PROMO_CODES:'["DEMO"]'}
 await currentFlight(db,uid,now)
 if(!p)return state(db,uid)
 const {action,choice,stake}=p
  if(action==='standings')return standings(db,uid,p)
  if(['launch','flight','cash'].includes(action))return flightAPI(db,uid,p,now)
  if(['caseStock','buySupply','openCase'].includes(action))return caseAPI(db,uid,p)
  if(['locker','buy','upgrade','sell'].includes(action))return itemAPI(db,uid,p)
  if(action==='appearance'){
    const settings=preferences(p.settings)
    await db.prepare('INSERT INTO appearance(user,settings) VALUES(?,?) ON CONFLICT(user) DO UPDATE SET settings=excluded.settings')
      .bind(uid,JSON.stringify(settings)).run()
    return json({settings})
  }
  if(action==='ledger')return ledger(db,uid,p)
  if(action==='redeem')return redeem(env,uid,p)
  if(action==='start'||action==='finish')return play(db,uid,p)
  const id=clean(p.id),ev=await db.prepare('SELECT * FROM events WHERE id=?').bind(id).first()
  if(!ev)return bad('Событие не найдено.',404)
  const options=JSON.parse(ev.options)
  if(action==='save'){
    await db.prepare(p.saved?'INSERT OR IGNORE INTO saved(user,event) VALUES(?,?)':'DELETE FROM saved WHERE user=? AND event=?').bind(uid,id).run()
  } else if(action==='bet'){
    if(!Number.isInteger(choice)||!options[choice]||!Number.isInteger(stake)||stake<1||stake>MAX_STAKE)return bad('Проверьте вариант и сумму ставки.')
    const payout=Math.floor(stake*options[choice][1]/100)
    // The balance check and debit share a single SQLite write statement.
    const result=await db.prepare(`INSERT OR IGNORE INTO bets(user,event,choice,stake,payout,created)
      SELECT ?,id,?,?,?,? FROM events WHERE id=? AND result IS NULL AND deadline>unixepoch('subsec')*1000
      AND ?>=1 AND ?<= (${balanceSQL})`).bind(uid,choice,stake,payout,Date.now(),id,stake,stake,uid,uid,uid,uid).run()
    if(!result.meta.changes)return bad('Не удалось принять ставку. Проверьте баланс, срок и предыдущие ставки.',409)
  } else return bad('Неизвестное действие.')
  return state(db,uid)
}
// SQLite живёт только в браузере. У каждой копии на GitHub Pages своё сохранение.
const engine=initSqlJs()
const saveKey='vasya-local-v11:'+location.pathname.replace(/index\.html$/,'')
let database, lastSnapshot, dirty=false, volatile=false, queue=Promise.resolve()
function temporary(){
 volatile=true
 document.getElementById('modeInfo').textContent='Демо · сохранение недоступно'
}
async function loadStorage(){
 const SQL=await engine
 let saved=null
 if(!volatile)try{saved=localStorage.getItem(saveKey)}catch{temporary()}
 if(database&&(volatile||saved===lastSnapshot))return
 const db=saved?new SQL.Database(Uint8Array.from(atob(saved),c=>c.charCodeAt(0))):new SQL.Database()
 if(!saved){
   db.run(migrations)
   db.run("INSERT INTO accounts(id,login,name,method,created,opening) VALUES('local','player','Игрок','Локальная игра',?,10000)",[Date.now()])
   dirty=true
 }
 database?.close()
 database=db
 lastSnapshot=saved
}
function persist(){
 if(!dirty||volatile)return
 try{
  const bytes=database.export()
  let raw=''
  for(let i=0;i<bytes.length;i+=8192)raw+=String.fromCharCode(...bytes.subarray(i,i+8192))
  const encoded=btoa(raw)
  localStorage.setItem(saveKey,encoded)
  lastSnapshot=encoded
  dirty=false
 }catch{temporary()}
}
function prepare(sql,values=[]){
 function query(){
  const stmt=database.prepare(sql),results=[]
  try{
   stmt.bind(values)
   while(stmt.step())results.push(stmt.getAsObject())
   const changes=database.getRowsModified()
   if(!/^\s*(SELECT|WITH)\b/i.test(sql)&&changes)dirty=true
   return {results,meta:{changes}}
  }finally{stmt.free()}
 }
 return {bind:(...args)=>prepare(sql,args),run:query,all:query,first:()=>query().results[0]??null}
}
const memoryDB={prepare,batch(batch){
 database.run('BEGIN')
 try{const values=batch.map(q=>q.all());database.run('COMMIT');return values}
 catch(error){database.run('ROLLBACK');throw error}
}}
async function playInBrowser(payload){
 await loadStorage()
 try{
  const reply=await demoAction(memoryDB,payload)
  if(reply.error)throw new Error(reply.error)
  return reply
 }finally{persist()}
}
function localApi(payload){
 const task=()=>navigator.locks?.request?navigator.locks.request(saveKey,()=>playInBrowser(payload)):playInBrowser(payload)
 const reply=queue.then(task,task)
 queue=reply.catch(()=>{})
 return reply
}
document.getElementById('startOver').addEventListener('click',()=>{
 if(!confirm('Сбросить местный баланс, ставки, предметы и настройки? Аккаунт на основном сайте останется без изменений.'))return
 try{localStorage.removeItem(saveKey)}catch{}
 location.reload()
})

return localApi
})()
