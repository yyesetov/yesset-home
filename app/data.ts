export type Row={id:string,[key:string]:any}
export const categories=['Диваны','Кресла','Комоды','Тумбы','Шкафы','Журнальные столы','Панели','Книжные шкафчики']
export const moves=['Приход','Продажа','Резерв','Снятие резерва','Продажа из резерва','Возврат','Списание','Заказ поставщику','Приёмка из пути']
export const status=['В наличии','В резерве','В пути','Нет в наличии']
export const available=(p:Row)=>p.qty-p.reserve
export const state=(p:Row)=>status[available(p)>0?0:p.reserve?1:p.transit?2:3]
export const fee=(p:Row)=>Math.round(p.price*p.rate/100)
export const gain=(p:Row)=>p.price-p.cost-p.ship-fee(p)
export const margin=(p:Row)=>p.price?gain(p)/p.price*100:0
export function change(p:Row,action:string,n:number){
 let {qty,reserve,transit}=p
 switch(action){
 case 'Резерв':reserve+=n;break
 case 'Снятие резерва':reserve-=n;break
 case 'Заказ поставщику':transit+=n;break
 case 'Приёмка из пути':transit-=n;qty+=n;break
 case 'Продажа из резерва':reserve-=n;qty-=n;break
 case 'Продажа':case 'Списание':qty-=n;break
 case 'Приход':case 'Возврат':qty+=n;break
 default:return null
 }
 return !Number.isSafeInteger(n)||n<1||qty<reserve||reserve<0||transit<0||qty>999999||transit>999999?null:{...p,qty,reserve,transit}
}
export const uid=()=>crypto.randomUUID()
export const dateKey=(d=new Date())=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Almaty'}).format(d)
export function seed():Row[]{
 const products:any[][]=[
 ['Диван Bellagio',0,'Como','Букле, массив бука','280 × 106 × 78',680,85,1450,3],
 ['Кресло Siena',1,'Toscana','Натуральная кожа, орех','86 × 83 × 76',242,38,565,5],
 ['Комод Vittoria',2,'Milano','Шпон ореха, латунь','200 × 48 × 76',420,52,890,0,2],
 ['Журнальный стол Duo',5,'Como','Травертин, дуб','95 × 95 × 39',185,46,485,2],
 ['Диван Verona',0,'Toscana','Велюр, массив ясеня','260 × 102 × 80',610,80,1320,1,0,1],
 ['Тумба Lucca',3,'Milano','Шпон ореха, мрамор','62 × 45 × 54',132,27,320,6],
 ['Кресло Aria',1,'Como','Букле, латунь','90 × 88 × 82',210,32,485,4],
 ['Шкаф Lorenzo',4,'Milano','Дуб, тонированное стекло','315 × 62 × 240',830,125,1760,0],
 ['Панель Linea',6,'Firenze','Орех, латунь','120 × 4 × 270',125,20,290,8],
 ['Книжный шкафчик Bruno',7,'Firenze','Орех, шпон дуба','215 × 40 × 88',305,45,725,2],
 ['Диван Palazzo',0,'Firenze','Бархат, массив бука','256 × 100 × 84',650,72,1380,2],
 ['Журнальный стол Lago',5,'Toscana','Мрамор, орех','128 × 77 × 42',215,43,510,3]]
 const rows:Row[]=products.map(([name,cat,collection,material,size,c,s,p,qty,transit=0,reserve=0],i)=>({id:'item'+i,type:'product',demo:true,sku:'YS-'+(1001+i),name,cat:categories[cat],collection,material,size,cost:c*1000,ship:s*1000,rate:12.5,price:p*1000,qty,transit,reserve,supplier:['Forma Casa','Linea Mobili','Arte Home'][i%3],photo:'/item'+(i===6?7:i===7?6:i)+'.webp'}))
 const task=(type:string,name:string,i:number,tag:string,done=false)=>rows.push({type,name,id:type+i,tag,done,demo:true,note:'',date:dateKey(new Date(Date.now()+i*86400000))})
 ;['Подтвердить сроки поставки Como','Проверить образцы обивки','Обновить прайс-лист','Согласовать съёмку в салоне'].forEach((n,i)=>task('tasks',n,i,i===0?'Высокий':'Обычный',i===2))
 ;['Утвердить план расстановки мебели','Согласовать вывеску с ТЦ Ncity','Настроить трековое освещение','Принять мебель и сверить остатки','Подготовить ценники и кассу','Объявить дату открытия'].forEach((n,i)=>task('launch',n,i,['Помещение','Помещение','Помещение','Товары','Продажи','Маркетинг'][i],i<2))
 ;['Коллекция Como в деталях','Кресло Siena крупным планом','До открытия в Ncity','Три варианта гостиной'].forEach((n,i)=>task('content',n,i,i%2?'TikTok':'Instagram'))
 rows.push({type:'offer',id:'offer0',product:'item0',supplier:'Arte Home',cost:655000,ship:72000,method:'Автодоставка',days:24,demo:true},{type:'offer',id:'offer1',product:'item0',supplier:'Linea Mobili',cost:700000,ship:46000,method:'Железная дорога',days:31,demo:true})
 return rows
}
