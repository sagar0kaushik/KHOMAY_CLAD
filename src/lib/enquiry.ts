const pending = new Map<string,string>();
export async function submitEnquiry(data: Record<string,string>, file?: File) {
 let attachment;
 if(file){
  if(file.size>4*1024*1024 || !/\.(jpe?g|png|pdf|dwg)$/i.test(file.name))throw new Error('Choose one JPG, PNG, PDF or DWG file up to 4 MB.');
  const base64=await new Promise<string>((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result).split(',')[1]);reader.onerror=()=>reject(new Error('Could not read attachment.'));reader.readAsDataURL(file);});
  attachment={name:file.name,base64};
 }
 const fingerprint=JSON.stringify([data,attachment]);
 const requestId=pending.get(fingerprint) || crypto.randomUUID();pending.set(fingerprint,requestId);
// Give up after 40 s so the button never spins forever. A retry reuses the same request ID.
 let response:Response;
 try {response=await fetch('/api/enquiry',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...data,file:attachment,requestId}),signal:AbortSignal.timeout(40000)});}
 catch {throw new Error('Could not reach the enquiry service. Check your connection or call us.');}
 let result;
 try {result=await response.json();} catch {throw new Error('Enquiry service unavailable. Please call the studio.');}
 if(!response.ok || result.success!==true) throw new Error(result.error || 'Could not save enquiry. Please try again later.');
 pending.delete(fingerprint);
 return result as {success:true;requestId:string};
}
