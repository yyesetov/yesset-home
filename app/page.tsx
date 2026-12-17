'use client'
import {Brand,GlassLight,NavigationLens} from './glass'
import {useEffect,useState,useRef} from 'react'
import {LayoutGrid,Package,Truck,Calculator,ListChecks,CalendarDays,Store,Settings2,MapPin,ChevronsUpDown,Plus,Bell,Menu,X,ChevronRight,Check,Info,RefreshCw,ArrowLeftRight,Warehouse,Boxes,BookOpen,PanelsTopLeft,ClipboardCheck,Settings,Archive,ChartNoAxesCombined,Download,Trash2} from 'lucide-react'
import {Row,seed,uid,status,moves,available,state,margin,gain,fee,dateKey,categories,change} from './data'
import {Panel,Select,Field,Costs,Stock,Pic,Results,Upload,money,pct,shortDate,Empty,exportCSV} from './ui'
import {Catalog,Inventory,Finance,Planner} from './views'
const pages:any={
 catalog:['Каталог',LayoutGrid,'Добавить товар'],stock:['Склад',Boxes,'Операция'],offers:['Поставщики',Truck,'Добавить вариант'],calc:['Калькулятор',Calculator,''],
 tasks:['Задачи',ClipboardCheck,'Новая задача'],content:['Контент-план',CalendarDays,'Новая публикация'],launch:['Открытие Ncity',Store,'Добавить этап']
}
const tags:any={tasks:['Обычный','Высокий','Низкий'],content:['Instagram','TikTok'],launch:['Помещение','Товары','Продажи','Маркетинг','Команда','Документы']}
const kinds:any={tasks:'задачу',content:'публикацию',launch:'этап',product:'товар',offer:'вариант'}
export default function Page(){
 const [rows,setRows]=useState<Row[]>([]),[rev,setRev]=useState(-1),[error,fail]=useState(''),[busy,lock]=useState(false),[msg,tell]=useState(''),[page,setPage]=useState('catalog'),[mobile,menu]=useState(false),[modal,show]=useState(''),[v,set]=useState<Row>({id:''}),[selected,choose]=useState(''),[tab,switchTab]=useState(false)
 const timer=useRef<any>(null),saving=useRef(false)
 const group=(type:string)=>rows.filter(x=>x.type===type)
 const products=group('product'),plan=group(page),demo=rows.some(r=>r.demo),config=group('settings')[0]||{id:'config',type:'settings',rate:12.5,fixed:1200000,owner:'Ерген',location:'ТЦ Ncity',city:'Астана'}
 const product=products.find(p=>p.id===selected)||products[0]
 const active=products.find(p=>p.id===v.product)
 const low=products.filter(p=>available(p)<2),urgent=rows.filter(x=>tags[x.type]&&!x.done&&x.date&&x.date<=dateKey())
 function toast(t:string){clearTimeout(timer.current);tell(t);timer.current=setTimeout(()=>tell(''),3000)}
 async function load(quiet=false){
  try{
   const r=await fetch('/api/data',{cache:'no-store'})
   if(!r.ok)throw Error()
   const data:any=await r.json()
   if(quiet&&(saving.current||data.rev<=rev))return
   setRows(data.rev?data.rows:seed());setRev(data.rev);if(!quiet)fail('')
  }catch{if(!quiet)fail('Не удалось загрузить данные. Проверьте соединение.')}
 }
 useEffect(()=>{load()},[])
 useEffect(()=>{if(rev<0||modal)return;const refresh=()=>{if(!document.hidden)load(true)};window.addEventListener('focus',refresh);return()=>window.removeEventListener('focus',refresh)},[rev,modal])
 function close(){show('');fail('')}
 function go(key:string,id=''){setPage(key);menu(false);close();switchTab(false);if(id)choose(id);window.scrollTo(0,0)}
 function open(key:string,item:Row={id:''}){fail('');set(item);menu(false);show(key)}
 async function save(changes:Row[],note='Сохранено'){
  if(saving.current||rev<0)return
  saving.current=true;lock(true);fail('')
  try{
   const map=new Map(rows.map(x=>[x.id,x]))
   for(const x of changes){if(x.remove)map.delete(x.id);else map.set(x.id,x)}
   const next=Array.from(map.values())
   const r=await fetch('/api/data',{method:'POST',headers:{'Content-Type':'application/json','x-yesset':'1'},body:JSON.stringify({rev,changes:rev===0?next:changes,clearDemo:note==='Примеры удалены'})})
   if(r.status===409){close();await load();toast('Данные изменились на другом устройстве. Повторите действие.');return}
   if(!r.ok)throw Error()
   setRev((await r.json() as any).rev);setRows(next);close();toast(note)
  }catch{fail('Изменения не сохранены. Проверьте соединение и повторите.')}finally{saving.current=false;lock(false)}
 }
 function movement(p:Row,action='Приход'){open('move',{id:uid(),type:'log',action,product:p.id,n:1,price:p.price,rate:p.rate,note:''})}
 function applyOffer(){
  if(!active)return
  const updated={...active,supplier:v.supplier,cost:v.cost,ship:v.ship,method:v.method,days:v.days}
  const previous={...v,supplier:active.supplier||'Без поставщика',cost:active.cost,ship:active.ship,method:active.method||'Основная поставка',days:active.days}
  save([updated,previous],'Условия обновлены')
 }
 function create(){
  if(page==='catalog'||(!product&&['stock','offers','calc'].includes(page)))return open('product',{type:'product',id:uid(),name:'',collection:'',sku:'YS-'+Math.max(1001,...products.map(p=>Number(p.sku?.match(/^YS-(\d+)$/)?.[1]||0)+1)),cat:categories[0],qty:0,reserve:0,transit:0,rate:config.rate,cost:0,ship:0,price:0})
  if(page==='stock')return movement(product)
  if(page==='offers')return open('offer',{type:'offer',id:uid(),product:product.id,supplier:product.supplier,cost:product.cost,ship:product.ship,method:'Автодоставка',days:14,demo:product.demo})
  open('plan',{type:page,id:uid(),tag:tags[page][0],date:dateKey(),name:'',done:false,format:'Видео',note:''})
 }
 const exists=rows.some(x=>x.id===v.id)
 const sale=modal==='move'&&['Продажа','Продажа из резерва','Возврат'].includes(v.action)
 const future=active&&modal==='move'?change(active,v.action,v.n):null
 function submit(e:any){
  e.preventDefault()
  const t={...v}
  for(const k in t)if(typeof t[k]==='string')t[k]=t[k].trim()
  if(['product','plan'].includes(modal)&&!t.name||modal==='product'&&!t.sku||modal==='offer'&&(!t.supplier||!t.method)||modal==='settings'&&(!t.owner||!t.city||!t.location))return fail('Заполните обязательные поля.')
  if(modal==='product'){
   if(products.some(p=>p.id!==v.id&&p.sku.toLowerCase()===t.sku.toLowerCase()))return fail('Такой артикул уже существует.')
   if(!t.collection)t.collection='Без коллекции'
   if(!exists){choose(t.id);switchTab(false)}
   if(!exists&&t.qty)return save([t,{type:'log',id:uid(),action:'Начальный остаток',product:t.id,name:t.name,sku:t.sku,n:t.qty,at:Date.now(),balance:t.qty}],'Товар добавлен')
  }
  if(modal==='move'){
   if(!future||!active)return fail('Недостаточно единиц для операции.')
   const f={...active,price:t.price,rate:t.rate}
   return save([future,{...t,demo:active.demo,name:active.name,sku:active.sku,balance:future.qty,at:Date.now(),revenue:sale?t.n*t.price*(t.action==='Возврат'?-1:1):0,profit:sale?t.n*gain(f)*(t.action==='Возврат'?-1:1):0}],'Остатки обновлены')
  }
  save([t])
 }
 const nav=(keys:string[])=>keys.map(k=>{const [title,Icon]=pages[k];return <button key={k} aria-current={page===k?'page':undefined} className={page===k?'active':''} onClick={()=>go(k)}><Icon/>{title}{k==='tasks'&&group(k).some(x=>!x.done)&&<b>{group(k).filter(x=>!x.done).length}</b>}</button>})
 const field=(k:string,title:string,options:any={})=><Field {...{v,set,k,title,...options}}/>
 const num=(k:string,title:string,options:any={})=>field(k,title,{num:true,...options})
 const title=pages[page][0],action=pages[page][2]
 const props={products,rows,plan,open,go,save,product,choose,movement,create,config,tab,switchTab,busy,page,demo}
 const editor=['product','move','plan','settings','offer'].includes(modal)
 const header:any={detail:'Карточка товара',product:exists?'Редактирование товара':'Новый товар',move:'Движение товара',plan:exists?'Редактирование':action,offer:'Вариант поставки',settings:'Настройки',notifications:'Уведомления',remove:'Удалить '+kinds[v.type]+'?',clear:'Демонстрационные данные',apply:'Применить условия?'}
 return <>
 {mobile&&<button className="shade" aria-label="Скрыть меню" onClick={()=>menu(false)}/>}
 <GlassLight/><aside className={mobile?'shown':''}>
 <button className="brand" onClick={()=>go('catalog')} aria-label="YESSET home · Каталог"><Brand light/></button>
 <nav><NavigationLens page={page}/><h4>Управление</h4>{nav(['catalog','stock','offers','calc'])}<h4>Планирование</h4>{nav(['tasks','content','launch'])}</nav>
 <div className="foot"><button onClick={()=>open('settings',config)}><Settings/>Настройки</button><button className="profile" onClick={()=>open('settings',config)}><span className="avatar">{config.owner[0]}</span><div>{config.owner}<small>Владелец</small></div><ChevronsUpDown/></button></div>
 </aside>
 <main><div className="container">
 <div className="mobileBar"><button className="icon" aria-label="Меню" onClick={()=>menu(true)}><Menu/></button><button aria-label="YESSET home · Каталог" className="mobileLogo" onClick={()=>go('catalog')}><Brand/></button><button className="icon bell" aria-label="Уведомления" onClick={()=>open('notifications')}><Bell/>{!!(urgent.length+low.length)&&<i/>}</button></div>
 <div key={page} className="pageView"><header className="top"><div><h1>{title}</h1><div className="location"><MapPin size={16}/>{config.city} <span>·</span> {config.location}</div></div>
 <div className="actions"><button className="icon bell" aria-label="Уведомления" onClick={()=>open('notifications')}><Bell/>{!!(urgent.length+low.length)&&<i/>}</button>
 {action&&<button className="primary" disabled={rev<0||busy} onClick={create}><Plus/>{!product&&['stock','offers'].includes(page)?'Добавить товар':action}</button>}</div></header>
 {error&&!modal&&<div className="error">{error}<button onClick={()=>load()}><RefreshCw/>Обновить</button></div>}
 {rev<0?!error&&<div className="loading">Загружаем данные…</div>:page==='catalog'?<Catalog {...props}/>:page==='stock'?<Inventory {...props}/>:['offers','calc'].includes(page)?<Finance key={page} {...props}/>:<Planner key={page} {...props}/>}
 </div></div></main>
 {modal&&<Panel key={modal} small={['remove','clear','apply'].includes(modal)} {...{title:header[modal],close,error,busy}}>
 {modal==='detail'&&<>
 <div className="hero"><Pic p={v}/><Stock p={v}/></div>
 <div className="between"><h2>{v.name}</h2><span className="hint">{v.sku}</span></div>
 <div className="stats">{[['На складе',v.qty],['В резерве',v.reserve],['В пути',v.transit],['Доступно',available(v)]].map(([l,n])=><div key={l}>{l}<b>{n}</b></div>)}</div>
 <div className="spec">{[['Категория',v.cat],['Коллекция',v.collection],['Материалы',v.material],['Размеры, см',v.size],['Поставщик',v.supplier],['Себестоимость',money(v.cost)],['Доставка',money(v.ship)],['Kaspi · '+pct(v.rate),money(fee(v))],['Розничная цена',money(v.price)]].map(([l,n])=><div key={l}><span>{l}</span><b>{n||'—'}</b></div>)}</div>
 <Results p={v}/><div className="wrap"><button onClick={()=>go('offers',v.id)}><Truck/>Сравнить</button><button onClick={()=>go('calc',v.id)}><Calculator/>Рассчитать</button><button className="icon red" aria-label="Удалить товар" onClick={()=>open('remove',v)}><Trash2/></button></div>
 <footer><button onClick={()=>open('product',v)}>Изменить</button><button className="primary" onClick={()=>movement(v,available(v)?'Продажа':'Приход')}><ArrowLeftRight/>Операция</button></footer></>}
 {editor&&<form onSubmit={submit}>
 {modal==='product'&&<>
 <Upload {...{v,set,lock}}/>{field('name','Название',{required:true,placeholder:'Например, диван Bellagio'})}
 <div className="fields">{field('sku','Артикул',{required:true})}{field('cat','Категория',{options:categories})}{field('collection','Коллекция',{list:'collections',placeholder:'Название'})}{field('supplier','Поставщик',{list:'suppliers'})}</div>
 <datalist id="collections">{Array.from(new Set(products.map(p=>p.collection))).map(c=><option key={c}>{c}</option>)}</datalist><datalist id="suppliers">{Array.from(new Set(products.map(p=>p.supplier))).map(c=><option key={c}>{c}</option>)}</datalist>
 {field('material','Материалы')}{field('size','Размеры (Ш × Г × В), см',{placeholder:'220 × 94 × 85'})}
 {!exists&&num('qty','Начальный остаток, шт.',{max:999999})}
 <h3>Цена и прибыль</h3><Costs v={v} set={set}/></>}
 {modal==='move'&&active&&<>
 <label>Товар<Select title="Товар" value={v.product} options={products.map(p=>({id:p.id,name:p.name+' · '+p.sku}))} onChange={(id:string)=>{const p=products.find(x=>x.id===id)!;set({...v,product:id,price:p.price,rate:p.rate})}}/></label>
 <div className="hint">Доступно {available(active)} шт. · В резерве {active.reserve} · В пути {active.transit}</div>
 {field('action','Операция',{options:moves})}{num('n','Количество, шт.',{min:1,max:999999})}
 {sale&&<><div className="fields">{num('price','Цена за единицу, ₸',{min:1})}{num('rate','Комиссия, %',{max:100,step:0.01})}</div><Results p={{...active,price:v.price,rate:v.rate}}/></>}
 {field('note','Комментарий',{placeholder:'Номер заказа или примечание'})}
 {future?<div className="notice">После операции на складе {future.qty} шт., из них доступно {available(future)}. В пути {future.transit} шт.</div>:<div className="error">Проверьте количество и доступный остаток.</div>}</>}
 {modal==='settings'&&<>
 {field('owner','Имя владельца',{required:true})}<div className="fields">{field('city','Город',{required:true})}{field('location','Салон',{required:true})}</div>
 {num('rate','Комиссия Kaspi для новых товаров, %',{step:0.01,max:100})}{num('fixed','Постоянные расходы в месяц, ₸')}
 <button type="button" onClick={()=>{close();load()}}><RefreshCw/>Обновить данные</button>
 {demo&&<button type="button" onClick={()=>open('clear')}><Info/>Демонстрационные данные</button>}</>}
 {modal==='offer'&&active&&<><h3>{active.name}</h3>{field('supplier','Поставщик',{required:true})}{field('method','Способ доставки',{required:true})}{num('days','Срок, дней',{max:999})}{num('cost','Себестоимость, ₸')}{num('ship','Доставка за единицу, ₸')}<Results p={{...active,cost:v.cost,ship:v.ship}}/></>}
 {modal==='plan'&&<>{field('name','Название',{required:true})}{field('tag',v.type==='tasks'?'Приоритет':v.type==='content'?'Площадка':'Раздел',{options:tags[v.type]})}
 {v.type==='content'&&field('format','Формат',{options:['Видео','Reels','История','Карусель','Фото']})}
 {field('date',v.type==='content'?'Дата публикации':'Срок',{type:'date'})}{field('owner','Ответственный')}
 <label>{v.type==='content'?'Текст публикации и сценарий':'Заметки'}<textarea maxLength={3000} value={v.note} onChange={e=>set({...v,note:e.target.value})}/></label>
 <label className="check"><input type="checkbox" checked={v.done} onChange={()=>set({...v,done:!v.done})}/>{v.type==='content'?'Опубликовано':'Выполнено'}</label></>}
 {v.demo&&<div className="hint">Демонстрационная запись</div>}
 <footer>{exists&&['offer','plan'].includes(modal)&&<button type="button" className="icon red" aria-label="Удалить" onClick={()=>open('remove',v)}><Trash2/></button>}<button type="button" onClick={close}>Отмена</button><button className="primary" disabled={modal==='move'&&!future} type="submit">{busy?'Сохранение…':modal==='move'?'Провести':'Сохранить'}</button></footer>
 </form>}
 {modal==='remove'&&<><p>{v.name||v.supplier}{v.type==='product'?' и связанные варианты поставки будут удалены. История операций сохранится.':' будет удалено без возможности восстановления.'}</p><footer><button onClick={close}>Отмена</button><button className="danger" onClick={()=>save([v,...group('offer').filter(a=>a.product===v.id)].map(x=>({id:x.id,remove:true})),'Удалено')}>Удалить</button></footer></>}
 {modal==='clear'&&<><p>Цены, фото и остатки в примерах условные. Можно удалить все примеры, включая изменения в них, операции с ними и пробные планы. Ваши собственные позиции и настройки сохранятся.</p><footer><button onClick={close}>Отмена</button><button className="danger" onClick={()=>save(rows.filter(x=>x.demo).map(x=>({id:x.id,remove:true})),'Примеры удалены')}>Убрать примеры</button></footer></>}
 {modal==='apply'&&active&&<><p>Обновить данные товара «{active.name}»? Поставщик {v.supplier}, себестоимость {money(v.cost)}, доставка {money(v.ship)}.</p><footer><button onClick={close}>Отмена</button><button className="primary" onClick={applyOffer}>Применить</button></footer></>}
 {modal==='notifications'&&<>{urgent.length>0&&<h3>Сегодня и просроченные</h3>}{urgent.map(x=><button className="line" key={x.id} onClick={()=>open('plan',x)}>{x.name}<small>{shortDate(x.date)}</small></button>)}{low.length>0&&<h3>Осталось меньше двух единиц</h3>}{low.map(x=><button className="line" key={x.id} onClick={()=>open('detail',x)}>{x.name}<small>{available(x)} шт.</small></button>)}{!urgent.length&&!low.length&&<p>Новых уведомлений нет.</p>}</>}
 </Panel>}
 {msg&&<div className="toast" role="status">{msg}</div>}</>
}
