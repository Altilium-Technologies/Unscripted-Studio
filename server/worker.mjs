const services=['Podcast Shooting','Reels Shooting','Video Interview','YouTube Production','Live Streaming','Other'];
const durations=['1 hour','2 hours','3 hours','4 hours','Half day','Full day','Not sure yet'];
const packs=['','Podcast Starter','Professional Podcast','Premium Content Studio','Custom booking'];
const json=(body,status=200)=>Response.json(body,{status,headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
const clean=x=>typeof x==='string'?x.trim():'';
export async function handle(request,env,assets={}){
 const url=new URL(request.url);
 if(url.pathname==='/api/bookings'){
  if(request.method!=='POST')return json({error:'Method not allowed'},405);
  if(request.headers.get('origin')&&request.headers.get('origin')!==url.origin)return json({error:'Invalid request origin'},403);
  let data;
  try{const raw=await request.text();if(raw.length>10000)return json({error:'Inquiry too long'},413);data=JSON.parse(raw);if(!data||typeof data!=='object'||Array.isArray(data))throw Error()}catch{return json({error:'Invalid inquiry'},400)}
  if(clean(data.website))return json({error:'Invalid inquiry'},400);
  const name=clean(data.name),email=clean(data.email),mobile=clean(data.mobile),service=clean(data.service),date=clean(data.date),time=clean(data.time),duration=clean(data.duration),guests=Number(data.guests),requirements=clean(data.requirements),pack=clean(data.package);
  const today=new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Kolkata'});
  if(!name||name.length>120||email.length>150||!/^\S+@\S+\.\S+$/.test(email)||!/^\+?[0-9 ()-]{7,20}$/.test(mobile)||mobile.replace(/\D/g,'').length<7||!services.includes(service)||!/^\d{4}-\d{2}-\d{2}$/.test(date)||Number.isNaN(Date.parse(date))||new Date(date).toISOString().slice(0,10)!==date||date<today||!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)||!durations.includes(duration)||!Number.isInteger(guests)||guests<1||guests>100||requirements.length>2500||!packs.includes(pack))return json({error:'Please check all required fields and choose a valid date.'},400)
  if(!env.DB)return json({error:'Booking submission is temporarily unavailable.'},503);
  try{const id='US-'+crypto.randomUUID(),result=await env.DB.prepare('INSERT INTO inquiries (id, created_at, name, email, mobile, service, date, time, duration, guests, requirements, package) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)').bind(id,new Date().toISOString(),name,email,mobile,service,date,time,duration,guests,requirements,pack).run();if(!result.success)throw Error();return json({reference:id},201)}catch{return json({error:'Could not save your inquiry. Please try again.'},503)}
 }
 if(url.pathname==='/api/inquiries'){
  if(request.method!=='GET')return json({error:'Method not allowed'},405);
  const admin=clean(env.BOOKING_ADMIN_EMAIL).toLowerCase(), signed=clean(request.headers.get('oai-authenticated-user-email')).toLowerCase();
  if(!admin||!signed||admin!==signed)return json({error:'Studio administrator access required.'},403);
  try{const result=await env.DB.prepare('SELECT * FROM inquiries ORDER BY created_at DESC LIMIT 500').all();return json({inquiries:result.results})}catch{return json({error:'Inquiry list unavailable.'},503)}
 }
 if(url.pathname.startsWith('/api/'))return json({error:'Not found'},404);
 if(!['GET','HEAD'].includes(request.method))return new Response('Method not allowed',{status:405});
 const file=assets[url.pathname]||(!url.pathname.includes('.')?assets['/index.html']:null);
 if(!file)return new Response('Not found',{status:404});
 return new Response(request.method==='HEAD'?null:Uint8Array.from(atob(file.data),c=>c.charCodeAt(0)),{headers:{'Content-Type':file.type,'Cache-Control':file.type.includes('html')?'no-cache':url.pathname.startsWith('/assets/')?'public,max-age=31536000,immutable':'public,max-age=86400','X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin'}})
}
