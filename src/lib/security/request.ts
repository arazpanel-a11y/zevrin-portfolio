import "server-only";
export function clientKey(request:Request){const forwarded=request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();return forwarded||request.headers.get("x-real-ip")||"anonymous"}
const buckets=new Map<string,{count:number;reset:number}>();
export function localRateLimit(key:string,limit:number,windowMs:number){const now=Date.now();const previous=buckets.get(key);if(!previous||previous.reset<=now){buckets.set(key,{count:1,reset:now+windowMs});return {allowed:true,remaining:limit-1}}if(previous.count>=limit)return {allowed:false,remaining:0};previous.count+=1;return {allowed:true,remaining:limit-previous.count}}
export function jsonError(message:string,status:number){return Response.json({error:message},{status,headers:{"cache-control":"no-store"}})}
