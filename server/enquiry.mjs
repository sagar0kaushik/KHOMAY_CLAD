const json = (body, status=200) => Response.json(body, {status, headers:{'Cache-Control':'no-store'}});
export async function enquiry(request, env=process.env) {
 if(request.method !== 'POST') return json({error:'Method not allowed'},405);
 const origin=request.headers.get('origin');
 if(origin && origin!==new URL(request.url).origin)return json({error:'Request not allowed.'},403);
 if(!env.GOOGLE_SCRIPT_URL || !env.GOOGLE_API_SECRET) return json({error:'Enquiry service is not configured. Please call the studio.'},503);
 if(Number(request.headers.get('content-length')||0)>5800000)return json({error:'Please use a smaller file.'},413);
 let data;
 try { const body=await request.text();if(body.length>5800000)return json({error:'Please shorten your message.'},413);data=JSON.parse(body); } catch {return json({error:'Invalid enquiry.'},400);}
 if(!data || typeof data!=='object' || Array.isArray(data))return json({error:'Invalid enquiry.'},400);
 const allowed=['name','phone','email','city','message','organization','projectType','materialInterest','preferredDate','preferredTime','source','sqft'];
 const fields={};for(const key of allowed) {if(data[key]!=null && typeof data[key]!=='string')return json({error:'Invalid enquiry fields.'},400);fields[key]=(data[key]||'').trim().slice(0,key==='message'?5000:250);}
 if(fields.city.length<2 || fields.name.length<2 || !/^[+\d\s()-]{7,25}$/.test(fields.phone))return json({error:'Please enter your name, city and a valid phone number.'},400);
 for(const key of allowed) if(!fields[key]) delete fields[key];
 const id=data.requestId || crypto.randomUUID();
 if(typeof id!=='string' || !/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(id))return json({error:'Invalid request ID.'},400);
 if(data.file && (typeof data.file.name!=='string' || !/\.(jpg|jpeg|png|pdf|dwg)$/i.test(data.file.name) || typeof data.file.base64!=='string' || data.file.base64.length>5600000))return json({error:'Use a JPG, PNG, PDF or DWG file up to 4 MB.'},400);
 const extra=allowed.filter(k=>!['name','phone','city','message'].includes(k)&&fields[k]).map(k=>`${k}: ${fields[k]}`).join('\n');
 fields.message=[fields.message || 'Please contact me about this project.',extra].filter(Boolean).join('\n');
 if(fields.message.length>5000)return json({error:'Please shorten your message.'},400);
 try {
 const response=await fetch(env.GOOGLE_SCRIPT_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...fields,secret:env.GOOGLE_API_SECRET,file:data.file,requestId:id,timestamp:new Date().toISOString()}),signal:AbortSignal.timeout(25000)});
 const result=await response.json();
 if(!response.ok || !(result.success===true || result.status==='success') || result.error) return json({error:'Google Sheets did not confirm this enquiry. Please contact the studio.'},502);
 return json({success:true,requestId:typeof result.enquiryId==='string' ? result.enquiryId : id});
 } catch {return json({error:'Could not confirm delivery. Please contact the studio before submitting again.'},502);}
}
