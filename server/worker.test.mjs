import {test} from 'node:test';import assert from 'node:assert/strict';import {handle} from './worker.mjs';
const valid={name:'Test Visitor',email:'test@example.com',mobile:'9000000000',service:'Podcast Shooting',date:'2099-01-01',time:'12:00',duration:'1 hour',guests:'2',package:'Podcast Starter'};
const req=(data)=>new Request('https://example.com/api/bookings',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
test('missing database never returns success',async()=>assert.equal((await handle(req(valid),{})).status,503));
test('invalid booking rejected',async()=>assert.equal((await handle(req({...valid,guests:0}),{})).status,400));
test('database success yields a reference',async()=>{const DB={prepare:()=>({bind:()=>({run:async()=>({success:true})})})};const r=await handle(req(valid),{DB});assert.equal(r.status,201);assert.match((await r.json()).reference,/^US-/)});
test('inbox denied by default',async()=>assert.equal((await handle(new Request('https://example.com/api/inquiries'),{})).status,403));
