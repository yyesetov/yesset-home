import {flushSync} from 'react-dom'
import {useState,useEffect,ReactNode} from 'react'
import {Search,SlidersHorizontal,LayoutGrid,List,Ellipsis,Package,ChevronDown,ChevronRight,Check,ArrowDownUp,X,Info,ArrowLeftRight,Trash2,Pencil,Calculator,Download,Plus,Truck,CalendarDays,CircleCheck,Boxes,Box,ChartNoAxesCombined,Store,Clock3,BookOpen,MapPin} from 'lucide-react'
import {Row,categories,available,state,status,margin,gain,fee,moves,dateKey} from './data'
import {Stock,Pic,Select,Field,Panel,Results,Costs,Empty,money,pct,shortDate,exportCSV} from './ui'
const unique=(a:string[])=>Array.from(new Set(a.filter(Boolean)))
const matches=(p:Row,q:string)=>[p.name,p.sku,p.collection,p.cat,p.supplier,p.material].join(' ').toLowerCase().includes(q.trim().toLowerCase())
const sum=(a:Row[],fn:(p:Row)=>number)=>a.reduce((s,p)=>s+fn(p),0)
function Find({value,set}:any){
 const [short,limit]=useState(false)
 useEffect(()=>{const media=window.matchMedia('(max-width:640px)');const update=()=>limit(media.matches);update();media.addEventListener('change',update);return()=>media.removeEventListener('change',update)},[])
 return <div className="find"><Search/><input type="search" aria-label="Поиск" placeholder={short?'Поиск':'Поиск по каталогу'} value={value} onChange={e=>set(e.target.value)}/></div>}
