import {env} from "cloudflare:workers";
export async function POST(req:Request) {
 if(req.headers.get("x-yesset")!=="1"||req.headers.get('content-type')!=="image/jpeg") return new Response(null,{status:400})
 const file=await req.arrayBuffer()
 if(file.byteLength>4000000||new Uint8Array(file)[0]!==255||new Uint8Array(file)[1]!==216)return new Response(null,{status:400})
 const id=crypto.randomUUID()
 await env.BUCKET.put(id,file)
 return Response.json({url:'/api/photo?id='+id})
}
export async function GET(req:Request) {
 const id=new URL(req.url).searchParams.get('id')||''
 const file=/^[a-f0-9-]{36}$/.test(id)?await env.BUCKET.get(id):null
 if(!file)return new Response(null,{status:404})
 return new Response(file.body as any,{headers:{'Content-Type':'image/jpeg','X-Content-Type-Options':'nosniff','Cache-Control':'private, max-age=86400'}})
}
