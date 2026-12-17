import {useEffect,useRef,useState,ReactNode} from 'react'
import {ChevronDown,X,ImagePlus,Package,Check,CloudAlert} from 'lucide-react'
import {Row,state,status,margin,gain,fee} from './data'
export const money=(n:number)=>Math.round(n).toLocaleString('ru-RU')+' ₸'
export const pct=(n:number)=>n.toLocaleString('ru-RU',{maximumFractionDigits:1})+'%'
export const shortDate=(date:string)=>date?new Date(date+'T12:00').toLocaleDateString('ru',{day:'numeric',month:'short',year:'numeric'}):'Без срока'
export function Stock({p}:{p:Row}){return <span className={'stock s'+status.indexOf(state(p))}><i/>{state(p)}</span>}
export function Pic({p}:{p:Row}){return p.photo?<img loading="lazy" alt={p.name} src={p.photo}/>:<span className="noimg"><Package size={42}/></span>}
export function Select({options,value,onChange,title,icon,cls='',...props}:any){return <div className={'select '+cls}>{icon}<select aria-label={title} value={value} onChange={e=>onChange(e.target.value)} {...props}>{options.map((o:any)=>typeof o==='string'?<option key={o}>{o}</option>:<option key={o.id} value={o.id}>{o.name}</option>)}</select><ChevronDown size={16}/></div>}
export function Field({title,k,v,set,options,num=false,max=999999999,required=false,placeholder='',type,step=1,min=0,list}:any){
 const update=(x:string)=>set({...v,[k]:num&&x!==''?+x:x})
 return <label>{title}{options?<Select title={title} options={options} value={v[k]??''} onChange={update} required={required}/>:<input aria-label={title} type={num?'number':type||'text'} required={required||num} value={v[k]??''} min={num?min:undefined} max={num?max:undefined} step={num?step:undefined} maxLength={140} list={list} onChange={e=>update(e.target.value)} placeholder={placeholder}/>}</label>
}
export function Results({p}:{p:Row}){return <div className="result"><div><span>Прибыль за единицу</span><strong>{money(gain(p))}</strong></div><div><span>Маржа</span><strong>{pct(margin(p))}</strong></div></div>}
export function Costs({v,set}:{v:Row,set:any}){return <><div className="fields">{[['cost','Себестоимость, ₸'],['ship','Доставка за шт., ₸'],['rate','Комиссия Kaspi, %'],['price','Розничная цена, ₸']].map(([k,title])=><Field key={k} {...{v,set,k,title}} num max={k==='rate'?100:999999999} step={k==='rate'?0.01:1} min={k==='price'?1:0}/>)}</div><div className="hint">Комиссия с продажи {money(fee(v))}</div><Results p={v}/></>}
export function Panel({title,close,children,small=false,busy=false,error=''}:{title:string,close:()=>void,children:ReactNode,small?:boolean,busy?:boolean,error?:string}){
 const ref=useRef<HTMLDialogElement>(null)
 useEffect(()=>{const d=ref.current!;d.showModal();document.body.style.overflow='hidden';return()=>{d.close();document.body.style.overflow=''}},[])
 return <dialog ref={ref} className={small?'small':''} onCancel={e=>{e.preventDefault();if(!busy)close()}} onClick={e=>{if(e.target===ref.current&&!busy)close()}}><div className="inside"><header><h2>{title}</h2><button className="icon" aria-label="Закрыть" onClick={close} disabled={busy}><X/></button></header>{error&&<div className="error" role="alert"><CloudAlert/>{error}</div>}<fieldset disabled={busy}>{children}</fieldset></div></dialog>
}
export function Upload({v,set,lock}:{v:Row,set:any,lock:any}){
 const [err,setErr]=useState(''),[loading,wait]=useState(false)
 async function add(file:File){
  wait(true);lock(true);setErr('')
  try{
   const b=await createImageBitmap(file),scale=Math.min(1,1650/Math.max(b.width,b.height)),c=document.createElement('canvas')
   c.width=b.width*scale;c.height=b.height*scale
   const ctx=c.getContext('2d')!;ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(b,0,0,c.width,c.height);b.close()
   const body=await new Promise<Blob|null>(ok=>c.toBlob(ok,'image/jpeg',.88))
   if(!body)throw Error()
   const r=await fetch('/api/photo',{method:'POST',headers:{'x-yesset':'1','content-type':'image/jpeg'},body})
   if(!r.ok)throw Error()
   set({...v,photo:(await r.json() as any).url})
  }catch{setErr('Не удалось загрузить фото. Попробуйте JPEG, PNG или WebP.')}finally{wait(false);lock(false)}
 }
 return <><label className="upload">{v.photo?<Pic p={v}/>:<ImagePlus/>}<span>{loading?'Загрузка…':v.photo?'Заменить фото':'Загрузить фото'}</span><input type="file" accept="image/*" onChange={e=>{if(e.target.files?.[0])add(e.target.files[0])}}/></label>{err&&<p className="error">{err}</p>}</>
}
export function Empty({text,children}:{text:string,children?:ReactNode}){return <div className="empty"><Package size={34}/><h3>{text}</h3>{children}</div>}
export function exportCSV(data:any[][],name:string){
 const csv=data.map(row=>row.map(v=>'"'+(typeof v==='string'&&/^[=+@-]/.test(v)?"'":'')+String(v??'').replaceAll('"','""')+'"').join(';')).join('\r\n')
 const url=URL.createObjectURL(new Blob(['\uFEFF'+csv],{type:'text/csv;charset=utf-8'})),a=document.createElement('a');a.href=url;a.download=name+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),3000)
}