function Tabs({items,index,set,children}:any){return <div className="tabs">{items.map(([name,n]:any,i:number)=><button key={name} onClick={()=>set(i)} className={index===i?'current':''}>{name}{n!=null&&<b>{n}</b>}</button>)}{children}</div>}
const defaults={id:'',cat:'Все категории',collection:'Все коллекции',supplier:'Все поставщики',status:'Любое наличие',min:'',max:''}
const sorts=['По умолчанию','По названию','Сначала дешевле','Сначала дороже','По убыванию маржи','По остатку']
export function Catalog({products,open,go,tab,switchTab,demo,movement}:any){
 const [q,search]=useState(''),[f,filter]=useState<Row>(defaults),[draft,edit]=useState<Row>(defaults),[mode,view]=useState(false),[sort,order]=useState(sorts[0]),[popup,pop]=useState(''),[menu,more]=useState('')
 const items:Row[]=products.filter((p:Row)=>matches(p,q)&&['cat','collection','supplier','status'].every(k=>f[k]===(defaults as Row)[k]||f[k]===(k==='status'?state(p):p[k]))&&(!f.min||p.price>=+f.min)&&(!f.max||p.price<=+f.max))
 items.sort((a,b)=>[0,a.name.localeCompare(b.name,'ru'),a.price-b.price,b.price-a.price,margin(b)-margin(a),available(b)-available(a)][sorts.indexOf(sort)])
 const collections=unique(products.map((p:Row)=>p.collection))
 const count=Object.keys(defaults).filter(k=>k!=='cat'&&f[k]!==(defaults as Row)[k]).length
 function reset(){filter(defaults);search('');order(sorts[0])}
 function action(key:string,p:Row){more('');if(key==='move')movement(p);else if(key==='calc')go(key,p.id);else open(key,p)}
 const field=(k:string,title:string,options:any)=><Field {...{k,title,v:draft,set:edit,options}}/>
 const changeView=(next:boolean)=>{
  if(next===mode)return
  if(!document.startViewTransition||matchMedia('(prefers-reduced-motion:reduce)').matches||items.length>45){view(next);return}
  document.startViewTransition(()=>flushSync(()=>view(next)))
 }
 const tabs=(i:number)=>{switchTab(i===1);reset();more('')}
 return <>
 <Tabs items={[[ 'Все товары',products.length],['Коллекции',collections.length]]} index={+tab} set={tabs}>{demo&&<button className="demo" aria-label="Демоданные" onClick={()=>open('clear')}><Info size={15}/>Демоданные</button>}</Tabs>
 <div className="tools">
 <Find value={q} set={search}/>
 <Select cls="categories" title="Категории" options={[defaults.cat,...categories]} value={f.cat} onChange={(cat:string)=>filter({...f,cat})}/>
 <button className={'filter '+(count?'selected':'')} onClick={()=>{edit(f);pop('filters')}} aria-label="Фильтры"><SlidersHorizontal/><span>Фильтры</span>{count>0&&<b>{count}</b>}</button>
 <div className="space"/>
 <button className={'icon sort '+(sort!==sorts[0]?'selected':'')} title={'Сортировка · '+sort} aria-label="Сортировка" onClick={()=>pop('sort')}><ArrowDownUp/></button>
 <div className={'switch '+(mode?'isList':'')}>{[LayoutGrid,List].map((Icon,i)=><button className={+mode===i?'on':''} aria-label={i?'Список':'Плитка'} key={i} aria-pressed={+mode===i} onClick={()=>changeView(!!i)}><Icon/></button>)}</div>
 </div>
 {(count>0||sort!==sorts[0]||f.cat!==defaults.cat)&&<div className="chips">{Object.keys(defaults).filter(k=>f[k]!==(defaults as Row)[k]).map(k=><button key={k} onClick={()=>filter({...f,[k]:(defaults as Row)[k]})}>{k==='min'?'от '+money(+f[k]):k==='max'?'до '+money(+f[k]):f[k]}<X/></button>)}{sort!==sorts[0]&&<button onClick={()=>order(sorts[0])}>{sort}<X/></button>}<button onClick={reset}>Сбросить</button></div>}
 {!items.length?<Empty text={products.length?'Ничего не найдено':'Каталог пока пуст'}>{products.length>0&&<button onClick={reset}>Сбросить поиск и фильтры</button>}</Empty>:tab?<div key="sets" className={'cards sets '+(mode?'list':'')}>{unique(items.map(p=>p.collection)).map((c,i)=>{
 const group=items.filter(p=>p.collection===c)
 return <button key={c} style={{viewTransitionName:"set-"+i,animationDelay:(i<9?i*40:0)+"ms"}} className="set" onClick={()=>{filter({...f,collection:c});switchTab(false)}}><div className="photo"><Pic p={group[0]}/></div><div><h2>{c}</h2><span>Позиций {group.length} · В наличии {sum(group,available)} шт.</span></div><ChevronRight/></button>
 })}</div>:<div key="goods" className={'cards '+(mode?'list':'')}>{items.map((p,i)=><article key={p.id} className="card" style={{viewTransitionName:"product-"+i,animationDelay:(i<9?i*36:0)+"ms"}}>
 <button className="cardBody" onClick={()=>open('detail',p)}>
 <div className="photo"><Pic p={p}/><Stock p={p}/></div>
 <div className="cardText"><h3>{p.name}</h3><div className="sub"><span>{p.collection==='Без коллекции'?p.collection:'Коллекция '+p.collection}</span><span><Box/>{available(p)} шт.</span></div>
 <div className="price"><strong>{money(p.price)}</strong><span>Маржа <b className={margin(p)<0?'red':''}>{pct(margin(p))}</b></span></div></div>
 </button>
 <button className="dots" aria-label={'Действия · '+p.name} onClick={()=>more(menu===p.id?'':p.id)}><Ellipsis/></button>
 {menu===p.id&&<><button className="overlay" aria-label="Закрыть действия" onClick={()=>more('')}/><div className="popover" onKeyDown={e=>{if(e.key==='Escape')more('')}}>
 {([['product',Pencil,'Изменить'],['move',ArrowLeftRight,'Операция'],['calc',Calculator,'Рассчитать'],['remove',Trash2,'Удалить']] as const).map(([key,Icon,t],i)=><button key={key} autoFocus={!i} onClick={()=>action(key,p)}><Icon/>{t}</button>)}</div></>}
 </article>)}</div>}
 {popup&&<Panel small title={popup==='sort'?'Сортировка':'Фильтры'} close={()=>pop('')}>{popup==='sort'?sorts.map(s=><button className="line" key={s} onClick={()=>{order(s);pop('')}}>{s}{s===sort&&<Check/>}</button>):<form onSubmit={e=>{e.preventDefault();filter(draft);pop('')}}>
 {field('cat','Категория',[defaults.cat,...categories])}{field('collection','Коллекция',[defaults.collection,...collections])}{field('status','Наличие',[defaults.status,...status])}{field('supplier','Поставщик',[defaults.supplier,...unique(products.map((p:Row)=>p.supplier))])}
 <div className="fields">{['min','max'].map((k,i)=><label key={k}>{i?'Цена до, ₸':'Цена от, ₸'}<input type="number" min={i?draft.min||0:0} value={draft[k]} onChange={e=>edit({...draft,[k]:e.target.value})}/></label>)}</div>
 <footer><button type="button" onClick={()=>edit(defaults)}>Сбросить</button><button className="primary">Применить</button></footer>
 </form>}</Panel>}
 </>
}
export function Inventory({products,rows,open,movement}:any){
 const [tab,select]=useState(0),[q,search]=useState(''),[filter,set]=useState('Все операции')
 const logs:Row[]=rows.filter((r:Row)=>r.type==='log').reverse()
 const data:Row[]=(tab?logs:products).filter((p:Row)=>matches(p,q)&&(!tab||filter==='Все операции'||filter===p.action))
 function download(){
 const list=tab?[['Дата','Товар','Артикул','Операция','Кол-во','Остаток','Выручка','Прибыль','Комментарий'],...data.map(p=>[new Date(p.at).toLocaleString('ru',{timeZone:'Asia/Almaty'}),p.name,p.sku,p.action,p.n,p.balance,p.revenue,p.profit,p.note])]:[['Артикул','Название','Категория','Коллекция','Поставщик','Материалы','Размеры','На складе','Резерв','В пути','Доступно','Себестоимость','Доставка','Kaspi %','Цена','Прибыль','Маржа %'],...data.map(p=>[p.sku,p.name,p.cat,p.collection,p.supplier,p.material,p.size,p.qty,p.reserve,p.transit,available(p),p.cost,p.ship,p.rate,p.price,gain(p),pct(margin(p))])]
 exportCSV(list,tab?'YESSET-журнал':'YESSET-остатки')
 }
 return <><Tabs items={[[ 'Остатки',products.length],['Журнал',logs.length]]} index={tab} set={(i:number)=>{select(i);search('');set('Все операции')}}/>
 <div className="stats tiles">{(tab?[['Продано, шт.',sum(logs,p=>p.action.startsWith('Продажа')?p.n:p.action==='Возврат'?-p.n:0)],['Выручка',money(sum(logs,p=>p.revenue||0))],['Прибыль от продаж',money(sum(logs,p=>p.profit||0))]]:[['На складе',sum(products,p=>p.qty)],['В резерве',sum(products,p=>p.reserve)],['В пути',sum(products,p=>p.transit)],['Доступно',sum(products,available)]]).map(([t,n])=><div key={t}>{t}<b>{n}</b></div>)}</div>
 <div className="tools"><Find value={q} set={search}/>{!!tab&&<Select title="Операции" options={['Все операции','Начальный остаток',...moves]} value={filter} onChange={set}/>}<div className="space"/><button onClick={download}><Download/>CSV</button></div>
 {!data.length?<Empty text="Нет записей"/>:tab?<div className="sheet">{data.map(p=><div className="log" key={p.id}><div><strong>{p.name}</strong><small>{p.sku} · {new Date(p.at).toLocaleString('ru',{timeZone:'Asia/Almaty',dateStyle:'short',timeStyle:'short'})}</small></div><div>{p.action} · {p.n} шт.<small>Остаток {p.balance} шт.</small></div><div>{p.revenue?money(p.revenue):''}<small>{p.revenue?'Прибыль '+money(p.profit):''}</small></div><span>{p.note}</span></div>)}</div>:<div className="sheet">{data.map(p=><div className="inventory" key={p.id}><button className="ident" onClick={()=>open('detail',p)}><Pic p={p}/><div>{p.name}<small>{p.sku}</small></div></button><div className="stats">{[['Склад',p.qty],['Резерв',p.reserve],['В пути',p.transit],['Доступно',available(p)]].map(([t,n])=><div key={t}>{t}<b>{n}</b></div>)}</div><button className="icon" aria-label={'Операция · '+p.name} onClick={()=>movement(p)}><ArrowLeftRight/></button></div>)}</div>}
 </>
}
export function Finance({product:p,products,rows,open,choose,config,page,create}:any){
 const [v,set]=useState<Row>({...p,fixed:config.fixed,n:1})
 useEffect(()=>set({...p,fixed:config.fixed,n:1}),[p?.id,p?.price,p?.ship,p?.cost,p?.rate,config.fixed])
 if(!p)return <Empty text="Добавьте товар для расчётов"><button onClick={create}><Plus/>Добавить товар</button></Empty>
 const g=gain(v),valid=['price','rate','cost','ship','fixed','n'].every(k=>Number.isFinite(v[k])&&v[k]>=0)&&v.rate<=100&&v.price>0&&Number.isInteger(v.n)&&v.n>=1
 const offers:Row[]=rows.filter((x:Row)=>x.type==='offer'&&x.product===p.id)
 const all=[p,...offers].sort((a,b)=>a.cost+a.ship-b.cost-b.ship)
 return <><div className="picker"><Pic p={p}/><label>Выберите товар<Select title="Товар" value={p.id} onChange={choose} options={products.map((x:Row)=>({id:x.id,name:x.name+' · '+x.sku}))}/></label></div>
 {page==='calc'?<div className="columns"><div className="sheet pad"><h2>Экономика товара</h2><Costs {...{v,set}}/><div className="fields"><Field title="Продаж в месяц, шт." {...{v,set}} k="n" num min={1}/><Field title="Расходы в месяц, ₸" {...{v,set}} k="fixed" num/></div><button onClick={()=>set({...p,fixed:config.fixed,n:1})}>Сбросить</button></div>
 <div className="sheet pad">{valid?<><h2>Безубыточность</h2>
 <div className="result big"><div><span>Минимум продаж за месяц</span><strong>{g>0?Math.ceil(v.fixed/g).toLocaleString('ru')+' шт.':'Недостижимо'}</strong></div></div>
 <div className="spec">{[['Выручка',money(v.price*v.n)],['Комиссия Kaspi',money(fee(v)*v.n)],['Прибыль до расходов',money(g*v.n)],['Постоянные расходы',money(v.fixed)],['Итог за месяц',money(g*v.n-v.fixed)]].map(([t,n])=><div key={t}><span>{t}</span><b>{n}</b></div>)}</div>
 <p className="hint">{g<=0?'Для покрытия расходов нужна положительная прибыль с единицы. ':''}Расчёт для одного товара без налогов и прочих затрат. Изменения в калькуляторе не влияют на каталог.</p>
 <button onClick={()=>open('product',{...p,cost:v.cost,ship:v.ship,price:v.price,rate:v.rate})}>Перенести в карточку</button></>:<p>Проверьте цены, процент комиссии и число продаж.</p>}</div></div>:<>
 <h2>Сравнение поставок</h2><div className="offers">{all.map(x=>{
 const current=x.id===p.id,total=x.cost+x.ship,diff=p.cost+p.ship-total
 return <div className="sheet pad" key={x.id}><div className="between"><h3>{x.supplier||'Без поставщика'}</h3>{current?<span className="tag">В каталоге</span>:<button className="icon" aria-label="Изменить вариант" onClick={()=>open('offer',x)}><Pencil/></button>}</div>
 <span className="hint">{x.method||'Основная поставка'}{x.days!=null?' · '+x.days+' дн.':''}</span>
 <div className="spec">{[['Себестоимость',x.cost],['Доставка',x.ship],['Итого за шт.',total],['Прибыль',gain({...p,cost:x.cost,ship:x.ship})]].map(([t,n])=><div key={t}><span>{t}</span><b>{money(+n)}</b></div>)}</div>
 {!current&&<><span className="hint">{diff>0?'Дешевле на '+money(diff):diff<0?'Дороже на '+money(-diff):'Та же стоимость'}</span><button onClick={()=>open('apply',x)}>Применить</button></>}
 </div>})}</div></>}
 </>
}
export function Planner({page,plan,save,open,busy}:any){
 const [tab,setTab]=useState(0),[filter,set]=useState('Все площадки')
 const content=page==='content',done=plan.filter((x:Row)=>x.done).length
 const list=plan.filter((x:Row)=>(!tab||x.done===(tab===2))&&(filter==='Все площадки'||x.tag===filter)).sort((a:Row,b:Row)=>Number(a.done)-Number(b.done)||(a.date||'z').localeCompare(b.date||'z'))
 return <>
 {page==='launch'&&<div className="result progress"><div><span>Готовность салона</span><strong>{done} из {plan.length} этапов</strong></div><progress max={plan.length||1} value={done}/></div>}
 <Tabs items={[[ 'Все',plan.length],[content?'В плане':'В работе',plan.length-done],[content?'Опубликовано':'Готово',done]]} index={tab} set={setTab}/>
 {content&&<div className="tools"><Select options={['Все площадки','Instagram','TikTok']} value={filter} onChange={set} title="Площадка"/></div>}
 {!list.length?<Empty text="Здесь пока нет записей"/>:<div className="sheet plans">{list.map((x:Row)=><div className={'task '+(x.done?'complete':'')} key={x.id}><button className="tick" disabled={busy} aria-label={x.done?'Вернуть в работу':content?'Отметить опубликованным':'Завершить'} onClick={()=>save([{...x,done:!x.done}])}>{x.done&&<Check/>}</button><button className="taskBody" onClick={()=>open('plan',x)}><div><strong>{x.name}</strong>{(x.note||x.owner||content)&&<small>{[x.owner,content&&x.format,x.note].filter(Boolean).join(' · ')}</small>}</div><span className="tag">{x.tag}</span><span className={'due '+(!x.done&&x.date&&x.date<dateKey()?'red':'')}><CalendarDays/>{shortDate(x.date)}</span><ChevronRight/></button></div>)}</div>}
 </>
}
