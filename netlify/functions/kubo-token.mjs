export default async (req) => {
  if (req.method !== "POST") return new Response(JSON.stringify({error:"Method not allowed"}), {status:405,headers:{"content-type":"application/json","allow":"POST"}});
  const expectedOrigin=process.env.URL, origin=req.headers.get("origin");
  if(expectedOrigin && origin && new URL(expectedOrigin).origin!==origin) return new Response(JSON.stringify({error:"Origin not allowed"}),{status:403,headers:{"content-type":"application/json"}});
  const apiKey=process.env.KUBO_API_KEY;
  if(!apiKey) return new Response(JSON.stringify({error:"KUBO_API_KEY is not configured in Netlify Environment variables. Add it with Functions scope and redeploy."}),{status:503,headers:{"content-type":"application/json"}});
  try{
    const body=await req.json().catch(()=>({}));
    const account=String(body.account||"championsleague.uk").replace(/^@/,"");
    if(account.toLowerCase()!=="championsleague.uk") return new Response(JSON.stringify({error:"This connector is configured for championsleague.uk only."}),{status:400,headers:{"content-type":"application/json"}});
    const upstream=await fetch("https://kbtik.com/v1/tokens",{method:"POST",headers:{"Authorization":`Bearer ${apiKey}`,"Content-Type":"application/json"},body:JSON.stringify({account,expiresInSeconds:60,maxConnections:1})});
    const result=await upstream.json().catch(()=>({}));
    if(!upstream.ok){
      const message=upstream.status===401?"Kubo rejected the API key. Check that it is valid.":upstream.status===403?"The API key needs the live:read scope.":upstream.status===429?"Kubo connection/request limit reached. Wait before reconnecting.":(result.message||result.error||`Kubo returned ${upstream.status}.`);
      return new Response(JSON.stringify({error:message}),{status:upstream.status,headers:{"content-type":"application/json"}});
    }
    if(!result.wsUrl) return new Response(JSON.stringify({error:"Kubo did not return a WebSocket URL."}),{status:502,headers:{"content-type":"application/json"}});
    return new Response(JSON.stringify({wsUrl:result.wsUrl}),{status:200,headers:{"content-type":"application/json","cache-control":"no-store"}});
  }catch{return new Response(JSON.stringify({error:"Unable to request a Kubo LIVE token. Try again."}),{status:502,headers:{"content-type":"application/json"}});}
};
