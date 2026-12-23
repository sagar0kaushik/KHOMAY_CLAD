import { loadEnv } from 'vite';
import { enquiry } from '../server/enquiry.mjs';
export function enquiryDevPlugin() {
 return {name:'enquiry-server',configureServer(server) {
 const env=loadEnv(server.config.mode,process.cwd(),'GOOGLE_');
 server.middlewares.use('/api/enquiry',async(req,res)=>{
 try {let body='';for await(const chunk of req){body+=chunk;if(body.length>5800000){res.statusCode=413;res.end();return;}}
 const request=new Request('http://localhost/api/enquiry',{method:req.method,headers:{'Content-Type':'application/json'},...(req.method==='POST'?{body}:{})});
 const response=await enquiry(request,env);res.statusCode=response.status;res.setHeader('Content-Type','application/json');res.end(await response.text());
 }catch{res.statusCode=500;res.end(JSON.stringify({error:'Enquiry service unavailable.'}));}
 });
 }};
}
