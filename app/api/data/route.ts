import {env} from "cloudflare:workers";
export async function GET(){
 const [v,r]=await env.DB.batch<any>([env.DB.prepare('SELECT rev FROM version'),env.DB.prepare('SELECT data FROM records ORDER BY rowid')])
 return Response.json({rev:v.results[0]?.rev||0,rows:r.results.map(x=>JSON.parse(String(x.data)))},{headers:{'Cache-Control':'private,no-store'}})
}
export async function POST(req:Request){
 if(req.headers.get("x-yesset")!=="1") return new Response(null,{status:403})
 const body=await req.json() as any
 const {rev}=body, clear=rev>0&&body.clearDemo===true, changes=clear?[]:body.changes
 if(!Number.isSafeInteger(rev)||!Array.isArray(changes)||changes.length>96||changes.some(x=>typeof x?.id!=='string'||x.id.length>90||JSON.stringify(x).length>30000))return new Response(null,{status:400})
 const db=env.DB
 const q=[db.prepare('INSERT OR IGNORE INTO version VALUES(1,0)')]
 if(clear)q.push(db.prepare("DELETE FROM records WHERE json_extract(data,'$.demo')=1 AND (SELECT rev FROM version)=?").bind(rev))
 for(const x of changes){
  if(x.remove)q.push(db.prepare('DELETE FROM records WHERE id=? AND (SELECT rev FROM version)=?').bind(x.id,rev))
  else q.push(db.prepare('INSERT OR REPLACE INTO records (id,data) SELECT ?,? WHERE (SELECT rev FROM version)=?').bind(x.id,JSON.stringify(x),rev))
 }
 q.push(db.prepare('UPDATE version SET rev=rev+1 WHERE rev=?').bind(rev))
 const res=await db.batch(q)
 return Response.json({rev:rev+1},{status:res[res.length-1].meta.changes===1?200:409})
}
