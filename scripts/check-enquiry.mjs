import assert from 'node:assert/strict';
import {enquiry} from '../server/enquiry.mjs';
const env={GOOGLE_SCRIPT_URL:'https://script.google.com/test',GOOGLE_API_SECRET:'test-only-secret'};
const original=globalThis.fetch;let posted;
const request=body=>new Request('http://localhost/api/enquiry',{method:'POST',body:JSON.stringify(body)});
const data={name:'Test',phone:'7062163040',city:'Gurugram',message:'Hello',requestId:'11111111-1111-4111-8111-111111111111',organization:'Studio'};
try {
 globalThis.fetch=async(url,options)=>{posted=JSON.parse(options.body);return Response.json({success:true,enquiryId:'MA-TEST'});};
 assert.equal((await enquiry(request({}),env)).status,400);
 assert.equal((await enquiry(request(data),{})).status,503);
 const r=await enquiry(request(data),env);assert.equal(r.status,200);assert.equal((await r.json()).requestId,'MA-TEST');assert.equal(posted.requestId,data.requestId);assert(posted.message.includes('organization: Studio'));assert.equal(posted.secret,env.GOOGLE_API_SECRET);
 globalThis.fetch=async()=>Response.json({success:false,error:'secret internal details'});const failed=await enquiry(request(data),env);assert.equal(failed.status,502);assert(!(await failed.text()).includes('internal details'));
 globalThis.fetch=async()=>{throw Error('timeout')};assert.equal((await enquiry(request(data),env)).status,502);
 console.log('PASS validation, server-only credential forwarding, stable IDs, confirmed success and failure handling');
}finally{globalThis.fetch=original;}
