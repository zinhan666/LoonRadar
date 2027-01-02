import { readFileSync } from 'node:fs'
import { stripTypeScriptTypes } from 'node:module'
import { runInNewContext } from 'node:vm'
import assert from 'node:assert/strict'

// Offline regression suite. Run only with reviewed repository code.
// Combine the reviewed modules in dependency order for the existing VM mocks.
const modules=['storage','statistics','traffic','platforms','snapshots','journal','delivery','schedule','lifecycle','checks','maintenance','inspection','diagnostics']
const probeRules061=readFileSync('probes.ts','utf8').match(/^export const (?:extraIndices|extended)=.+$/gm).join('\n')
const source=probeRules061+'\n'+modules.map(name=>readFileSync(new URL('./'+name+'.ts',import.meta.url),'utf8')).join('\n')
const code=stripTypeScriptTypes(source.replace(/^import .*$/gm,'').replace(/^export /gm,''))
const minute=60000, start=Date.UTC(2026,0,2,10),version=JSON.parse(readFileSync('script.json')).version
let now=start,read
class Clock extends Date {static now(){return now}}
const vault=new Map()
const api=runInNewContext(code+'\n;({history812,historicalBoard8311,scopeKey,selectBoard816,epoch525,boardNeed814,repairBoard814,trial540,lightStandard823,setLightStandard823,reserveExit835,ownDiagV53,nextRefresh,includeDirectV53,setDirectV53,event538,peerPaused,recover518,overdue535,noteTap,queue532,receipt532,journalV53,distribution529,setDistribution529,dns,choose525,full525,audit525,stats525,maintenanceResult,priorityAI524,period523,choosePeriod523,maintenanceState523,summary520,maintain518,toggleMaintenance,latencyAuto,flowLayout,residualLabel,refreshBoard,chooseScope,flowScope,tunnelChanged,lightCheckAt,runSites,resultTimes,basic,latest502,previousBase,commit,item,retryTarget,tunnelBadge,get,memo,boot481,upgradeRequest,markWidget,startWidget,requestPeers,peerResult,schedule,balancedJobs,maintenanceOn,nodeBoard,rangeFrom,trafficPercent,boardStamp,savedBoard,frame,update,override:(f)=>{cachedRoutes=f.routes;report=f.report;backlog=f.backlog;basic=f.basic;autoRefresh=f.auto;context=f.context}})',{
  success:()=>true,probe:async()=>({state:'可达'}),policies:async()=>[],Date:Clock,read:(...args)=>read(...args),vault,sources:[],targets:Array(12).fill('test'),indices:i=>[i],setTimeout,clearTimeout
})
{
 assert.equal(api.trial540(),'B')
 assert(api.setLightStandard823(1))
 assert.equal(api.lightStandard823(),1)
 assert(api.setLightStandard823(2))
 assert(!api.setLightStandard823(3))
 const st={startedAt:now-3*3600000}
 api.memo('ip',{when:now-89*minute,next:now-minute,ok:true})
 assert(!api.reserveExit835(st,now+2450,'大'))
 api.memo('ip',{when:now-95*minute,next:now-minute,ok:true})
 assert(!api.reserveExit835(st,now+1800,'大'))
 assert(!api.reserveExit835(st,now+2450,'中'))
 assert(api.reserveExit835(st,now+2450,'大'))
 now+=11*minute
 assert(!api.reserveExit835(st,now+2450,'竖屏'))
 now+=11*minute
 assert(api.reserveExit835(st,now+2450,'维护'))
 vault.clear()
 now=start
 for(const [size,slot,delay] of [['小','p1',36],['中','p1',24],['大','p1',12],['竖屏','默认',0],['竖屏','p1',6]]){
  for(const mode of ['routine','tap','maintenance']){
   const run={size,version,begin:now,tag:'demo',slot,source:'常规'}
   if(mode==='tap')run.tapAt=now
   if(mode==='maintenance')run.handoff546={at:now}
   const retryAt=now+110000
   api.ownDiagV53.set(run,{tag:run.tag,stage:'调用界面提交',mcp:'正常',basic:now,retryAt})
   const initial=api.schedule(run).date
   if(mode==='routine')assert.equal(initial,retryAt)
   assert.equal(api.nextRefresh(run)-initial,mode==='routine'?delay*1000:0)
  }
 }
 console.log('PASS render modes and phased routine checks')
}
assert.equal(api.maintenanceOn(),false)
assert.equal(api.latencyAuto(),false)
assert.equal(await api.maintain518(),false)
assert.equal(api.get('tick518'),null)
const run={size:'大',tag:'test',version}
const put=api.memo
put('post452小',{version,at:start,begin:start,basic:start,card:true})
for(const t of [15,20,25,30,45]){
 now=start+t*minute
 put('post452大',{...run,at:now,basic:now,card:true})
 const request=api.requestPeers(run)
 assert.equal(request,[20,30,45].includes(t))
 if(request)api.peerResult(run,true)
}
assert.equal(api.get('peer5300小').returns,3)
now+=minute
let small=api.startWidget('systemSmall')
api.markWidget(small,'基础',{basic:now,mcp:'正常'})
api.markWidget(small,'已提交',{card:'小号',date:now+15*minute})
assert.equal(api.get('peer5300小').attempts,0)
assert.equal(api.get('peer5300小').answers,1)
now+=21*minute
put('post452大',{...run,at:now,basic:now,card:true})
assert.ok(api.requestPeers(run))
console.log('PASS two retries, pause, reactivation, response, automation off')
vault.clear()
put('diag452大',{mcp:'正常',untested:10,budgetSkip:true,skipFill:true})
assert.equal(api.schedule(run).date-now,5*minute)
put('next454大',{version,date:now-minute})
assert.equal(api.schedule({...run,id:'button'}).date-now,minute)
vault.clear()
put('quick451',{id:'manual',source:'基础按钮',when:now,version})
assert.equal(api.startWidget('systemSmall').id,'manual')
now+=minute
assert.equal(api.startWidget('systemLarge').id,'')
put('post452竖屏',{...run,size:'竖屏',at:now-minute,basic:now-minute,card:true})
put('post452大',{...run,at:now,basic:now,coverageAt:now-1000,card:true})
assert.equal(api.requestPeers(run),true)
assert.equal(api.requestPeers(run),false)
vault.clear()
put('diag452大',{mcp:'正常',untested:12,mediaBatch:2,aiBatch:2,budgetSkip:true})
assert.equal(api.schedule(run).rounds,0)
assert.equal(api.schedule(run).date,now+5*minute)
console.log('PASS delayed peer, fresh service results, cooldown, interrupted batch')
vault.clear()
const fresh=api.resultTimes({entries:[{when:now-2500}],dnsWhen:now-500,ipChecked:now-1500})
assert.equal(fresh.length,14)
assert.equal(fresh[12],now-1500)
assert.equal(api.resultTimes({routeUnverified:true}).length,0)
const other={...run,size:'竖屏',begin:now-4000,at:now-1000,basic:now-120000,card:true}
put('post452大',{...run,at:now,basic:now-120000,card:true,coverage:fresh})
put('post452竖屏',{...other,coverage:fresh})
assert.equal(api.requestPeers(run),false)
put('post452竖屏',{...other,coverage:fresh.map((v,i)=>i===0?0:v)})
assert.equal(api.requestPeers(run),true)
vault.clear()
put('post452大',{version:'5.2.5',at:now-minute,begin:now-minute,basic:now-minute,card:true})
for(const [dt,ok] of [[0,true],[4,false],[1,true],[6,false]]){
 now+=dt*minute
 const current={...run,size:'中',at:now,basic:now,card:true}
 put('post452中',current)
 assert.equal(api.requestPeers(current),ok)
}
console.log('PASS stale large version, bounded retries and overlapping service commits')
vault.clear()
const base={at510:now,neId:1,count:2,nodes:{A:1,B:1},downloadBytes:90,uploadBytes:10}
const one={...base,count:1,nodes:{A:1},downloadBytes:60,uploadBytes:5}
read=async (tool,args)=>tool==='loon_request_top'?undefined:args.policy==='A'?one:undefined
const b=await api.nodeBoard(base,now+2000,0)
assert.ok(b.partial&&b.miss===1)
assert.equal(api.trafficPercent(65,100),'65.0%')
assert.equal(api.trafficPercent(1,2000),'<0.1%')
assert.equal(api.trafficPercent(0,0),'—')
assert.equal(api.rangeFrom(2,now),now-86400000)
assert.equal(new Date(api.rangeFrom(1,now)).getHours(),0)
assert.equal(api.savedBoard(1),undefined)
for(const [down,up] of [[120,10],[90,20],[80,10],[90,10]]){
 vault.clear()
 let calls=0
 read=async (tool,args)=>tool==='loon_request_top'?undefined:args.policy==='A'?one:args.policy?{...one,nodes:{B:1},downloadBytes:30}:(calls++,{...base,downloadBytes:down,uploadBytes:up})
 const board=await api.nodeBoard(base,now+2000,0)
 assert.equal(board.partial,down!==90||up!==10)
 assert.equal(calls,board.partial?2:1)
 assert.equal(api.boardStamp(board,now).includes('变化中'),board.partial)
 for(const [field,total] of [['down',down],['up',up]])assert.equal(board.rows.reduce((n,r)=>n+r[field],0),total)
}
vault.clear()
read=async(_,args)=>args.policy?one:{...base,neId:2}
assert.equal(await api.nodeBoard(base,now+1000,0),undefined)
put('nodeBoard510v5.1',{at:now,scope:1,rows:[],from:api.rangeFrom(1,now)-86400000})
assert.equal(api.savedBoard(1),undefined)
for(const idx of [8,10]){
 vault.clear()
 put('skip518.batch',{[idx]:{at:now-5*minute,note:'组件预算不足，保留上次结果'}})
 put('turn520','media')
 for(const target of [idx,0]){
   let actual
   await api.update({scope:JSON.stringify(['test','rule']),selection:'[]',paths:Array(12).fill('DIRECT'),extra:{},match:async links=>links.map(()=>'DIRECT')},'auto',true,()=>{},now+3000,ids=>{actual=ids},true)
   assert.deepEqual([...actual],[target])
   now+=5*minute
 }
}
console.log('PASS Gemini and Grok before media with next turn preserved')
console.log('PASS byte drift, nonnegative conservation, deadline fallback, tunnel and midnight')
vault.clear()
const c={scope:JSON.stringify(['test','rule']),selection:'[]',paths:Array(12).fill('DIRECT'),extra:{},match:async links=>links.map(()=>'DIRECT')}
read=async()=>({flowMode:'rule',activeProfile:'test'})
put('lastMinimal520',0)
for(const expected of [0,6]){
 let batch
 put('lastMinimal520',0)
 await api.update(c,'auto',true,()=>{},now+3000,ids=>{batch=ids},true)
 assert.deepEqual([...batch],[expected])
 assert.equal(api.get('site'+expected).state,'可达')
 assert.match(api.get('site'+expected).collector,/组件自动/)
}
assert.deepEqual([...api.balancedJobs([0,1,6,7],4)],[0,6,1,7])
for(let i=0;i<10;i++){
 now+=5*minute
 await api.update(c,'auto',true,()=>{},now+3000,()=>{},true)
}
assert.equal(Array.from({length:12},(_,i)=>api.get('site'+i)).filter(v=>v?.state==='可达').length,12)
vault.clear()
for(let i=0;i<12;i++)api.commit(c,'site'+i,{state:'可达'},false)
put('site8',{...api.get('site8'),when:now-60*minute,next:now-1})
put('site9',{...api.get('site9'),path:'old-route'})
put('turn520','ai')
let preferred=[]
await api.update(c,'auto',true,()=>{},now+4600,ids=>{preferred=ids},true)
assert.equal(preferred[0],9)
console.log('PASS invalidated AI route before expired record')

console.log('PASS 12 distinct sites across simulated minimal batches')
vault.clear()
let attempts=0
await api.update(c,'auto',true,()=>{},now+1800,()=>attempts++,true)
assert.equal(attempts,0)
assert.equal(api.get('cursor451')??0,0)
const many={...base,at510:now,count:13,nodes:Object.fromEntries(Array.from({length:13},(_,i)=>['N'+i,1]))}
let requests=0
read=async(_,a)=>{requests++;return a.policy?{...one,nodes:{[a.policy]:1},downloadBytes:1,uploadBytes:0}:many}
const cap=await api.nodeBoard(many,now+2000,0)
assert.equal(cap.miss,1)
assert.equal(cap.retryMissing,0)
await api.nodeBoard(many,now+2000,0)
assert.equal(requests,14)
vault.clear()
read=async(_,a)=>a.policy==='A'?one:base
const mixed=await api.nodeBoard(base,now+2000,0)
assert.equal(mixed.miss,1)
assert.equal(mixed.retryMissing,0)
assert.equal(mixed.rows.at(-1).down,30)
console.log('PASS insufficient probe time and 13-node snapshot reuse')
vault.clear()
const entries=Array.from({length:12},(_,i)=>({ok:i<10,state:i<10?'可达':'超时'}))
let cost=3300,basicCalls=0,minimum=[],followStats
api.override({routes:()=>c,report:()=>({entries,regions:[],old:[],ipChecked:now}),backlog:()=>({pending:10,missing:0}),
 basic:async()=>{basicCalls++;now+=cost;return {complete:true,fresh:true,st:followStats?{startedAt:now-60*minute}:{},rows:[],stats:followStats||{},when:now}},
 auto:async(st,rows,end,callback,minimal)=>{minimum.push(minimal);callback([6]);return null}})
const shared={complete:true,when:now,started:now-100,st:{activeProfile:'test',flowMode:'rule'},stats:base,rows:[]}
put('basic451',shared)
entries[0].when=now
assert.equal(api.latest502(run,shared).report.entries[0].when,now)
assert.equal(api.latest502(run,{...shared,report:{cached:true,routeUnverified:true}}).report.cached,true)
assert.equal(api.latest502(run,{...shared,report:{cached:true,entries:[]}}).report.entries[0].when,now)
const pendingIP={...shared,report:{entries}}

assert.equal(api.latest502(run,pendingIP).report.ipChecked,now)
console.log('PASS peer platform results on identical base and degraded report guard')
for(const t of [0,1,2]){
 let current={...run,begin:now}
 put('diag452大',current)
 put('basic451',{when:now-5000,st:{},stats:{},rows:[]})
 await api.frame(current,true)
 now+=5*minute
}
assert.equal(basicCalls,2)
assert.deepEqual(minimum,[true])
assert.equal(api.get('budget5300大').skips,0)
cost=2150
const slow={...run,begin:now}
put('diag452大',slow)
await api.frame(slow,true)
assert.deepEqual(minimum,[true,true])
console.log('PASS zone balance, coverage, budget rescue, 2150ms minimal batch')

vault.clear()
put('post452竖屏',{version:'5.1.6',at:now,begin:now,basic:now,card:true})
put('upgrade523',{when:now});put('sync523',{at:now});put('peer523竖屏',{at:now,attempts:2,observed:now})
put('boot500竖屏',{when:now})
assert.equal(api.upgradeRequest(),true)
for(const [delta,expected] of [[0,true],[10,true],[9,false],[1,true],[14,false],[1,true],[29,false],[1,true]]){
 now+=delta*minute
 put('post452大',{...run,at:now,basic:now,card:true})
 assert.equal(api.requestPeers(run),expected)
}
assert.equal(api.get('peer5300竖屏').requests,5)
now+=minute
for(const family of ['systemExtraLargePortrait']){
 const w=api.startWidget(family)
 assert.ok(w.cold)
 put('basic451',{when:now-5000,st:{},stats:{},rows:[]})
 let starts=0
 const calls=basicCalls
 const first=await api.frame({...w,source:'版本升级'},true,()=>starts++)
 assert.equal(first.when,now-5000)
 assert.equal(calls,basicCalls)
 assert.equal(starts,0)
 api.boot481(w)
 api.markWidget(w,'已提交',{card:'Radar',date:now+5*minute})
 now+=5*minute
 const follow=api.startWidget(family)
 assert.ok(!follow.cold)
 cost=20
 // A valid six-minute-old board now uses the cancellable full pass.
 // It must register its cutoff and never launch the old unbounded callback.
 followStats={...base,kind525:'all',epoch525:api.epoch525(),at510:now}
 put('nodeBoard510v5.0',{scope:0,id:base.neId,at:now-6*minute,from:0,kind525:'all',epoch525:api.epoch525(),rows:[],partial:false})
 await api.frame(follow,true,()=>starts++)
 assert.equal(starts,0)
 assert.equal(api.get('manual451.board814.0')?.target,followStats.at510)
 followStats=undefined
}
vault.clear()
let retries=0
api.override({routes:()=>c,report:()=>({entries,regions:[],old:[]}),backlog:()=>({pending:12,missing:0}),
 basic:async()=>({complete:true,fresh:true,st:{},rows:[],stats:{},when:now}),
 auto:async(st,rows,end,callback,minimal)=>{
   callback([0,6]);retries++
   if(retries===3)assert.equal(minimal,true)
   now=end-100
   return null
 }})
for(let i=0;i<3;i++){
  const w={...run,begin:now,tag:'timeout'+i}
  put('basic451',{when:now-1000,st:{},stats:{},rows:[]})
  put('diag452大',w)
  await api.frame(w,true,()=>{})
  assert.equal(api.get('diag452大').budgetSkip,true)
  assert.equal(api.schedule(w).date-now,5*minute)
  assert.equal(api.schedule(w).rounds,0)
  now+=5*minute
}
assert.equal(retries,3)
console.log('PASS no writes after dispatch, five-minute target and budget rescue')
console.log('PASS stale version, retry at 20min, both XL first frames and subsequent traffic')

for(const [value,label] of [[0,'0s'],[59.9,'59s'],[60,'1m'],[3599,'59m'],[3600,'1h00m'],[14580,'4h03m'],[86399,'23h59m'],[86400,'1d00h'],[90000,'1d01h'],[8640000,'100d'],[null,'—'],[NaN,'—'],[-1,'—'],[undefined,'—']]){
 const b=api.tunnelBadge(value,now,0)
 assert.equal(b.label,label)
 assert.equal(b.tone,label==='—'?'muted':value<60?'new':'running')
}
assert.equal(api.tunnelBadge(3600,now-15*minute,0).tone,'muted')
assert.equal(api.tunnelBadge(3600,now,1).tone,'muted')
assert.equal(api.tunnelBadge(2,now,0).label,'2s')
console.log('PASS tunnel clock boundaries, stale, incomplete and restart')

// The large and portrait header must anchor the native timer to the tunnel,
// even when an older request counter is merged into the displayed snapshot.
{
 const widget=readFileSync(new URL('./widget.tsx',import.meta.url),'utf8')
 const radar=readFileSync(new URL('./radar.tsx',import.meta.url),'utf8')
 assert.match(widget,/<TunnelClock\b[^>]*startedAt=\{p\.startedAt\}[^>]*stamp=\{p\.tunnelStamp\}/)
 assert.match(radar,/<Timer date=\{new Date\(start\)\} style="timer"/)
 const header=widget.match(/const modeName=[^\n]+\nfunction header551[\s\S]*?\n\}/)
 assert.ok(header)
 const getHeader=runInNewContext(stripTypeScriptTypes(header[0])+'\nheader551',{Date:Clock})
 const stamp=now-14*minute, startedAt=stamp-(68*3600+11*60+36)*1000
 const base={started:stamp,complete:true,st:{startedAt,flowMode:'rule'},stats:{at510:stamp}}
 const cached=getHeader(base,stamp,'缓存')
 assert.equal(cached.tunnelHealth,0)
 assert.equal(cached.tunnelStamp,stamp)
 assert.equal(getHeader({...base,started:now-15*minute},stamp,'缓存').tunnelHealth,2)
 const partial={...base,started:now,complete:false,times:{st:now}}
 const current=getHeader(partial,stamp,'缓存')
 assert.equal(current.tunnelHealth,0)
 assert.equal(current.tunnelStamp,now)
 assert.equal(current.counterAt680,stamp)
 assert.equal(getHeader({...partial,st:null},stamp,'缓存').tunnelHealth,2)
 console.log('PASS native tunnel clock wiring and independent status timestamps')
}

vault.clear()
const live={flowMode:'rule',activeProfile:'test',startedAt:now-3600000,uptimeSeconds:3600}
let status=live,stats={...base,neId:77}
read=async n=>n==='loon_status'?status:n==='loon_memory'?{usedBytes:123}:stats
{
 const normalRead=read
 let retries=0
 read=async n=>{
  if(n==='loon_request_status')return {retentionEnabled:false,accessAllowed:true}
  if(n==='loon_request_stats')throw Error('请求留存关闭')
  if(n==='loon_memory')return {usedBytes:'123'}
  return {...live,traffic:{totalBytes:567},connections:{total:99},activeProfile:'private-profile'}
 }
 const p=await api.basic(now+5800)
 assert.equal(p.complete,false);assert.equal(p.st.totalBytes,567);assert.equal(p.st.connections,99)
 assert.equal(p.mm.usedBytes,123);assert(!p.stats&&p.partAt&&!p.when)
 assert.match(api.summary520(),/请求留存关闭/);assert(!api.summary520().includes('private-profile'))
 console.log('PASS retention off, partial status, redacted report')
 vault.clear()
 read=async n=>{
  if(n==='loon_request_stats'){
    if(++retries===1)throw Error('读取超时')
    return {...base,count:'2',uploadBytes:'10',statuses:{active:0}}
  }
  return normalRead(n)
 }
 assert((await api.basic(now+5800)).complete);assert.equal(retries,2)
 now+=1000
 read=async n=>n==='loon_request_stats'?null:normalRead(n)
 const stale=await api.basic(now+500,'大')
 assert(!stale.complete&&stale.stats.count===2&&stale.times.stats<stale.started)
 assert.equal(stale.stats.statuses.active,0)
 console.log('PASS retry, numeric counters, partial cache provenance')
 now+=1000
 read=async n=>n==='loon_request_status'?{accessAllowed:false,retentionEnabled:true}:normalRead(n)
 const denied=await api.basic(now+5800)
 assert(!denied.stats&&!api.previousBase());assert.match(api.summary520(),/诊断访问关闭/)
 now+=1000
 read=async n=>n==='loon_request_status'?{accessAllowed:true,retentionEnabled:true}:normalRead(n)
 assert((await api.basic(now+5800)).complete)
 now+=31*minute
 read=async n=>n==='loon_request_stats'?{count:'invalid'}:normalRead(n)
 assert(!(await api.basic(now+5800)).stats)
 assert.match(api.summary520(),/字段缺失/)
 console.log('PASS permission revoked, recovery and expired partial stats')
 vault.clear();read=normalRead
}


{
 const normal=read
 const full=await api.basic(now+5800)
 put('nodeBoard510v5.0',{scope:0,at:now,id:77,rows:[]})
 now+=1000
 read=async n=>n==='loon_request_status'?{retentionEnabled:true,accessAllowed:false}:normal(n)
 await api.basic(now+5800)
 const shown=api.latest502(run,full)
 console.log('denied stats/board visible',!!shown.stats,!!api.savedBoard(0))
 assert(!shown.stats&&!shown.complete&&!api.savedBoard(0))
 now+=1000
 read=async n=>{if(n==='loon_request_status')throw Error('读取超时');return normal(n)}
 const missing=await api.basic(now+5800)
 assert(!missing.stats&&!api.previousBase())
 now+=1000
 read=async n=>n==='loon_request_status'?{retentionEnabled:true,accessAllowed:true}:normal(n)
 assert((await api.basic(now+5800)).complete)
 assert(!api.savedBoard(0))
 console.log('PASS access disabled during render, unknown status, explicit recovery')
 vault.clear()
 now+=1000
 const success=await api.basic(now+5800)
 now+=1000
 read=async n=>n==='loon_memory'?null:n==='loon_request_stats'?{...stats,count:101}:normal(n)
 const part=await api.basic(now+5800,'中')
 assert(!part.complete&&part.mm.usedBytes===123)
 for(const size of ['小','中','大','竖屏']){
   const other=api.latest502({...run,size},success)
   assert.equal(other.stats.count,101)
   assert.equal(other.when,0)
   assert(!other.complete)
 }
 assert.match(api.summary520(),/最近一次分项/)
 console.log('PASS newer partial counts across four sizes, full timestamp withheld')
 vault.clear()
 now+=1000
 read=async n=>n==='loon_request_status'?{retentionEnabled:true,accessAllowed:true}:n==='loon_request_stats'?{...stats,count:0,downloadBytes:0,uploadBytes:0}:normal(n)
 const first=await api.basic(now+5800)
 now+=1000
 read=async n=>n==='loon_status'?{...live,startedAt:now-1,uptimeSeconds:0}:n==='loon_request_stats'?null:normal(n)
 const restarted=await api.basic(now+500,'竖屏')
 const after=api.latest502(run,{...first,partAt:first.when,times:{stats:first.when}})
 assert(after.partAt===restarted.started&&after.st.startedAt===restarted.st.startedAt&&!after.when&&!after.times?.stats&&!after.stats&&!restarted.stats)
 assert(!api.summary520().includes('本机 MCP · 已连接'))
 console.log('PASS restart clears partial timestamps and prior environment')
 vault.clear();read=normal
}


{
 const normal=read
 const first=await api.basic(now+5800)
 now+=1000
 read=async n=>n==='loon_memory'?null:n==='loon_request_stats'?{...stats,count:4567}:normal(n)
 await api.basic(now+5800)
 for(const size of ['小','中','大','竖屏']){
  const next=api.latest502({...run,size},first)
  assert.equal(next.stats?.count,4567)
  assert(!next.when&&!next.complete)
 }
 console.log('PASS manual partial shared across four families')
 now+=1000
 read=async()=>{throw Error('检查授权')}
 await assert.rejects(api.basic(now+5800),/检查授权/)
 assert(!api.previousBase()&&!api.latest502(run,first).stats)
 now+=1000
 read=async n=>n==='loon_request_status'?{retentionEnabled:true,accessAllowed:true}:normal(n)
 assert((await api.basic(now+5800)).complete)
 console.log('PASS rejected key invalidates in-flight statistics until recovery')
 vault.clear();read=normal
}
{
 put('wake500大',Array.from({length:120},(_,i)=>({version,at:now-(i+1)*minute,fast:i<60})))
 put('quick451',{id:'q22',when:now,version,source:'按钮'})
 for(let i=0;i<121;i++)api.startWidget('systemLarge')
 assert.equal(api.get('wake500大').filter(w=>!w.fast).length,60)
 vault.clear()
 console.log('PASS quick wake burst preserves regular sample window')
}

const pre=await api.basic(now+1000,'中')
assert.ok(pre.complete)
put('nodeBoard510v5.0',{scope:0,at:now,id:77,rows:[]})
now+=minute
status={...live,startedAt:now-3000,uptimeSeconds:3}
stats=null
const part=await api.basic(now+1000,'大')
assert.equal(part.st.uptimeSeconds,3)
assert.equal(api.latest502(run,pre).st.startedAt,status.startedAt)
assert.ok(!part.complete&&!part.stats&&!api.previousBase()&&!api.savedBoard(0))
now+=1000
status={...status,uptimeSeconds:4}
stats={...base,neId:78}
assert.ok((await api.basic(now+1000,'竖屏')).complete)
for(const size of ['小','中','大','竖屏']){
 const snap=api.latest502({...run,size},pre)
 assert.equal(snap.stats.neId,78)
 assert.equal(snap.st.uptimeSeconds,4)
}
vault.clear()
for(const mins of [5,10,20,30]){
 api.commit(c,'site4',{state:'超时',retry:900000},true)
 const retryAt=api.retryTarget(c)
 assert.equal(retryAt-now,mins*minute)
 put('diag452大',{mcp:'正常',basic:now,retryAt})
 assert.equal(api.schedule(run).date-now,Math.min(15,mins)*minute)
 now=retryAt
 assert.equal(api.schedule(run).date-now,minute)
}
api.commit(c,'site4',{state:'可达'},false)
assert.equal(api.item(c,'site4').attempts,0)
assert.equal(api.retryTarget(c),0)
api.commit(c,'site4',{state:'超时',retry:900000,wait:3600000},true)

assert.equal(api.retryTarget(c),now+3600000)
assert.equal(api.item(c,'site4').state,'可达')
assert.equal(api.item(c,'site4').failedState846,'超时')
assert.equal(api.item(c,'site4').stale,true)
const raw=readFileSync('probes.ts','utf8')
const probeCode=stripTypeScriptTypes(raw.replace(/^import .*$/gm,'').replace(/^export /gm,''))
// Build 046: a verified first sample can finish on another turn.
{
 const calls=[]
 let status=200
 const {probe,targets}=runInNewContext(probeCode+'\n;({probe,targets})',{
  Date:Clock,Signal811:{timeout:()=>({aborted:false})},
  request:async url=>{
   calls.push(url)
   return {status,headers:{get:()=>''},text:async()=> 'Netflix '+url.slice(-8)+' "@type":"Movie" "metaData":{"isIndexable":true,"isAvailable":true}'}
  }
 })
 const first={}
 await probe(0,true,()=>false,false,now+1000,false,first)
 assert.equal(first.pending.state,'解锁')
 assert.deepEqual(calls,[targets[0]])
 const second=await probe(0,true,()=>false,false,now+1000,false,{first:first.pending})
 assert.equal(second.attempted,2)
 assert.equal(second.state,'解锁')
 assert.deepEqual(calls,[targets[0],targets[12]])
 status=429
 const limited={}
 assert.equal((await probe(0,true,()=>false,false,now+1000,false,limited)).state,'限流')
 assert(!limited.pending)
 assert.equal((await probe(0,true,()=>false,false,now+1000,false,{first:first.pending})).state,'限流')
 console.log('PASS staged media, 429 and original retry clock with retained history')
}
const testProbe=runInNewContext(probeCode+'\n;probe',{Date:Clock,Signal811:undefined,AbortSignal:{timeout:()=>({aborted:true})},request:async()=>{throw Error('timeout')}})
await assert.rejects(testProbe(4,true,()=>false,false,now+1000),/budget/)
assert.equal((await testProbe(4,true,()=>false,false,now+4000)).state,'超时')
for(const file of ['radar.tsx','index.tsx','widget.tsx','checks.ts'])assert.doesNotMatch(readFileSync(file,'utf8'),/proofCode|bindingTicket505|bindingCode504|四位编号|ticket\.code/)
console.log('PASS restart during missing stats, four sizes, timeout recovery, budget and header')

const client525=readFileSync('client.ts','utf8')
if(client525.includes('function chooseGroup(')){
 const body=stripTypeScriptTypes(client525.replace(/^import .*$/gm,'').replace(/^export /gm,''))
 const mock=new Map()
 const group=runInNewContext(body+'\n;({chooseGroup,groupLabel,resolve,measurement})',{Keychain:mock})
 const rows=[{name:'Outer',selected:'Pool'},{name:'Pool',selected:'HK-01'}]
 assert.equal(group.groupLabel(rows),'请选组')
 group.chooseGroup('Outer')
 assert.match(group.groupLabel(rows),/香港/)
 assert.equal(group.resolve(rows,'Outer').node,'HK-01')
 assert.equal(group.measurement(rows).value,'点刷新')
 assert.equal(group.groupLabel([]),'请选组')
 mock.set=()=>{}
 assert.throws(()=>group.chooseGroup('Pool'),/保存失败/)
 console.log('PASS nested group, empty result, missing group and failed save')
}

let limit, status5210=200
const phaseProbe=runInNewContext(probeCode+'\n;probe',{Date:Clock,Signal811:{timeout:ms=>{limit=ms;return {aborted:false}}},request:async()=>({status:status5210,text:async()=>{throw Error('timeout')}})})
assert.match((await phaseProbe(6,true,()=>false,false,now+5600,true)).reason,/读取正文超时 HTTP 200/)
assert.equal(limit,4600)
await phaseProbe(7,true,()=>false,false,now+5600)
assert.equal(limit,3200)
await phaseProbe(7,true,()=>false,false,now+1200,true)
assert.equal(limit,1200)
status5210=429
assert.equal((await phaseProbe(7,true,()=>false)).state,'限流')
assert.match((await testProbe(6,true,()=>false,false,now+5000)).reason,/等待响应头超时/)
vault.clear()
const from5210={...run,size:'中',at:now,basic:now-4*minute,card:true}
put('post452中',from5210)
put('post452大',{...run,at:now-minute,basic:now-minute,version:'5.2.9',card:true})
assert.equal(api.requestPeers(from5210),true)
vault.clear()
api.commit(c,'ip',{ipError:'test',retry:120000},true)
assert.equal(api.retryTarget(c),now+120000)
api.commit(c,'site6',{state:'超时'},true)
put('basic451',{...shared,when:now,started:now-100})
put('diag452大',{...run,begin:now})
await api.frame({...run,begin:now,cold:true},true)
assert.equal(api.get('diag452大').retryAt,now+120000)
api.commit(c,'ip',{ip:'sample'},false)
api.latest502(run,{...shared,when:now,started:now-100,report:{entries:[]}})
assert.equal(api.get('diag452大').retryAt,now+300000)
const seen5210=[]
let release5210
const gate5210=new Promise(resolve=>release5210=resolve)
const pool5210=api.runSites([6,7,8,9,10,11],now+6000,true,async i=>{seen5210.push(i);if(i!==9)await gate5210})
assert.deepEqual(seen5210,[6,7,8,9])
await new Promise(resolve=>setImmediate(resolve))
assert.deepEqual(seen5210,[6,7,8,9,10])
release5210()
await pool5210
assert.deepEqual(seen5210,[6,7,8,9,10,11])
console.log('PASS response phases, AI deadline, 429, rolling queue and elapsed retry')

vault.clear()
assert.equal(api.lightCheckAt({ok:true,ip:{},host:'sample',when:now-30*minute}),now)
api.commit(c,'ip',{ip:'sample'},false)
now+=61*minute
assert.equal(api.retryTarget(c),now+5*minute)
vault.clear()
put('post452大',{...run,at:now,basic:now,card:true,coverage:[now-5000]})
put('post452竖屏',{version,at:now-1000,begin:now-2000,basic:now-2000,card:true,coverage:[0]})
assert.equal(api.requestPeers(run),true)
api.peerResult(run,false)
assert.equal(api.get('peer5300竖屏').attempts,0)
assert.equal(api.get('peer5300竖屏').waiting,false)
vault.clear()
for(let i=0;i<12;i++)if(i!==6&&i!==7)api.commit(c,'site'+i,{state:'可达'},false)
api.commit(c,'dns',{},false)
const skipped=await api.update(c,'auto',true,()=>{},now+2400)
assert.match(skipped.message,/预算不足/)
assert.equal(api.get('try451.6'),null)
await api.update(c,'auto',true,()=>{},now+4600,undefined,false,'竖屏')
assert.equal(api.get('site6').collector,'组件自动 · 竖屏')
// A full IP sample leaves only one automatic platform slot. On the next
// opportunity an up-to-date exit lets the other queued site complete.
assert.equal(api.get('site7'),null)
now+=5*minute
api.commit(c,'ip',{ip:'sample'},false)
await api.update(c,'auto',true,()=>{},now+4600,undefined,false,'竖屏')
assert.equal(api.get('site7').collectedVersion,version)
console.log('PASS IP overdue, peer race, rejected reload, AI short window, source')

api.commit(c,'site6',{state:'超时',collector:'手动分区'},true)
api.commit(c,'site1',{state:'限流',wait:3600000},true)
api.commit(c,'ip',{ip:'sample'},false)
now+=1000
const restarted={...c,tunnel:now}
assert.ok(api.tunnelChanged(restarted,{startedAt:now-1000}))
for(const id of ['site6','site7','ip','dns'])assert.equal(api.item(restarted,id),null)
assert.equal(api.item(restarted,'site1').state,'限流')
api.commit(restarted,'site7',{state:'可达'},false)
assert.ok(api.item(restarted,'site7').ok)
now+=86400001
vault.clear()
read=async()=>({flowMode:'rule',activeProfile:'test',startedAt:now-100})
await api.update({...c,tunnel:now-minute},'auto',true,()=>{},now+4600,undefined,false,'大')
assert.equal(api.get('reset523'),now-100)
assert.equal(api.get('site0'),null)
console.log('PASS tunnel boundary, rate limit retention, manual override and past versions')

vault.clear()
put('post452大',{...run,at:now,basic:now-4*minute,card:true})
put('post452竖屏',{version,at:now-21*minute,begin:now-21*minute,basic:now-21*minute,card:true})
assert.equal(api.requestPeers(run),true)
vault.clear()
put('diag452大',{mcp:'正常',basic:now-4*minute})
assert.equal(api.schedule({...run,cold:false,id:null,source:'常规'}).date,now+11*minute)
console.log('PASS shared snapshot deadline and overdue portrait')

vault.clear()
for(const size of ['小','中','大','竖屏']){
 const w={...run,size}
 put('post452'+size,{...w,card:true})
 for(const age of [0,4,11,22]){
  put('diag452'+size,{mcp:'正常',basic:now-age*minute})
  assert.equal(api.schedule(w).date-now,Math.max(10,15-age)*minute)
 }
 put('regularLog474.points.8.1.1.'+size,[now-22*minute,now-32*minute,now-32*minute,now-52*minute])
}
put('autoSites5300.2',{version:'8.0.14',at:now-minute,valid:true,size:'大',state:'可达'})
put('autoSites5300.0',{version,at:now-minute,valid:true,size:'竖屏',state:'可达'})
put('autoSites5300.1',{version,at:now-3*minute,valid:true,size:'大',state:'可达'})
put('basic451',{...shared,when:now,started:now-100,st:{...shared.st,startedAt:now-2*minute}})
console.log('PASS four deadlines, elapsed gap and tunnel split')
vault.clear()
const totals={...base,at510:now,nodes:{},count:0,downloadBytes:0,uploadBytes:0}
put('basic451',{...shared,when:now,started:now-1,stats:totals})
api.chooseScope(1)
read=async()=>totals
api.override({basic:async()=>{api.chooseScope(2);return {complete:true}}})
await api.refreshBoard()
assert.equal(api.flowScope(),2)
assert.equal(api.savedBoard(1)?.scope,1)
assert(!api.savedBoard(2))
console.log('PASS flow scope captured before async refresh')

const names=['🇺🇸测试 A-01 Demo 1倍率','🇺🇸测试 A-01 Demo 0.1倍率','V1-测试 VLESS-1倍率','V2-测试 VLESS-1倍率','DIRECT','未归属']
const sample={total:1000,rows:names.map((name,i)=>({name,down:[281,208,175,142,111,83][i],up:0}))}
const layout=api.flowLayout(sample,320,224)
assert.deepEqual(Array.from(layout.shown,x=>x.name),names)
assert.equal(layout.scale,281)
for(const w of [215,260,300,345])for(const h of [112,154,198,280]){
 const l=api.flowLayout(sample,w,h)
 assert.equal(l.shown.reduce((n,x)=>n+x.down+x.up,0),1000)
 assert(l.shown.every(x=>x.kind||names.includes(x.name)))
 assert.equal(Math.round(l.pct.reduce((a,x)=>a+parseFloat(x),0)*10),1000)
}
const tie=api.flowLayout({total:3,rows:sample.rows.slice(0,3).map(x=>({...x,down:1}))},300,180)
assert.equal(tie.pct.join(','),'33.4%,33.3%,33.3%')
for(const [v,t] of [[1,''],[10,'微量未归属'],[100,'部分'],[500,'待复核']]){
 assert.equal(api.residualLabel({rows:[{kind:'residual',down:0,up:v}],total:10000}),t)
}
console.log('PASS exact names, shared prefixes, compact totals, rounding and residual thresholds')
{
 const rows=Array.from({length:12},(_,i)=>({name:'Demo '+i,down:80,up:2}))
 rows.push({kind:'residual',name:'未归属',down:16,up:0})
 const capped={rows,total:1000,down:976,up:24,miss:1,retryMissing:0,reasons:['超出12节点上限']}
 const bar=patch=>api.flowLayout({...capped,...patch},331,267,true,true).distribution
 assert.equal(bar({}).length,7)
 assert(Math.abs(bar({}).reduce((n,x)=>n+x,0)-1)<1e-10)
 for(const patch of [{partial:true},{drift:true},{retryMissing:1},{reasons:[]},{unverifiedDirect:true},{down:975,up:25}])assert.equal(bar(patch).length,0)
 console.log('PASS reconciled capped ranking and uncertain counter guards')
}
vault.clear()
const long='节点  原始前缀 '.repeat(18)+' ×3 🇭🇰'
const longBoard={...sample,id:1,scope:0,at:now,rows:[{name:long,down:10,up:0},...sample.rows],total:1010}
put('basic451',{...shared,when:now,started:now-100,stats:{...totals,neId:1,at510:now}})
put('nodeBoard510v4.0',longBoard)
assert.equal(api.savedBoard(0).rows[0].name,long)
assert(api.savedBoard(0).rows.some(x=>x.name===long))
const short=api.flowLayout(longBoard,290,180)
assert.equal(short.shown[0].name,names[0])
assert.equal(short.shown.reduce((a,x)=>a+x.down+x.up,0),1010)
console.log('PASS legacy cache, long names in details and compact overflow')
// A single slow platform must not hold completed peers until its network deadline.
vault.clear()
let releaseSlow
let wroteEarly
const sawWrite=new Promise(r=>wroteEarly=r)
const lag=new Promise(r=>releaseSlow=r)
const slowVault=new Map()
const saveSlow=slowVault.set.bind(slowVault)
slowVault.set=(k,v)=>{saveSlow(k,v);if(k.endsWith('.site0'))wroteEarly()}
const testWave=runInNewContext(code+'\n;({update,get,commit})',{
 success:()=>true,probe:async i=>{if(i===6)await lag;return {state:'可达'}},policies:async()=>[],Date:Clock,
 read:async()=>({flowMode:'rule',activeProfile:'test'}),vault:slowVault,sources:[],targets:Array(12).fill('test'),indices:i=>[i],setTimeout,clearTimeout
})
testWave.commit(c,'ip',{ip:'sample'},false)
const wave=testWave.update(c,'auto',true,()=>{},now+4700,undefined,false,'竖屏')
let failTimer
try{
 await Promise.race([sawWrite,new Promise((_,reject)=>{failTimer=setTimeout(()=>reject(Error('early write missed')),2000)})])
 assert.equal(testWave.get('site6'),null)
 assert.equal(testWave.get('site0').collector,'组件自动 · 竖屏')
}finally{clearTimeout(failTimer);releaseSlow()}
await wave
assert.equal(testWave.get('site6').state,'可达')
assert.equal(testWave.get('site0').attempts,0)
console.log('PASS early verified result survives slow AI peer')

vault.clear()
assert.equal(api.period523(),15)
assert.equal(api.choosePeriod523(30),30)
assert.equal(api.choosePeriod523(1),30)
assert.equal(api.maintenanceOn(),false)
assert.deepEqual([...api.balancedJobs([0,1,6,7],3,true)],[6,0,7])
put('manualSites527.1',{at:now})
put('maintSites527.2',{at:now})
console.log('PASS four families, AI priority and period')
vault.clear()


assert(api.priorityAI524(7,{at:now-35*minute,note:'组件预算不足'},0,0))
assert(!api.priorityAI524(7,{at:now-35*minute,note:'组件预算不足'},now-minute,0))
assert(!api.priorityAI524(7,{at:now-35*minute,note:'组件预算不足'},0,now-minute))
assert(!api.priorityAI524(3,{at:now-minute,note:'预算不足'},0,0))
console.log('PASS delayed AI across sparse wakes and tunnel change')
put('tick518',{at:now-2*minute})
let cycles=0
api.override({basic:async()=>{cycles++;return {complete:true,started:now,when:now,st:{},rows:[],stats:totals}},routes:()=>null,auto:async()=>({})})
read=async()=>totals
assert.equal(api.toggleMaintenance(),true)
assert.equal(await api.maintain518(),true)
assert.equal(await api.maintain518(),false)
assert.equal(cycles,1)
api.maintenanceResult(true)
assert.match(api.maintenanceState523(),/去重/)
now+=6*minute
assert(await api.maintain518(true))
api.maintenanceResult(false)
assert.match(api.maintenanceState523(),/手动维护.*重载失败/)
assert.match(api.maintenanceState523(),/外部维护.*重载已返回/)
console.log('PASS independent reload outcomes and version-aware dedup')
assert.equal(api.savedBoard(0)?.at,totals.at510)
assert.equal(api.toggleMaintenance(),false)
now+=6*minute
assert.equal(await api.maintain518(),false)
assert.equal(cycles,2)
console.log('PASS optional maintenance, traffic, dedup and off switch')

vault.clear()
put('post452竖屏',{version:'5.2.24',at:now,begin:now,basic:now,card:true})
for(const [dt,ok] of [[0,true],[5,true],[9,false],[1,true],[14,false],[1,true],[29,false],[1,true]]){
 now+=dt*minute
 put('post452大',{...run,at:now,basic:now,card:true})
 assert.equal(api.requestPeers(run),ok)
 if(ok)api.peerResult(run,true)
}
assert.equal(api.upgradeRequest(),true)
assert.equal(api.upgradeRequest(),false)
console.log('PASS portrait upgrade retry limits')

const twoLong=['A','B'].map(x=>x+'香港动态家宽'.repeat(9))
const longList=api.flowLayout({total:100,rows:[{name:twoLong[0],down:48,up:2},{name:twoLong[1],down:24,up:6},...Array.from({length:5},(_,i)=>({name:'N'+i,down:3,up:1}))]},265,215,true)
assert.deepEqual(Array.from(longList.shown.slice(0,2),x=>x.name),twoLong)
assert.equal(longList.shown.reduce((n,x)=>n+x.down+x.up,0),100)
assert.equal(longList.distribution[0],.5)
assert.equal(longList.scale,50)
for(const key of ['partial','miss','drift'])assert.equal(api.flowLayout({...sample,[key]:true},320,260,true).distribution.length,0)
assert.equal(api.flowLayout(sample,210,110,true).distribution.length,0)
assert.equal(api.flowLayout({total:0,rows:[]},320,250).distribution.length,0)
console.log('PASS long leaders, distribution scale and partial data guard')

{
 const store=new Map()
 let fail=true
 const ipApi=runInNewContext(code+'\n;({toggleMaintenance,commit,update,get})',{
  Date:Clock,vault:store,targets:Array(12).fill('test'),sources:[['test','sample.test','/']],indices:i=>[i],
  setTimeout,clearTimeout,policies:async()=>[],read:async()=>({activeProfile:'test',flowMode:'rule'}),
  ipSample:async()=>{if(fail)throw Error('offline');return {tag:'same'}},
  probe:async()=>({state:'可达'}),success:()=>true
 })
 ipApi.toggleMaintenance()
 const ctx={...c,tunnel:now-60*minute,paths:Array(14).fill('DIRECT')}
 ipApi.commit(ctx,'ip',{ip:{code:'XX'},host:'sample.test',tag:'same',checkAfter:now-1},false)
 const at=now
 await ipApi.update(ctx,'auto',true,()=>{},now+5500,undefined,false,'维护')
 assert.equal(ipApi.get('ip').checkAfter,now+10*minute)
 assert.equal(ipApi.get('ip').checked,undefined)
 now+=10*minute
 fail=false
 await ipApi.update(ctx,'auto',true,()=>{},now+5500,undefined,false,'大')
 assert.equal(ipApi.get('ip').checked,now)
 assert.equal(ipApi.get('ip').when,at)
 assert.equal(ipApi.get('ip').checkAfter,now+30*minute)
 await ipApi.update(ctx,'ai',true,()=>{},now+5500)
 now=at
 console.log('PASS IP exception retry and preserved sample age')
}

{
 const db=new Map(),calls=[]
 let compat=false,deny=false,switched=false
 const x=runInNewContext(code+'\n;({full525,choose525,stats525,audit525,basic,previousBase,nodeBoard,savedBoard,get,memo,latest502})',{
  Date:Clock,vault:db,sources:[],targets:[],policies:async()=>[],setTimeout,clearTimeout,
  read:async(tool,a)=>{
    if(tool==='loon_status')return {...live,startedAt:now-10000}
    if(tool==='loon_memory')return {usedBytes:123}
    if(tool==='loon_request_status')return {accessAllowed:true,retentionEnabled:true}
    if(tool==='loon_request_list')return {neId:1,items:[{sessionId:9912}]}
    assert.equal(tool,'loon_request_stats')
    calls.push(a)
    if(deny)throw Error('检查权限')
    if(compat&&a.source)throw Error('参数不兼容')
    if(switched){switched=false;x.choose525(false)}
    const keys=a.source||['normal','script']
    const count=a.policy?2:keys.reduce((t,k)=>t+({normal:1,script:1,doh:3})[k],0)
    return {neId:1,count,downloadBytes:count*100,uploadBytes:count*10,statuses:{active:count},nodes:count===3?{}:{A:2}}
  }
 })
 assert(x.full525())
 const snap=await x.basic(now+5000)
 assert(snap.complete)
 assert.equal(calls.length,1)
 assert.deepEqual([snap.stats.count,snap.stats.statuses.active,snap.stats.downloadBytes,snap.stats.uploadBytes],[5,5,500,50])
 for(const scope of [0,1,2]){
   const b=await x.nodeBoard(snap.stats,now+2400,scope)
   assert.equal(b.total,550)
   assert.equal(b.rows[1].kind,'residual')
   assert.equal(b.rows[1].down,300)
   assert.equal(b.rows[1].up,30)
   assert.equal(b.rows[0].name,'A')
 }
 assert(calls.every(a=>a.source.join()==='normal,script,doh'&&a.until===new Date(now).toISOString()))
 assert(calls.some(a=>a.since===new Date(now-86400000).toISOString()))
 const audit=await x.audit525()
 assert.match(audit,/请求数核对一致/)
 assert.match(audit,/9912/)
 assert(!JSON.stringify([...db]).includes('9912'))
 console.log('PASS all sources, three time ranges, residual bytes and ephemeral session ID')
 x.memo('ip',{tag:'keep'})
 assert(x.choose525(false))
 assert(!x.previousBase()&&!x.get('part520.stats'))
 for(const scope of [0,1,2])assert(!x.savedBoard(scope))
 assert(!await x.nodeBoard(snap.stats,now+2000))
 assert.equal(x.get('ip').tag,'keep')
 calls.length=0
 const regular=await x.basic(now+5000)
 assert.equal(regular.stats.count,2)
 assert.equal((await x.nodeBoard(regular.stats,now+2400)).total,220)
 assert(calls.every(a=>a.source.join()==='normal,script'))
 assert(x.choose525(true))
 assert(!x.previousBase())
 switched=true
 assert(!(await x.basic(now+5000)).complete)
 assert(!x.previousBase())
 console.log('PASS regular mode, switch isolation and late response rejection')
 x.choose525(true);compat=true
 const legacy=await x.basic(now+5000)
 assert.equal(legacy.stats.kind525,'legacy')
 calls.length=0
 assert.equal((await x.nodeBoard(legacy.stats,now+2400)).total,220)
 assert(calls.every(a=>!a.source))
 deny=true;calls.length=0
 await assert.rejects(x.stats525(now,now+3000),/检查权限/)
 assert.equal(calls.length,1)
 console.log('PASS compatibility across totals and policies, permission enforcement')
}

{
 const db=new Map(),jobs=[]
 const st={...live,startedAt:now-hour526(),flowMode:'direct'}
 function hour526(){return 3600000}
 let totals=0,policy=0
 const vm=runInNewContext(code+'\n;({get,memo,frame,schedule,markWidget,requestPeers,resultTimes,helpers526,toggleHelpers526,claim526,release526,widgetBoard526,savedBoard,maintenanceOn,autoRefresh})',{
   vault:db,Date:Clock,setTimeout,clearTimeout,targets:Array(12).fill('test'),indices:i=>[i],
   sources:[['test','sample.test','/'],['test','other.test','/']],estimate:()=> '直连',success:()=>true,
   policies:async()=>[],ipSample:async()=>({ip:{code:'XX'},host:'sample.test',tag:'one'}),
   probe:async i=>{jobs.push(i);return {state:'可达',i}},
   read:async(tool,a)=>{
     if(tool==='loon_status')return st
     if(tool==='loon_request_status')return {retentionEnabled:true,accessAllowed:true}
     if(tool==='loon_memory')return {usedBytes:200}
     if(tool==='loon_dns_query')return {answers:['answer']}
     assert.equal(tool,'loon_request_stats')
     if(a.policy)policy++;else totals++
     return {neId:77,nodes:{A:1},count:1,downloadBytes:42,uploadBytes:10,statuses:{active:0}}
   }
 })
 const startRun=(size,extra={})=>{
   const r={size,version,begin:now,tag:size+now,...extra}
   vm.memo('diag452'+size,r)
   return r
 }
 assert(vm.helpers526()&&!vm.maintenanceOn())
 await vm.frame(startRun('小',{cold:true}),false)
 assert.equal(jobs.length,0)
 now+=21*minute
 vm.memo('post452竖屏',{at:now-minute,begin:now-minute,version,card:true,basic:now-minute,coverage:[]})
 vm.memo('skip518.batch',{7:{at:now-minute,note:'组件预算不足'}})
 const r=startRun('小'),small=await vm.frame(r,false)
 assert.equal(small.when,now)
 assert.deepEqual(jobs,[7])
 assert.equal(vm.savedBoard(0)?.total,52)
 assert.equal(policy,1)
 assert.equal(vm.get('site7').collector,'组件自动 · 小')
 assert.equal(vm.get('ip')?.tag,'one')
 assert.equal(vm.schedule(r).date,now+5*minute)
 vm.markWidget(r,'已提交',{card:'ok',coverage:vm.resultTimes(small.report)})
 assert(vm.requestPeers(r))
 now+=1000
 await vm.frame(startRun('中'),false)
 assert.equal(jobs.length,1)
 assert.equal(policy,1)
 console.log('PASS compact first frame, 21-minute recovery, AI, IP, independent board and peer signal')
 now+=5*minute
 vm.memo('skip518.batch',{6:{at:now-minute,note:'预算不足'}})
 await vm.frame(startRun('中'),false)
 assert(jobs[1]<6)
 assert.equal(vm.get('site'+jobs[1]).collector,'组件自动 · 中')
 assert.equal(vm.toggleHelpers526(),false)
 now+=10*minute
 await vm.frame(startRun('小'),false)
 assert.equal(jobs.length,2)
 await vm.frame(startRun('大'),true)
 assert(jobs.length>2)
 assert(!vm.maintenanceOn())
 console.log('PASS compact rotation, opt-out and large automatic detection without Cron')
 const t=vm.claim526('demo',now+500)
 assert(t&&!vm.claim526('demo',now+500))
 now+=1000
 const u=vm.claim526('demo',now+500)
 vm.release526('demo',t)
 assert.equal(vm.get('demo').tag,u)
 const n=jobs.length
 await Promise.all([vm.autoRefresh(st,[],now+4000,undefined,true,'大'),vm.autoRefresh(st,[],now+4000,undefined,true,'竖屏')])
 assert.equal(jobs.length,n+1)
 assert.equal(vm.get('autoLease526'),null)
 console.log('PASS simultaneous checks, expiry and ownership-safe release')
}


vault.clear()
assert.equal(api.distribution529(),false)
assert(api.setDistribution529(true)&&api.distribution529())
assert(api.setDistribution529(false)&&!api.distribution529())
const board529={total:1000,rows:[{name:'DIRECT',down:332,up:25},{name:'🇭🇰 测试 A-02 Demo 动态家宽 4 x',down:151,up:8},{name:'🇭🇰 Node-01',down:128,up:5},{name:'V1-测试 VLESS-1倍率',down:111,up:3},...Array.from({length:5},(_,i)=>({name:'原名 '+i,down:45,up:1})),{name:'未归属',kind:'residual',down:4,up:3}]}
const l529=api.flowLayout(board529,300,193)
assert.equal(l529.shown.length,6)
assert.equal(l529.shown[1].name,board529.rows[1].name)
assert.equal(l529.pct.join('/'),'35.7%/15.9%/13.3%/11.4%/23.0%/0.7%')
assert.equal(l529.scale,357)
assert(l529.shown[0].showTotal)
assert.equal(l529.distribution.length,0)
assert(api.flowLayout(board529,300,240,true).distribution.length>0)
assert.equal(api.flowLayout(board529,210,180).shown[0].showTotal,false)
for(const [ms,expected] of [[0,''],[2400,''],[60000,''],[60001,'独立采样'],[600000,'10 分钟前'],[1200000,'待刷新'],[3600000,'历史']]){
 assert.equal(api.boardStamp({...board529,at:now-ms},now),expected)
}
assert.equal(api.boardStamp({...board529,at:now,partial:true},now),'待复核')
assert.equal(api.boardStamp({...board529,at:now,drift:true},now),'变化中')
console.log('PASS ranked totals, exact names, six rows and age thresholds')
read=async()=>({answers:[]})
assert((await api.dns('AAAA')).empty)
read=async()=>{throw Error('读取超时')}
assert((await api.dns('AAAA')).timeout)
read=async()=>{throw Error('检查授权')}
assert(!(await api.dns('AAAA')).timeout)
console.log('PASS DNS empty, timeout, access failure')


vault.clear()
function portraitPost(slot,basic,boardAt,displayCode='1200',returned=false){
 const r=api.startWidget('systemExtraLargePortrait',slot)
 api.markWidget(r,'读取',{basic,mcp:'正常'})
 api.markWidget(r,'已提交',{preparedOnly:true,card:'Radar',tapBasic:basic,date:now+600000,boardAt,displayCode,chart:{scope:0,rows:7,segments:7,ms:1}})
 if(returned){api.markWidget(r,'桥接调用',{at:now});api.receipt532(r)}
 return r
}

vault.clear()
assert(!api.queue532('bogus','节点流量','x'))
assert(api.queue532('systemExtraLargePortrait','节点流量','one'))
now+=45000
assert(!api.startWidget('systemLarge').tapAt)
const portrait532=api.startWidget('systemExtraLargePortrait')
assert.equal(portrait532.id,'one')
assert(portrait532.tapAt)
api.boot481(portrait532)
api.markWidget(portrait532,'待渲染',{basic:now,mcp:'正常'})
api.markWidget(portrait532,'已提交',{preparedOnly:true,boardAt:now,card:'ok',date:now+600000})
api.markWidget(portrait532,'桥接调用',{at:now})
assert(api.get('post452竖屏').preparedOnly)
assert(!api.get('wake500竖屏')[0].returned)
now+=610000
const next532=api.startWidget('systemExtraLargePortrait')
assert(!next532.id&&!next532.interrupted&&!next532.cold)
assert.equal(next532.targetAt,now-10000)
api.queue532('systemExtraLargePortrait','基础按钮','two')
const nextClick=api.startWidget('systemExtraLargePortrait')
api.queue532('systemExtraLargePortrait','基础按钮','three')
api.markWidget(nextClick,'已提交',{preparedOnly:true,card:'ok'})
assert.equal(api.startWidget('systemExtraLargePortrait').id,'three')
now+=120001
assert(!api.startWidget('systemExtraLargePortrait').tapAt)
console.log('PASS 532 targeted action, delayed wake, termination, overlap and expiry')
vault.clear()
const calls532=basicCalls
api.queue532('systemExtraLargePortrait','基础按钮','four')
put('basic451',{...shared,when:now,started:now,owner:'手动'})
now+=1000
for(let i=0;i<2;i++){
 const x=api.startWidget('systemExtraLargePortrait')
 assert.equal(x.source,'基础按钮')
 const view=await api.frame(x,true,()=>assert.fail('base should not request ranking'))
 assert(view.reused&&view.quick)
 assert.equal(basicCalls,calls532)
 api.markWidget(x,'已提交',{preparedOnly:true,card:'Radar',basic:view.when})
 api.markWidget(x,'桥接调用',{at:now})
 now+=1000
}
now+=15000
assert.equal(api.startWidget('systemExtraLargePortrait').source,'常规')
console.log('PASS manual snapshot direct path, no ranking or duplicate sampling on double wake')
vault.clear()
now-=20000;portraitPost('p1',now-2000,now-4000,'1200',true);now+=20000
api.queue532('systemExtraLargePortrait','基础按钮','stale',{slot:'p1',stamp:now-1200000,frame:now-1199999})
assert(!api.startWidget('systemExtraLargePortrait','p2').tapAt)
assert(api.startWidget('systemExtraLargePortrait','p1').staleTap)
api.queue532('systemExtraLargePortrait','基础按钮','current',{slot:'p1',stamp:now-22000,frame:now-20000})
assert(!api.startWidget('systemExtraLargePortrait','p1').staleTap)
api.queue532('systemExtraLargePortrait','节点流量','sameboard',{slot:'p1',stamp:now-24000,frame:now-1200000})
assert(!api.startWidget('systemExtraLargePortrait','p1').staleTap)
console.log('PASS same-slot stale click recovery and same data guard')


{vault.clear()
for(const slot of ['p1','p2','默认'])api.queue532('systemExtraLargePortrait','基础按钮',slot,{slot})
for(const slot of ['p2','p1','默认'])assert.equal(api.startWidget('systemExtraLargePortrait',slot).id,slot)
console.log('PASS separate portrait tickets')

vault.clear()
const items=Array.from({length:11},(_,i)=>({key:i<9?'Node '+i:i===9?'REJECT':'REJECT-DROP',count:1,downloadBytes:100+i,uploadBytes:10+i}))
const live={neId:42,count:12,nodes:Object.fromEntries(items.map(x=>[x.key,x.count])),downloadBytes:1300,uploadBytes:220}
const top533={...live,groupBy:'node',returnedCount:items.length,items}
for(const range of [0,1,2]){
 let count=0
 read=async(k,arg)=>{
  assert.equal(arg.until,new Date(now).toISOString())
  assert.equal(arg.source.join(','),'normal,script,doh')
  assert(!arg.policy)
  count++
  return k==='loon_request_top'?top533:live
 }
 const b=await api.nodeBoard({...live,at510:now},now+2100,range)
 assert.equal(b.miss,0)
 assert.equal(count,range?3:2)
 assert(!b.rows.some(r=>r.name.startsWith('REJECT')))
 assert.equal(b.rows.reduce((a,r)=>a+r.down,0),live.downloadBytes)
 assert.equal(b.rows.reduce((a,r)=>a+r.up,0),live.uploadBytes)
}
console.log('PASS Synthetic aggregate replay x 3, both directions, reject types, call budget')
for(const invalid of [{...top533,neId:1},{...top533,count:0},{...top533,items:[]},null]){
 vault.clear()
 let fallback=0
 read=async(k,a)=>{
  if(k==='loon_request_top')return invalid
  if(!a.policy)return live
  fallback++
  const x=top533.items.find(i=>i.key===a.policy)
  return {...x,neId:live.neId,nodes:{[a.policy]:x.count}}
 }
 const b=await api.nodeBoard({...live,at510:now},now+2100,0)
 assert.equal(b.miss,0)
 assert.equal(fallback,9)
}
console.log('PASS batch rejection and per-node fallback')
api.override({routes:()=>null,backlog:()=>({pending:0,missing:0})})
for(const f of ['systemSmall','systemMedium','systemLarge','systemExtraLargePortrait']){
 vault.clear()
 api.queue532(f,'基础按钮',f)
 const x=api.startWidget(f)
 const first={...shared,started:now,when:now,owner:'手动'}
 put('basic451',first)
 const v=await api.frame(x,['systemLarge','systemExtraLargePortrait'].includes(f),()=>assert.fail('ranking'))
 assert.equal(v.when,now)
 now+=500
 put('basic451',{...first,when:now,started:now,owner:'peer'})
 assert.equal(api.latest502(x,v).when,now)
}
console.log('PASS four families read peer write before presentation')
vault.clear()
api.queue532('systemExtraLargePortrait','基础按钮','first',{slot:'p1'})
const p1=api.startWidget('systemExtraLargePortrait','p1')
api.queue532('systemExtraLargePortrait','节点流量','second',{slot:'p2'})
const p2=api.startWidget('systemExtraLargePortrait','p2')
api.markWidget(p1,'已提交',{preparedOnly:true,tapBasic:now,card:'Radar'})
api.receipt532(p1)
api.markWidget(p2,'待渲染',{basic:now,mcp:'正常'})
api.markWidget(p2,'已提交',{preparedOnly:true,boardAt:now,card:'Radar'})
assert(api.get('wake500竖屏').find(w=>w.tag===p1.tag).returned)
console.log('PASS opposite slot handoff and receipt')

}


{
vault.clear()
api.queue532('systemExtraLargePortrait','基础按钮','q',{slot:'p1'})
api.noteTap('q','基础按钮','请求重载')
for(const f of ['systemSmall','systemMedium','systemLarge','systemExtraLargePortrait']){
 const w=api.startWidget(f,'p2')
 assert.equal(w.source,'疑似点击联动')
 assert(api.get('wake500'+w.size)[0].fast)
}
assert.equal(api.startWidget('systemExtraLargePortrait','p1').source,'基础按钮')
now+=12001
assert.equal(api.startWidget('systemSmall').source,'常规')
console.log('PASS peer reload excluded with timeout and ticket precedence')
vault.clear()
const final={...base,at510:now,downloadBytes:714,uploadBytes:190}
const old={...base,at510:now}
for(const moving of [true,false]){
 vault.clear()
 let reads=0,groups=0
 read=async k=>{
  if(k==='loon_request_stats')return ++reads===1||!moving?final:{...final,downloadBytes:724}
  assert.equal(k,'loon_request_top')
  const n=groups++
  return {neId:1,groupBy:'node',count:2,returnedCount:2,items:[{key:'A',count:1,downloadBytes:n?684:60,uploadBytes:n?185:5},{key:'B',count:1,downloadBytes:30,uploadBytes:5}]}
 }
 const board=await api.nodeBoard(old,now+2000,0)
 assert.equal(groups,2)
 assert.equal(board.partial,moving)
 if(!moving){assert.equal(board.rows[0].down,684);assert.equal(board.rows.length,2)}
}
console.log('PASS stable recheck vs continuing drift')
}
{
vault.clear()
now-=15000
portraitPost('p1',now,now-2000,'1200',true)
now+=15000
for(const [scope,stale] of [[0,true],[1,false],[2,false],[undefined,false]]){
 api.queue532('systemExtraLargePortrait','节点流量','b'+scope,{slot:'p1',stamp:now-200000,frame:now-100000,scope})
 assert.equal(api.startWidget('systemExtraLargePortrait','p1').staleTap,stale)
}
console.log('PASS stale ranking limited to same instance and visible scope')
vault.clear()
put('portrait530.log.p1',[0,10,70,100].map((m,i)=>({version:i<2?version:'5.4.1',normal:true,begin:now-m*minute,end:now-m*minute})))
assert.equal(api.journalV53('竖屏.p1').length,0)
console.log('PASS portrait summary isolates releases')
}

{
 vault.clear()
 const p={version,at:now,begin:now,basic:now,card:true}
 put('post452竖屏',p)
 put('next454竖屏',{at:now,date:now+10*minute,version})
 now+=10*minute
 assert(api.overdue535('竖屏',p))
 now+=minute
 assert(api.overdue535('竖屏',p))
 put('post452大',{...run,at:now,basic:now,card:true})
 assert(api.requestPeers(run))
 assert.equal(api.startWidget('systemExtraLargePortrait').source,'尺寸协同')
 console.log('PASS overdue portrait requested at 11m, assisted wake excluded')
 vault.clear()
 put('post452竖屏',p)
 put('next454竖屏',{at:p.at,date:p.at+10*minute,version})
 put('peer5300竖屏',{at:now,observed:p.begin,attempts:2})
 put('basic451',{...shared,when:now,started:now})
 assert(await api.recover518())
 put('post452竖屏',{...p,at:now,basic:now})
 assert(!api.upgradeRequest())
 console.log('PASS preserved pre-recovery state, foreground retry without reload loop')
}


{
 for(const field of ['basic','boardAt','coverage']){
  vault.clear()
  const t=now-12*minute
  put('post452竖屏',{version,begin:t,at:t,basic:t,boardAt:t,coverage:[t],card:true})
  put('next454竖屏',{version,at:t,date:t+10*minute})
  put('post452大',{...run,at:now,basic:now,card:true})
  assert(api.requestPeers(run))
  api.peerResult(run,true);api.peerResult(run,true)
  assert.equal(api.get('peer5300竖屏').returns,1)
  for(const fresh of [false,true]){
   now+=1000
   const a=api.startWidget('systemExtraLargePortrait')
   api.markWidget(a,'基础',{basic:fresh&&field==='basic'?now:t,mcp:'正常'})
   api.markWidget(a,'已提交',{preparedOnly:true,card:'竖屏',boardAt:fresh&&field==='boardAt'?now:t,coverage:[fresh&&field==='coverage'?now:t],date:now+10*minute})
   api.receipt532(a)
   assert.equal(api.get('peer5300竖屏').answers||0,Number(fresh))
  }
 }
 console.log('PASS peer callback dedup, unchanged frame and independent board/site updates')
}

{
 vault.clear()
 const T=(m,s)=>start+m*minute+s*1000
 const goals=[]
 put('post452竖屏',{version,card:true,at:start,basic:start,begin:start})
 for(const [size,m,s] of [['小',11,45],['中',11,52],['大',12,3],['竖屏',12,41]]){
   now=T(m,s)
   const basic=size==='中'?T(11,45):now
   put('diag452'+size,{basic,mcp:'正常',begin:now,stage:'已提交',version})
   const plan=api.schedule({size,version,begin:now,source:'常规'})
   assert.equal(plan.why,'错峰刷新')
   goals.push((plan.date-start)/minute)
   put('post452'+size,{version,at:now,begin:now,card:true,basic})
   put('next454'+size,{version,at:now,date:T(21,45)})
 }
 assert.deepEqual(goals,[26.25,22.5,26.05,27+41/60])
 now=T(50,42)
 const rr={size:'竖屏',version,begin:T(50,40),tag:'fromPortrait',id:'recovery',source:'快照逾期'}
 put('post452竖屏',{...rr,at:now,basic:T(50,41),card:true})
 assert(api.requestPeers(rr))
 assert.equal(api.get('sync5300').sizes,'小、中、大')
 assert(!api.requestPeers({...rr,source:'尺寸协同'}))
 assert.match(api.get('manual451.peer538.竖屏').note,/防循环/)
 console.log('PASS 10:21:45 replay, staggered slots and portrait rescue',goals)
 vault.clear()
 put('post452中',{version,begin:now-40*minute,basic:now-40*minute})
 put('peer5300中',{attempts:2,waiting:true,observed:now,at:now})
 now+=9*minute;assert(api.peerPaused('中'))
 now+=minute;assert(!api.peerPaused('中'))
 put('wake500中',[0,35,36].map((m,i)=>({version,at:now-m*minute,fast:i===1})))
 console.log('PASS long stale lower backoff, irregular wakes excluded')
}
{
 const ai=runInNewContext(code+'\n;({memo,update,get})',{
  Date:Clock,vault:new Map(),targets:Array(12).fill('test'),sources:[['test','sample.test','/']],indices:i=>[i],
  setTimeout,clearTimeout,policies:async()=>[],read:async()=>({activeProfile:'test',flowMode:'rule'}),
  ipSample:async()=>({tag:'same'}),probe:async()=>({state:'可达'}),success:()=>true
 })
 const ctx={...c,tunnel:now-hour538(),paths:Array(13).fill('DIRECT')}
 function hour538(){return 3600000}
 ai.memo('skip518.batch',{10:{at:now-12*minute,note:'等待后续批次'}})
 let picked=[]
 await ai.update(ctx,'auto',true,()=>{},now+5500,ids=>picked=ids.slice(),true,'大')
 assert.deepEqual([...picked],[10])
 assert.equal(ai.get('manual451.jobs538').origin,'大')
 console.log('PASS queued AI takes next eligible single-slot window')
}

// Maintenance may combine only complete, disjoint replies for one tunnel and cutoff.
{
 const regular={neId:7,count:10,downloadBytes:800,uploadBytes:210,statuses:{active:2},nodes:{A:6,B:4}}
 const dns={neId:7,count:4,downloadBytes:120,uploadBytes:42,statuses:{active:1},nodes:{A:4}}
 for(const variant of ['valid','other tunnel','missing bytes','source ignored','low budget']){
   vault.clear()
   const calls=[]
   read=async(k,arg)=>{
     assert.equal(k,'loon_request_stats')
     calls.push(arg)
     assert.equal(arg.until,new Date(now).toISOString())
     if(arg.source.length===3)return {error:'request_query_timeout'}
     if(arg.source.join(',')==='normal,script')return regular
     assert.equal(arg.source.join(','),'doh')
     if(variant==='other tunnel')return {...dns,neId:8}
     if(variant==='missing bytes')return {...dns,uploadBytes:undefined}
     return variant==='source ignored'?regular:dns
   }
   const promise=api.stats525(now,now+(variant==='low budget'?800:5500),true)
   if(variant==='valid'){
     const s=await promise
     assert(s.split553)
     assert.equal(s.kind525,'all')
     assert.deepEqual([s.count,s.downloadBytes,s.uploadBytes,s.statuses.active,s.nodes.A,s.nodes.B],[14,920,252,3,10,4])
   }else {
     const expected={'other tunnel':/分组标识冲突/,'missing bytes':/字段缺失/,'source ignored':/分组来源重叠/,'low budget':/读取超时/}
     await assert.rejects(promise,expected[variant])
   }
   assert.equal(calls.length,variant==='low budget'?1:3)
 }
 console.log('PASS maintenance timeout fallback, shared cutoff, tunnel and source isolation, time budget')
}

// Synthetic fixtures only. The full tunnel counter must survive a display change.
{
 vault.clear()
 const data={scope:0,id:42,at:now,total:200,down:170,up:30,rows:[
  {name:'DIRECT',down:100,up:10},{name:'DIRECT-02',down:70,up:20}],directCount:1,partial:false,drift:false}
 put('nodeBoard510v5.0',data)
 assert.equal(api.includeDirectV53(),false)
 const b=api.savedBoard(0)
 assert.deepEqual([b.total,b.down,b.up,b.rows.length,b.rows[0].name],[90,70,20,1,'DIRECT-02'])
 assert(api.setDirectV53(true))
 assert.equal(api.savedBoard(0).total,200)
 assert(api.setDirectV53(false))
 put('nodeBoard510v5.0',{...data,partial:true})
 assert(api.savedBoard(0).unverifiedDirect)
 const subtotal=api.savedBoard(0)
 const bar=x=>api.flowLayout(x,331,267,true,true).distribution
 assert(subtotal.partial)
 assert.equal(bar(subtotal).length,1)
 assert.equal(bar(subtotal)[0],1)
 assert.equal(bar({...subtotal,up:subtotal.up+1,down:subtotal.down-1}).length,0)
 assert.equal(api.flowLayout(subtotal,331,267,true,false).distribution.length,0)
 console.log('PASS verified subtotal with pending tunnel totals')
 console.log('PASS direct exclusion, display switch and uncertain totals')
}

// A scope has one pending cutoff across slots. Exercise the real collector
// with synthetic rows and an explicit clock. No network or device is used.
{
 const savedNow=now
 const sample=()=>({neId:17,count:10,downloadBytes:90,uploadBytes:10,
  nodes:{Alpha:6,Beta:4},at510:now-1000,kind525:'all',epoch525:api.epoch525()})
 const group={neId:17,count:10,groupBy:'node',groupCount:2,returnedCount:2,items:[
  {key:'Alpha',count:6,downloadBytes:60,uploadBytes:5},
  {key:'Beta',count:4,downloadBytes:30,uploadBytes:5}]}
 for(const scope of [0,1,2]){
  vault.clear()
  now=new Date(2026,0,2,11).getTime()
  api.chooseScope(scope)
  const tunnel=now-60*minute, oldAt=now-21*minute, since=now
  const key='manual451.board814.'+scope
  const aged={scope,at:oldAt,id:17,from:api.rangeFrom(scope,oldAt),rows:[{name:'Alpha',down:4,up:1}],
   down:4,up:1,total:5,kind525:'all',epoch525:api.epoch525(),partial:false,drift:false}
  put('nodeBoard510v5.'+scope,aged)
  const first=sample(),q1=api.boardNeed814(first,scope,tunnel)
  assert.equal(q1.since,since)
  assert.equal(api.repairBoard814(first,q1,'竖屏',now+420),undefined)
  now+=minute
  const current=sample(),q2=api.boardNeed814(current,scope,tunnel)
  assert.equal(q2.since,since)
  assert.equal(q2.target,current.at510)
  assert.equal(api.boardNeed814(first,scope,tunnel),null)
  const calls=[]
  read=async(kind,args,_,end)=>{
   calls.push({kind,args,end})
   return kind==='loon_request_top'?group:current
  }
  const job=api.repairBoard814(current,q2,'竖屏',now+3900)
  try{await job.work}finally{job.close()}
  assert.deepEqual(calls.map(c=>c.kind),scope?['loon_request_stats','loon_request_top']:['loon_request_top'])
  for(const call of calls){
   assert(call.end<=now+1200)
   assert.equal(Date.parse(call.args.until),current.at510)
   if(scope)assert.equal(Date.parse(call.args.since),api.rangeFrom(scope,current.at510))
  }
  assert.equal(api.savedBoard(scope).at,current.at510)
  assert.equal(api.savedBoard(scope).rows.length,2)
  assert.equal(api.get(key).phase,'verify')
  assert.equal(api.get('boardLease526.'+scope),null)
  assert.equal(api.boardNeed814(current,scope,tunnel),null)
 }
 console.log('PASS shared ranking cutoffs, three scopes, bounded grouping and provisional totals')
 vault.clear()
 const current=sample(),tunnel=now-60*minute
 const q=api.boardNeed814(current,0,tunnel)
 let finish
 read=async()=>new Promise(resolve=>{finish=resolve})
 const job=api.repairBoard814(current,q,'竖屏',now+780)
 assert.equal(typeof finish,'function')
 job.close()
 finish(group)
 await job.work
 assert.equal(api.savedBoard(0),undefined)
 assert.equal(api.get('manual451.board814.0').target,current.at510)
 assert.equal(api.get('boardLease526.0'),null)
 vault.clear()
 now=savedNow
 console.log('PASS closed ranking window blocks late writes without losing the pending cutoff')
}

// A short maintenance window gets a single eligible service, never a
// widget-side retry. Both the initial and final route have to match.
{
 const run=async(room,{owner=true,changed=false,ip=true,dns=true,slow=false,turn='media',state='可达',age=0,repeat=false,tail=false,continuePair=false}={})=>{
  const vault=new Map(),jobs=[],probes=[]
  let exits=0
  const tunnel=now-180*minute
  const env=runInNewContext(code+'\n;({toggleMaintenance,commit,update,get,memo,maintenanceState523})',{
   Date:Clock,vault,targets:Array(13).fill('test'),sources:[['test','sample.test','/']],indices:i=>i===0?[0,12]:[i],
   setTimeout,clearTimeout,policies:async()=>[],read:async()=>({activeProfile:'test',flowMode:'rule',startedAt:tunnel}),
   ipSample:async()=>{exits++;return {tag:'same',ip:{code:'XX'},host:'sample.test'}},
   success:()=>true,probe:async (i,auto,follow,extra,end,zone,phase)=>{
    probes.push(i)
    if(i===0){
     if(phase?.first){assert(continuePair);return {state:'可达'}}
     assert(phase&&!phase.first)
     phase.pending={state:'可达',cc:'',origin:'',reason:'page',status:200,wait:0}
    }
    return {state,retry:state==='限流'?3600000:0}
   }
  })
  env.toggleMaintenance()
  const ctx={...c,tunnel,paths:Array(15).fill('DIRECT'),match:async links=>links.map(()=>changed?'Other':'DIRECT')}
  if(ip)env.commit(ctx,'ip',{ip:{code:'XX'},host:'sample.test',tag:'same'},false)
  if(ip&&age)env.memo('ip',{...env.get('ip'),when:now-age,next:now-age+60*minute})
  if(dns)env.commit(ctx,'dns',{},false)
  env.memo('turn520',turn)
  for(let i=1;i<12;i++)if(tail?i!==6&&i!==7:![1,6,7,8].includes(i)||slow&&(i===1||i===8))env.commit(ctx,'site'+i,{state:'可达'},false)
  if(tail){
   env.commit(ctx,'site0',{state:'可达'},false)
   env.memo('skip518.batch',{6:{at:now-minute,note:'组件预算不足'}})
  }
  const aux={available:room+800,routeMs:0}
  await env.update(ctx,'auto',true,()=>{},now+room+800,ids=>jobs.push(...ids),false,owner?'维护':'竖屏',undefined,()=>true,owner?aux:undefined)
  assert.deepEqual(jobs,probes)
  if(continuePair){
   assert.deepEqual(jobs,[0])
   assert.equal(aux.written,0)
   const previous=now
   try{
    now+=6*minute
    env.memo('turn520','media')
    const next={available:3400}
    await env.update(ctx,'auto',true,()=>{},now+3400,ids=>jobs.push(...ids),true,'维护',undefined,()=>true,next)
    assert.deepEqual(jobs.slice(1).filter(i=>i<6),[0])
    assert.equal(env.get('site0').state,'可达')
    assert.match(next.queue050,/可续测 1/)
   }finally{now=previous}
  }
  env.memo('external527',{at:now,source:'外部维护',note:'测试',aux8310:aux})
  const next={available:room+800}
  if(repeat){
    assert.equal(exits,0)
    assert.equal(env.get('ip').when,now-age)
    await env.update(ctx,'auto',true,()=>{},now+room+800,ids=>jobs.push(...ids),true,'维护',undefined,()=>true,next)
  }
  return {jobs,sample:env.get('site'+jobs[0]),note:env.maintenanceState523(),aux,next,exits}
 }
 await run(900,{slow:true,continuePair:true})
 assert.deepEqual((await run(1325,{tail:true})).jobs,[6])
 assert.deepEqual((await run(900,{tail:true})).jobs,[])
 console.log('PASS 050 staged pair across windows and deferred AI in idle slot')
 for(const room of [800,900,999]){
  const a=await run(room),b=await run(room,{turn:'ai'})
  assert.deepEqual(a.jobs,[1])
  assert.deepEqual(b.jobs,[8])
  assert(a.sample.ok&&b.sample.ok&&a.aux.reserve===800&&a.aux.sent===1)
  assert.match(a.note,/复核预留 800 ms[\s\S]+名额 1 · 派发 1 · 短窗单项/)
 }
 assert.deepEqual((await run(799)).jobs,[])
 assert.deepEqual((await run(799,{ip:false})).jobs,[])
 for(const room of [800,900,1199]){
   const cold=await run(room,{ip:false})
   assert.deepEqual(cold.jobs,[1])
   assert.equal(cold.aux.written,1)
   assert.equal(cold.exits,0)
 }
 assert.deepEqual((await run(900,{ip:false,owner:false})).jobs,[])
 for(const opt of [{owner:false},{dns:false}])assert.deepEqual((await run(900,opt)).jobs,[])
 assert.equal((await run(900,{changed:true})).sample,null)
 assert.equal((await run(900,{state:'超时'})).sample,null)
 assert.equal((await run(900,{state:'限流'})).sample.state,'限流')
 console.log('PASS short external service window, two lanes, route verification, cooldown and widget isolation')
 for(const room of [800,999,1000,1200,1325,1549]){
  const {jobs,aux,sample,exits,note,next}=await run(room,{age:62*minute,repeat:true})
  assert.deepEqual(jobs,room<1200?[1,8]:[1])
  assert.equal(aux.decision,room)
  assert.equal(aux.reserve,800)
  assert.equal(aux.sent,1)
  assert.equal(aux.written,1)
  assert(sample.ok&&aux.ipDue)
  assert.equal(next.sent,Number(room<1200))
  if(room<1200)assert.equal(aux.reason,'全查窗口不足，单项补测')
  else assert.match(note,/平台单项轮转/)
  assert.equal(exits,Number(room>=1200))
 }
 // Only Netflix and the two long AI pages remain. The first leg of
 // Netflix now fits; it must not count as an available service.
 for(const [room,age] of [[900,0],[1325,62*minute]]){
  const pending=await run(room,{age,slow:true})
  assert.deepEqual(pending.jobs,[0])
  assert.equal(pending.aux.written,0)
  assert.equal(pending.sample,null)
  assert.match(pending.aux.detail,/首样本已复核/)
 }
 for(const opt of [{age:91*minute},{age:62*minute,owner:false}]){
  assert.deepEqual((await run(1325,opt)).jobs,[])
 }
 assert.equal((await run(1325,{age:62*minute,changed:true})).sample,null)
 assert.equal((await run(1325,{age:62*minute,state:'超时'})).sample,null)
 assert.equal((await run(1325,{age:62*minute,turn:'ai'})).jobs[0],8)
 assert.equal((await run(1550,{age:62*minute})).exits,1)
 console.log('PASS a single external turn per eligible exit, renewal priority, actual slots and writes')
}


// A live tunnel may outlast its last complete statistics. Historical values
// cannot satisfy current work or move an accepted ranking backwards.
{
 const {memo,get,history812,historicalBoard8311:historyBoard}=api
 const stamp=now-35*minute,tunnel=now-180*minute
 const st={startedAt:tunnel,flowMode:'rule',activeProfile:'example'},scope=api.scopeKey(st)
 const rows=[{name:'group',selected:'A'}],mm={usedBytes:1}
 const stats={at510:stamp,neId:3,kind525:'all',epoch525:'initial',count:500,downloadBytes:200,uploadBytes:50}
 const normal={at:stamp,from:0,id:3,kind525:'all',epoch525:'initial',scope:0,down:20,up:10,total:30,rows:[{name:'A',down:20,up:10}]}
 const state=(mode='timeout')=>{
   vault.clear()
   const t=now,times={st:t,rows:t,...(mode==='no-memory'?{}:{mm:t})}
   memo('basic451',{st,rows,mm,stats,when:stamp+5,started:stamp})
   for(const [k,value] of Object.entries({st,rows,stats}))memo('part520.'+k,{at:k==='stats'?stamp:t,tunnel,scope,value})
   const sample816={at:t,epoch:'initial',tunnel,scope,chain:'单查',outcome:'读取超时'}
   if(mode==='busy')Object.assign(sample816,{busy818:'统计占用',chain:'',outcome:'统计查询占用'})
   if(mode==='schema')sample816.outcome='字段缺失'
   memo('partial520',{version,at:t,times,sample816,statsOnly:mode==='timeout'})
   memo('nodeBoard510v5.0',normal)
   return {started:t,st,rows,times,mm:times.mm?mm:null,complete:false,when:0}
 }
 for(const mode of ['timeout','busy','no-memory']){
   const b=state(mode),old=history812(b)
   assert.equal(old.count,500)
   assert.equal(api.selectBoard816(0,b).board,undefined)
   assert.equal(historyBoard(0,b,old.reference).at,stamp)
   assert.equal(historyBoard(1,b,old.reference),undefined)
   assert.equal(get('nodeBoard510v818.0.0'),null)
   assert.equal(get('basic451').started,stamp)
   assert.equal(b.stats,undefined)
 }
 const schema=state('schema')
 assert.equal(history812(schema),undefined)
 assert.equal(historyBoard(0,schema).at,stamp)
 assert.equal(historyBoard(1,schema),undefined)
 const switched=state()
 switched.rows=[{name:'group',selected:'B'}]
 memo('part520.rows',{at:now,tunnel,scope,value:switched.rows})
 assert.equal(history812(switched).count,500)
 assert.equal(historyBoard(0,switched).at,stamp)
 const b=state(),reference=history812(b).reference
 for(const bad of [{id:7},{from:1},{epoch525:'changed'},{at:stamp+1},{kind525:'regular'},{rawDown:300},{total:123}]){
   memo('nodeBoard510v5.0',{...normal,...bad})
   assert.equal(historyBoard(0,b,reference),undefined)
 }
 memo('nodeBoard510v5.0',{...normal,at:stamp+5})
 api.selectBoard816(0,{st,stats:{...stats,at510:stamp+5}})
 memo('nodeBoard510v5.0',normal)
 assert.equal(historyBoard(0,b,reference),undefined)
 assert.equal(history812({...b,rows:[{name:'group',selected:'B'}]}),undefined)
 assert.equal(history812({...b,st:{...st,startedAt:tunnel+1}}),undefined)
 memo('access521',{at:now,disabled:true})
 assert.equal(history812(b),undefined)
 assert.equal(historyBoard(0,b,reference),undefined)
 vault.clear()
 console.log('PASS display-only history, identity, revocation, fresh parts and ranking floor')
}

// Display options have a separate persistence key and never need a network mock.
{
 const appearance=readFileSync(new URL('./appearance.ts',import.meta.url),'utf8')
 const source=stripTypeScriptTypes(appearance.replace(/^import .*$/gm,'').replace(/^export /gm,''))
 const settings=new Map()
 const a=runInNewContext(source+'\n;({backgroundName060,mix,luminance,swatchInk39,palette056,glacier38,default35,swatches35,readTheme35,saveTheme35,appearance35,picked35,canvas35,environment35,modeInk35})',{
   get:key=>settings.get(key),
   memo:(key,value)=>{settings.set(key,{...value});return true}
 })
 // Keep an independent per-channel reference for the packed RGB path.
 const referenceMix=(base,target,t)=>'#'+[1,3,5].map(i=>{
   const x=parseInt(base.slice(i,i+2),16),y=parseInt(target.slice(i,i+2),16)
   return Math.round(x+(y-x)*t).toString(16).padStart(2,'0')
 }).join('').toUpperCase()
 const referenceLuma=color=>{
   const [r,g,b]=[1,3,5].map(i=>parseInt(color.slice(i,i+2),16))
     .map(x=>x<=10?x/3294.6:((x/255+.055)/1.055)**2.4)
   return .2126*r+.7152*g+.0722*b
 }
 for(let i=0;i<256;i++){
   const color='#'+i.toString(16).padStart(2,'0').repeat(3).toUpperCase()
   assert.equal(a.luminance(color),referenceLuma(color))
   for(const amount of [0,.045,.12,.16,.5,1])
     assert.equal(a.mix(color,'#F6018D',amount),referenceMix(color,'#F6018D',amount))
   let light=color,dark=color
   for(let n=0;n<12&&referenceLuma(light)>.112;n++)light=referenceMix(light,'#120E1C',.12)
   for(let n=0;n<12&&referenceLuma(dark)<.365;n++)dark=referenceMix(dark,'#FFFFFF',.16)
   assert.equal(a.modeInk35(color).light,light)
   assert.equal(a.modeInk35(color).dark,dark)
 }
 console.log('PASS 057 RGB rounding, transfer function and ink thresholds across 256 levels')
 const defaults=a.readTheme35()
 assert.equal(a.swatches35.length,8)
 const contrast=(x,y)=>{
   const [lo,hi]=[x,y].map(a.luminance).sort((u,v)=>u-v)
   return (hi+.05)/(lo+.05)
 }
 for(const [name,widget] of a.swatches35){
   const theme={...defaults,widget},colors=a.palette056(theme)
   assert(contrast(widget,a.swatchInk39(widget))>=4.5)
   for(const mode of ['light','dark']){
     assert.notEqual(colors.media[mode],colors.ai[mode])
     for(const surface of ['exit','metrics','card','media','ai','soft','chip']){
       for(const tone of ['ink','muted','green','amber','red','blue']){
         assert(contrast(colors[surface][mode],colors[tone][mode])>=4.5,[name,mode,surface,tone].join('/'))
       }
     }
     assert(contrast(colors.selected[mode],'#FFFFFF')>=4.5)
   }
 }
 const bases060=[...a.swatches35.map(x=>x[1]),'#FFFFFF','#000000','#EF569C','#FFFF00','#00FFFF','#FF0000','#00FF00','#0000FF']
 for(const widget of bases060)for(const widgetEnd of [...bases060,null]){
   const c=a.palette056({...defaults,widget,widgetEnd})
   for(const surface of ['metrics','exit','card','ai','media','soft','chip']){
     for(const tone of ['ink','muted','amber','green','blue','red'])for(const mode of ['light','dark']){
       assert(contrast(c[surface][mode],c[tone][mode])>=4.5,[widget,widgetEnd,surface,tone,mode].join('/'))
     }
   }
 }
 console.log('PASS 060 contrast floor across 22848 preset and custom surface/ink combinations')
 const bay={...defaults,widget:'#08776C'}
 assert.equal(a.swatches35[7][0],'暖瓷海湾')
 assert.equal(a.swatches35[7][1],bay.widget)
 const custom060={...bay,widgetEnd:'#EF569C'}
 assert.equal(a.backgroundName060(custom060),'自定义渐变')
 assert.equal(a.backgroundName060(custom060,true),'跟随小组件')
 assert.equal(a.backgroundName060({...custom060,linked:false,page:'#ABCDEE',pageEnd:null},true),'自定义纯色')
 assert.equal(a.backgroundName060({...custom060,linked:false,pageEnd:'#EF569C'},true),'自定义渐变')
 for(const [name,widget] of a.swatches35)assert.equal(a.backgroundName060({...defaults,widget}),name)
 const linked060=a.palette056(custom060)
 assert.deepEqual(linked060,a.palette056(custom060,true))
 assert.deepEqual(linked060,a.palette056({...defaults,linked:false,page:custom060.widget,pageEnd:custom060.widgetEnd},true))
 assert.equal(linked060.metrics.dark,a.mix('#101421',a.mix('#08776C','#EF569C',.14),.19))
 assert.equal(linked060.metrics.light,a.mix('#FFFFFF',a.mix('#08776C','#EF569C',.5),.14))
 assert.notDeepEqual(linked060.metrics,a.palette056(bay).metrics)
 console.log('PASS 060 preset, solid, linked and custom gradient titles, teal/pink night surfaces')
 assert(a.saveTheme35(bay))
 assert.deepEqual(a.palette056(a.appearance35(true)),a.palette056(bay,true))
 assert.deepEqual(a.canvas35(bay),a.canvas35({...defaults,linked:false,page:bay.widget},true))
 for(const scheme of ['light','dark']){
   assert.deepEqual(a.canvas35({...bay,scheme}),a.canvas35(bay)[scheme])
   assert.notDeepEqual(a.canvas35({...bay,widgetEnd:'#123456'})[scheme],a.canvas35(bay)[scheme])
 }
 assert(a.saveTheme35(defaults))
 console.log('PASS 057 eight palettes, 672 surface contrast pairs, preset persistence and custom gradients')
 assert.equal(a.palette056(defaults),a.glacier38)
 const grape={...defaults,widget:'#8652EE'}
 const tinted=a.palette056(grape)
 for(const k of ['exit','card','metrics','media','ai','soft','chip','selected']){
   for(const scheme of ['light','dark'])assert.notEqual(tinted[k][scheme],a.glacier38[k][scheme])
 }
 assert.deepEqual(a.palette056(grape,true),tinted)
 assert.notDeepEqual(a.palette056({...grape,linked:false},true),tinted)
 assert.equal(a.appearance35().widget,defaults.widget)
 assert(a.saveTheme35(grape))
 assert.equal(a.appearance35(true).widget,grape.widget)
 settings.clear()
 assert.equal(a.appearance35(true).widget,defaults.widget)
 console.log('PASS 056 widget surfaces, linked and independent previews, save and reload')
 assert.equal(defaults.widget,'#5964CC')
 for(const k of ['light','dark'])assert.equal(a.canvas35(defaults)[k].colors.length,3)
 assert.equal(defaults.scheme,'auto')
 assert.equal(defaults.linked,true)
 assert.equal(a.environment35(defaults),undefined)
 assert.equal(a.picked35('#ABC'),'#AABBCC')
 assert.equal(a.picked35('rgba(21, 41, 231, 1)'),'#1529E7')
 assert.equal(a.picked35('hsl(120, 50%, 40%)'),'#339933')
 assert.equal(a.picked35('rgb(300,0,0)'),undefined)
 assert.equal(a.picked35('constructor'),undefined)
 const custom={...defaults,widget:'#000000',widgetEnd:'#FFFFFF',page:'#00FF00',pageEnd:'#FF00FF'}
 for(const compact of [false,true]){
   const paints=a.canvas35(custom,false,compact)
   for(const scheme of ['light','dark']){
     const forced={...custom,scheme}
     assert.equal(a.environment35(forced).colorScheme,scheme)
     assert.deepEqual(a.canvas35(forced,false,compact),paints[scheme])
   }
 }
 assert.deepEqual(a.canvas35(custom),a.canvas35(custom,true))
 const own={...custom,linked:false}
 assert.notDeepEqual(a.canvas35(own),a.canvas35(own,true))
 assert(a.saveTheme35(own))
 assert.equal(settings.size,1)
 assert.equal(a.appearance35().pageEnd,'#FF00FF')
 assert.notEqual(a.modeInk35('#FFFFFF').light,'#FFFFFF')
 assert.notEqual(a.modeInk35('#000000').dark,'#000000')
 settings.set('manual451.appearance35',{scheme:'bad',widget:123,pageEnd:'invalid'})
 assert.deepEqual(a.readTheme35(),defaults)
 console.log('PASS theme presets, color parsing, page independence and adaptive widget backgrounds')
}

// Build 050. Keep these checks in the public offline runner, outside the app bundle.
{
 const widget=readFileSync('widget.tsx','utf8'),radar=readFileSync('radar.tsx','utf8')
 const cell=widget.slice(widget.indexOf('const site=(i:number)'),widget.indexOf('const risk=ip?'))
 assert.match(cell,/content:'\\u2003'\+detail,font:narrow\?8\.5:9/)
 assert.match(widget,/content:clock\(board\?\.at\),font:9/)
 assert.match(widget,/content:captionNote\?[^\n]+font:9/)
 assert.match(widget,/Math\.round\(inner\*\.60\)/)
 assert.equal((cell.match(/<Text\b/g)||[]).length,1)
 const section=runInNewContext(stripTypeScriptTypes(radar.slice(radar.indexOf('export const failedService830'),radar.indexOf('export function cityLabel')).replaceAll('export ',''))+';sectionStatus')
 const states=['待补测','可达','新会话','已过期','换线待测','待复核','待登录','待登录','验证','排队中','待测','超时']
 assert.equal(section(states,[],0).done,1)
 assert.equal(section(states,[],6).failed,1)
 assert.equal(section(states,states.map((_,i)=>i===11),6).done,3)
 console.log('PASS 050 explicit per-run fonts, one Text per service, six-item counters and map split')
}
{
 const env=runInNewContext(code+'\n;({nextProvider050,visibleExit845,compatibleLocation050,location845,reserveExit835,get,memo,setLightStandard823})',{Date:Clock,vault:new Map(),sources:[],targets:[]})
 const pool=['a','b','c','d','e']
 const arr=[]
 for(let i=0;i<6;i++)arr.push(env.nextProvider050(pool,()=>true,'a',arr.at(-1)))
 assert.deepEqual(arr,[...pool,'a'])
 assert.equal(env.nextProvider050(pool,h=>h==='d','a','b'),'d')
 assert.equal(env.nextProvider050(pool,()=>false,'a','d'),'')
 console.log('PASS 050 all five fallback providers rotate, disabled sources stay excluded')
 const ip={code:'HK',city:'HK Central',asn:'AS1',score:100,risk:'低风险'}
 assert(env.compatibleLocation050(ip,{code:'HK',city:'HK'}))
 for(const conflict of [{code:'SG'},{code:'HK',city:'HK East'},{code:'HK',asn:'AS2'}])assert(!env.compatibleLocation050(ip,conflict))
 const record={when:now-150*minute,ip,host:'sample.test',tag:'same',ok:true,checked:now-minute}
 assert(env.visibleExit845(record))
 assert.equal(env.location845(record).score,null)
 for(const invalid of [{changed:true},{stale:true},{checked:now-31*minute},{when:now-361*minute},{checkAttempt:now}])assert(!env.visibleExit845({...record,...invalid}))
 const st={activeProfile:'test',flowMode:'rule',startedAt:now-4*3600000}
 env.setLightStandard823(2)
 env.memo('ip',{when:now-6*minute,next:now-minute,ok:false})
 env.memo('manual451.ip538',{at:now-6*minute-1,ms:10,tunnel:st.startedAt,scope846:JSON.stringify(['test','rule']),state:'查询失败'})
 assert.equal(env.reserveExit835(st,now+3400,'维护',[],true),false)
 assert.equal(env.get('manual451.exitWindow835').shared835,true)
 env.memo('batch526',{at:now,tunnel:st.startedAt})
 assert.equal(env.reserveExit835(st,now+3400,'维护',[],true),false)
 const before=now
 try{
  now+=11*minute
  assert.equal(env.reserveExit835(st,now+3400,'维护',[],true),true)
 }finally{now=before}
 console.log('PASS 050 missing city, conflicting ASN, history revocation, failure yields then renewal')
}

// Build 051. Exercise the real probe loop, including the original deadline.
{
 const saved=now
 try{
  let delay=900, hits=0
  const {probe}=runInNewContext(probeCode+'\n;({probe})',{
   Date:Clock,Signal811:{timeout:()=>({aborted:false})},
   request:async url=>{
    hits++;now+=delay
    return {status:200,headers:{get:()=>''},text:async()=> 'Netflix '+url.slice(-8)+' "@type":"Movie" "metaData":{"isIndexable":true,"isAvailable":true}'}
   }
  })
  const phase={adaptive:true}
  await probe(0,true,()=>false,false,now+1430,false,phase)
  assert.equal(hits,1)
  assert.equal(phase.pending.state,'解锁')
  const pair=await probe(0,true,()=>false,false,now+1430,false,{first:phase.pending})
  assert.equal(pair.attempted,2);assert.equal(hits,2)
  delay=245
  const quick={adaptive:true}
  assert.equal((await probe(0,true,()=>false,false,now+1430,false,quick)).attempted,2)
  assert(!quick.pending);assert.equal(hits,4)
  const interrupted={}
  const cutoffProbe=runInNewContext(probeCode+'\n;probe',{
    Date:Clock,Signal811:{timeout:()=>({aborted:true})},
    request:async url=>{
      if(url===targets051[12])throw Error('timeout')
      return {status:200,headers:{get:()=>''},text:async()=> 'Netflix '+url.slice(-8)+' "@type":"Movie" "metaData":{"isIndexable":true,"isAvailable":true}'}
    }
  })
  const targets051=runInNewContext(probeCode+'\n;targets',{Signal811:{}})
  await cutoffProbe(0,true,()=>false,false,now+1400,false,Object.assign(interrupted,{adaptive:true}))
  assert.equal(interrupted.pending.state,'解锁')
  await assert.rejects(cutoffProbe(0,true,()=>false,false,now+1400,false,{first:interrupted.pending}),/budget/)
  console.log('PASS 051 second leg interrupted, no renewal of an existing first sample')
  console.log('PASS 051 adaptive slow pair, verified continuation and fast pair')
 }finally{now=saved}
}
{
 const saved=now
 try{
  const tunnel=now-180*minute,vault=new Map()
  let exits=0,fail=true
  const env=runInNewContext(code+'\n;({toggleMaintenance,commit,update,get,memo,recovery051Summary})',{
   Date:Clock,vault,targets:Array(12).fill('test'),sources:[['test','sample.test','/']],indices:i=>[i],
   setTimeout,clearTimeout,policies:async()=>[],read:async()=>({activeProfile:'test',flowMode:'rule',startedAt:tunnel}),
   ipSample:async()=>{exits++;return {tag:'same',ip:{code:'XX'},host:'sample.test'}},
   success:()=>true,probe:async()=>{if(fail)throw Error('budget');return {state:'可达'}}
  })
  env.toggleMaintenance()
  const ctx={...c,tunnel,paths:Array(14).fill('DIRECT')}
  const refresh=()=>env.commit(ctx,'ip',{ip:{code:'XX'},host:'sample.test',tag:'same'},false)
  const lap=async(room=900)=>{
   const ids=[],aux={available:3400}
   env.commit(ctx,'dns',{},false)
   await env.update(ctx,'auto',true,()=>{},now+room+800,chosen=>ids.push(...chosen),true,'维护',undefined,()=>true,aux)
   assert.equal(aux.reserve,800)
   now+=305000
   return {ids,aux}
  }
  refresh()
  env.memo('ip',{...env.get('ip'),when:now-31*minute,next:now+29*minute})
  env.memo('turn520','ai')
  for(const i of [6,7])env.commit(ctx,'site'+i,{state:'待登录'},false)
  const a=await lap()
  assert(a.ids[0]<6);assert.equal(a.aux.exit,'轻查让位一次')
  assert.equal(exits,0);assert.equal(a.aux.written,0)
  const b=await lap()
  assert.equal(exits,1);assert.equal(b.ids.length,0)
  assert.match(env.recovery051Summary(tunnel),/流媒体 0\/1/)
  assert.equal(env.recovery051Summary(tunnel+1),'')
  console.log('PASS 051 zero media coverage, one light yield and mandatory next check')
  fail=false
  const d=await lap()
  assert(d.ids[0]>=6);assert.equal(d.aux.written,1)
  assert.match(env.recovery051Summary(tunnel),/AI 1\/1/)
  assert.match(env.recovery051Summary(tunnel),/响应不全 1/)
  console.log('PASS 051 no-write dispatch rotates, recovery counts actual evidence')
  now+=61*minute
  assert.equal(env.recovery051Summary(tunnel),'')
  refresh()
  env.commit(ctx,'site5',{state:'可达'},false)
  for(let i=8;i<12;i++)env.commit(ctx,'site'+i,{state:'可达'},false)
  for(let i=6;i<8;i++)env.memo('site'+i,null)
  env.memo('turn520','ai')
  env.memo('skip518.batch',{6:{at:now-minute,note:'预算不足'}})
  const e=await lap(1325)
  assert.deepEqual(e.ids,[6])
  assert.equal(e.aux.written,1)
  console.log('PASS 051 overdue AI gets its own single slot with media still queued')
  for(let i=0;i<12;i++)env.memo('site'+i,null)
  const multi=await lap(1850)
  assert.equal(multi.ids.length,2)
  assert.equal(multi.aux.detail,undefined)
  assert.equal(multi.aux.written,2)
  assert.match(multi.aux.queue050,/有效 2 · 首样本 0/)
  console.log('PASS 051 multi-lane diagnostics never report a stale single pending item')
 }finally{now=saved}
}

// 052: a real pre-admitted widget pass, never a synthetic maintenance call.
{
 const saved=now
 try{
  async function trial052({age=61,size='竖屏',room=900,enabled=true,flip=false,cold=false,period=15,blocked=false,ipAge=0,noDNS=false}={}){
   const tunnel=now-180*minute,vault=new Map(),ids=[]
   const env=runInNewContext(code+'\n;({commit,update,get,memo,recovery051Summary,maintenanceState523})',{
    Date:Clock,vault,targets:Array(12).fill('test'),sources:[['test','sample.test','/']],indices:i=>[i],
    setTimeout,clearTimeout,policies:async()=>[],read:async()=>({activeProfile:'test',flowMode:'rule',startedAt:tunnel}),
    success:()=>true,probe:async()=>({state:'可达'})
   })
   const ctx={...c,tunnel,paths:Array(14).fill('DIRECT'),match:async links=>links.map(()=>flip?'Other':'DIRECT')}
   const at=now-age*minute
   env.memo('allow518',enabled);env.memo('period523',period);env.memo('trigger527',{at})
   if(blocked)env.memo('batch526',{tunnel,at:now-120000})
   if(!cold)env.commit(ctx,'ip',{ip:{code:'XX'},host:'sample.test',tag:'same'},false)
   if(ipAge)env.memo('ip',{...env.get('ip'),when:now-ipAge*minute,next:now+(60-ipAge)*minute,checkAfter:now+(30-ipAge)*minute})
   if(!noDNS)env.commit(ctx,'dns',{},false)
   env.memo('turn520','ai')
   for(const i of [6,7])env.commit(ctx,'site'+i,{state:'待登录'},false)
   const lap=async()=>env.update(ctx,'auto',true,()=>{},now+room+800,chosen=>ids.push(...chosen),true,size)
   await lap()
   assert.equal(env.get('trigger527').at,at)
   assert(!env.get('external527'))
   return {ids,env,tunnel,lap}
  }
  for(const opts of [{enabled:false},{age:29},{age:59,period:30},{age:-1},{blocked:true},{room:799},{size:'中'},{size:'小'}])
    assert.deepEqual((await trial052(opts)).ids,[],JSON.stringify(opts))
  console.log('PASS 052 maintenance opt-in, period, clock, shared cooldown, dimensions and 799ms floor')
  for(const size of ['竖屏','大']){
   const {ids,env,tunnel,lap}=await trial052({size})
   assert(ids.length===1&&ids[0]<6)
   assert.match(env.recovery051Summary(tunnel),/桌面补测/)
   assert.match(env.recovery051Summary(tunnel),/流媒体 1\/1/)
   now+=305000;await lap()
   assert(ids.length===2&&ids[1]>=6)
   env.memo('trigger527',{at:now})
   now+=305000;await lap()
   assert.equal(ids.length,2)
  }
  console.log('PASS 052 media-first recovery, AI rotation and return to normal after external heartbeat')
  for(const age of [30,60,90]){
   const {ids,env,tunnel,lap}=await trial052({age})
   for(let i=1;i<6;i++){now+=305000;await lap()}
   assert.deepEqual(ids.map(i=>i<6),[true,false,true,false,true,false])
   assert.equal(new Set(ids).size,6)
   assert.match(env.recovery051Summary(tunnel),/流媒体 3\/3，AI 3\/3/)
   assert(!env.get('external527'))
  }
  console.log('PASS 052 six distinct writes across 30, 60 and 90 minute gaps')
  const changed=await trial052({flip:true})
  assert.equal(changed.ids.length,1)
  assert(!changed.env.get('site'+changed.ids[0]))
  assert.match(changed.env.recovery051Summary(changed.tunnel),/流媒体 0\/1/)
  console.log('PASS 052 changed route invalidates a widget result')
  assert.equal((await trial052({ipAge:31})).ids.length,0)
  assert.equal((await trial052({noDNS:true})).ids.length,0)
  assert.equal((await trial052({age:30,ipAge:72})).ids.length,1)
  console.log('PASS 052 due DNS and light check take precedence, full check below floor can use idle slot')
  const cold=await trial052({cold:true})
  assert.equal(cold.ids.length,1)
  assert(!cold.env.get('ip'))
  console.log('PASS 052 idle cold slot does not manufacture an IP result')
  const src=readFileSync('exit.ts','utf8')
  const run=stripTypeScriptTypes(src.slice(src.indexOf('export async function simulated'),src.indexOf('export function estimate')).replace('export ',''))
  const widths=[],urls=Array.from({length:21},(_,i)=>'https://h'+(i<15?i%12:i)+'.test/'+i)
  const match=runInNewContext(run+'\n;simulated',{read:async(k,{requests})=>{
   widths.push(requests.length)
   return {results:requests.map(x=>({host:x.host,policy:x.url})).reverse()}
  }})
  assert.deepEqual(Array.from(await match(urls,[],'rule')),urls)
  assert.deepEqual(widths,[12,9])
  console.log('PASS 052 two route batches, reordered replies and distinct same-host paths')
 }finally{now=saved}
}

// 053: exercise upgrade migration with real storage functions and isolated keys.
{
 const db=new Map()
 const x=runInNewContext(code+'\n;({packWake,unpackWake,put,get,wakeKey,beginFrame740,prependWake740,patchWake750,peer521,scopeKey})',{vault:db,Date:Clock,sources:[],targets:[]})
 const row=(v,i)=>({version:v,at:now-i*minute,tag:(now-i*minute)+'-abc123xyz',targetAt:now+(5-i)*minute,returned:true,maintenance570:true})
 for(const v of ['8.3.0','8.3.26','8.4.0','8.4.1','8.4.2',version]){
  const w={...row(v,1),returned:false,before812:true,stat812:now-2*minute}
  const packed=x.packWake(w,now)
  assert(Array.isArray(packed))
  const restored=x.unpackWake(packed,version,now)
  for(const k of Object.keys(w))assert.equal(restored[k],w[k])
 }
 for(const v of ['8.3.27','8.4.999','8.5.0','8.4.01','8.4.0-beta','8.3.2\n',null,123]){
  const w=row(v,1);assert.equal(x.packWake(w,now),w)
 }
 const future={...row('8.4.1',1),extraKey:'retain'}
 assert.equal(x.packWake(future,now),future)
 console.log('PASS 053 historical wake round trip, unknown format and future versions preserved')
 const key='wake500竖屏',slot=x.wakeKey(key)
 const log=Array.from({length:118},(_,i)=>row(['8.3.26','8.4.0','8.4.1'][i%3],i+2))
 x.put(key,log)
 const finish=x.beginFrame740(),a=row(version,1),b={...row(version,0),returned:false}
 x.prependWake740(key,a);x.prependWake740(key,b)
 assert.equal(x.get(key).length,120)
 assert(x.patchWake750(slot,b.tag,{returned:true}))
 assert.equal(x.get(key)[0].returned,true)
 assert.equal(x.get(key)[119].version,log[117].version)
 x.prependWake740(key,b);x.put(key,[a])
 assert.equal(x.patchWake750(slot,b.tag,{returned:true}),false)
 assert.equal(x.get(key)[0].tag,a.tag)
 finish()
 console.log('PASS 053 mixed log restores fast receipt patch without overwriting a sibling')
 const at=now-minute,st={activeProfile:'a',flowMode:'rule',startedAt:now-10*minute}
 const seed=(v,t=at,tunnel=st.startedAt,scope=x.scopeKey(st))=>{
  x.put('partial520',{version:v,at:t,times:{st:t,rows:t}})
  x.put('part520.st',{at:t,value:st})
  x.put('part520.rows',{at:t,tunnel,scope,value:[]})
 }
 for(const v of ['6.1.0','8.2.3','8.3.26','8.4.0','8.4.1','8.4.2']){
  seed(v);assert(!x.peer521(null));assert.equal(x.peer521(null,true).started,at)
  assert(!x.peer521({started:at},true))
 }
 seed(version);assert(x.peer521(null))
 for(const v of ['6.0.0','8.0.8','8.0.13','8.3.27','8.4.999','8.5.0','8.4.1-rc']){seed(v);assert(!x.peer521(null,true))}
 console.log('PASS 053 card restoration only, historical exclusions and current peer isolation')
 seed('8.4.1',now-31*minute);assert(!x.peer521(null,true))
 seed('8.4.1',at,st.startedAt+1);assert(!x.peer521(null,true))
 seed('8.4.1',at,st.startedAt,'other');assert(!x.peer521(null,true))
 seed('8.4.1');x.put('reset523',now);assert(!x.peer521(null,true))
 console.log('PASS 053 rejects expired, mismatched tunnel, scope and reset samples')
}

// 054. Keep the exact maintenance heartbeat separate from platform evidence.
{
 const saved=now
 try{
  const tunnel=now-180*minute
  function make(pair=false){
   const vault=new Map(),ids=[]
   let fail=false,flip=false
   const x=runInNewContext(code+'\n;({recordTrigger054,route,pairKey,epoch525,debt054,largerTurn054,commit,update,get,memo,progress054Summary})',{
     Date:Clock,vault,targets:Array(13).fill('test'),sources:[['test','sample.test','/']],indices:i=>pair&&i===0?[0,12]:[i],
     setTimeout,clearTimeout,policies:async()=>[],read:async()=>({activeProfile:'test',flowMode:'rule',startedAt:tunnel}),
     success:()=>true,probe:async()=>{if(fail)throw Error('budget');return {state:'可达'}}
   })
   const ctx={...c,tunnel,paths:Array(14).fill('DIRECT'),match:async links=>links.map(()=>flip?'Other':'DIRECT')}
   const seed=()=>{x.commit(ctx,'ip',{ip:{code:'XX'},host:'sample.test',tag:'same'},false);x.commit(ctx,'dns',{},false)}
   x.memo('allow518',true);x.memo('period523',15)
   const beat=(note='5 分钟内去重')=>x.recordTrigger054(now,note)
   const mask=()=>x.debt054(tunnel,x.get('skip518.batch'))
   const lap=async(source='',room=900)=>{
    seed()
    const aux=source?{available:3400,source052:source}:undefined
    await x.update(ctx,'auto',true,()=>{},now+room+800,chosen=>ids.push(...chosen),true,source?'维护':'竖屏',undefined,()=>true,aux)
    return aux
   }
   return {x,mask,beat,lap,ids,seed,ctx,fail:v=>fail=v,flip:v=>flip=v}
  }
  {
   const {x,mask,beat,lap,ids}=make()
   beat('已进入维护')
   for(let j=0;j<5;j++){now+=5*minute;beat();assert.equal(mask(),0)}
   now+=5*minute;beat('上次重载失败，仅重试重载')
   assert.equal(mask(),3)
   for(let i=0;i<6;i++){beat();await lap();now+=305000}
   assert.deepEqual(ids.map(i=>i<6),[true,false,true,false,true,false])
   assert.equal(new Set(ids).size,6);assert.equal(mask(),3)
   assert.match(x.progress054Summary(tunnel),/桌面补测竖屏/)
   assert.equal(x.get('external527'),null)
   console.log('PASS 054 live duplicate/reload heartbeat cannot mask two lanes without external writes')
  }
  {
   const {x,mask,beat,lap,ids,fail}=make()
   beat();now+=31*minute;beat()
   fail(true);await lap('外部维护')
   assert.equal(mask(),3);assert.match(x.progress054Summary(tunnel),/预算/)
   now+=305000;fail(false);await lap('前台维护')
   assert.equal(mask(),3)
   now+=305000;await lap('外部维护')
   const lane=ids.at(-1)<6?1:2
   assert.equal(mask(),3-lane)
   now+=305000;await lap()
   assert.equal(ids.at(-1)<6?1:2,3-lane)
   assert.equal(mask(),3-lane)
   console.log('PASS 054 zero-write and foreground receipts do not reset external lane progress')
  }
  {
   const {x,mask,beat,lap,ids}=make()
   beat();now+=31*minute;beat()
   await lap('外部维护');now+=305000;await lap('外部维护')
   assert.equal(mask(),0);now+=305000;await lap();assert.equal(ids.length,2)
   x.memo('allow518',false);now+=60*minute;assert.equal(mask(),0)
   x.memo('allow518',true);x.memo('manual451.baseline538',{at:now});assert.equal(mask(),0)
   assert.equal(x.debt054(now+1,null),0)
   console.log('PASS 054 both lanes stop reclaiming after verified external progress; config reset and disabled guard')
  }
  {
   const {x,beat,mask,lap,flip}=make()
   beat();now+=31*minute;beat();flip(true)
   await lap('外部维护');assert.equal(mask(),3)
   assert(!x.get('skip518.batch').progress054.media.external)
   assert.equal(x.debt054(now-minute,x.get('skip518.batch')),0)
   x.memo('reset523',now);assert.equal(mask(),0)
   console.log('PASS 054 changed routes, tunnel replacement and reset never grant external success')
  }
  {
   const {x}=make()
   const miss={room:900,items:[{i:3,outcome:'预算'}]},ok={room:1300,items:[{i:8,outcome:'有效'}]}
   assert.equal(x.largerTurn054([miss,ok,miss],1300),true)
   assert.equal(x.largerTurn054([miss,ok,miss],900),undefined)
   assert.equal(x.largerTurn054([miss,miss,ok],1300),undefined)
   console.log('PASS 054 break alternating narrow-window starvation without chaining priority')
  }
  {
   const {x,beat,lap,ids,ctx,seed}=make(true)
   beat();now+=31*minute;beat();seed()
   const at=now-16*minute
   x.memo(x.pairKey(0),{at,version,epoch:x.epoch525(),tunnel,path:x.route(ctx,'site0'),selection:ctx.selection,exit:'same',
    first:{status:200,state:'可达',cc:'US',reason:'ok',origin:'',wait:0}})
   x.memo('turn520','ai')
   x.memo('skip518.batch',{runs051:[{version,tunnel,at,items:[{i:0,outcome:'首样本'}]}]})
   await lap()
   assert.equal(ids[0],0)
   now+=305000;await lap()
   assert(ids[1]>=6)
   console.log('PASS 054 expiring verified pair gets one continuation then yields to AI')
  }
  {
   const {x,beat,lap,ids}=make()
   beat();now+=31*minute;beat()
   await lap('',799);assert.equal(ids.length,0)
   assert.match(x.progress054Summary(tunnel),/窗口不足/)
   await lap('',900);assert.equal(ids.length,1)
   now+=2*minute;beat();await lap('',900);assert.equal(ids.length,1)
   console.log('PASS 054 recovery never bypasses budget or shared dispatch cooldown')
  }
  {
   const {x,beat,lap,ids}=make()
   beat();now+=31*minute;beat()
   const at=now-6*minute
   x.memo('cursor451',3)
   x.memo('skip518.batch',{media809:[{version,at,entries:[{i:3,state:'预算不足'}]}],
     runs051:[{version,at:at+1,tunnel,room:1250,items:[{i:8,outcome:'有效'}]},{version,at,tunnel,room:1250,items:[{i:3,outcome:'预算',ms:1130}]}]})
   await lap('外部维护',1100)
   assert(ids[0]<6&&ids[0]!==3)
   assert.match(x.get('skip518.batch')[3].note,/等待较长窗口/)
   console.log('PASS 054 slow site filter checks the site id after sorting, not its queue index')
  }
 }finally{now=saved}
}

// 055: real frame -> autoRefresh -> context -> update. Only the I/O and clock are simulated.
{
 const saved=now
 try{
 async function check055(size,room,change='',cold=false){
  const begin=now,tunnel=begin-120*minute,st={activeProfile:'test',flowMode:'rule',startedAt:tunnel,uptimeSeconds:7200}
  const trace={size,room,change,cold,dispatch:[],dns:0,ip:0},vault=new Map()
  let armed=false,route=false,plans=0
  // Advance due times only on the second exit plan (the dispatch fence).
  const env=runInNewContext(code+'\n;({frame,context,commit,memo,get,autoRefresh,debt054,maintenanceState523,recovery051Summary,configure:(f)=>{basic=f.basic;autoRefresh=f.auto;const plan=ipPlan580;ipPlan580=c=>{f.tick();return plan(c)}}})',{
   Date:Clock,vault,setTimeout,clearTimeout,targets:Array.from({length:12},(_,i)=>'test'+i),indices:i=>[i],
   sources:[['test','sample.test','/'],['test','other.test','/']],estimate:()=> '直连',success:()=>true,
   policies:async()=>[],simulated:async list=>{
    if(armed&&!route){route=true;now+=trace.before-room-800}
    return list.map(()=>'DIRECT')
   },
   read:async k=>{if(k==='loon_dns_query'){trace.dns++;return {answers:['ok']}}return st},
   ipSample:async()=>{trace.ip++;return {host:'sample.test',ip:{code:'HK'},tag:'same'}},
   probe:async i=>{trace.dispatch.push(i);now+=245;return {i,state:'可达'}}
  })
  const ctx=await env.context(st,[])
  ctx.saveRoutes()
  env.memo('allow518',true);env.memo('period523',15)
  env.memo('trigger527',{at:now,since054:now-36*minute,version054:version})
  env.commit(ctx,'dns',{},false)
  if(!cold)env.commit(ctx,'ip',{host:'sample.test',ip:{code:'HK'},tag:'same'},false)
  const run={size,version,tag:'test'+begin,begin,source:'常规'}
  env.memo('diag452'+size,run)
  env.configure({
   tick:()=>{
    if(!route||++plans!==2||!change)return
    trace.changed=true
    if(change==='dns'||change==='both')env.memo('dns',{...env.get('dns'),next:now})
    if(change==='ip'||change==='both')env.memo('ip',{...env.get('ip'),checkAfter:now})
    if(change==='shortDNS'||change==='expiredDNS'){env.memo('dns',{...env.get('dns'),next:now});now+=change==='shortDNS'?150:310}
    if(change==='priority')env.memo('manual451.priority',{until:now+1000})
    if(change==='lock')env.memo('lock',{tag:'another',until:now+1000})
    if(change==='reset')env.memo('reset523',++now)
    if(change==='paid')env.memo('trigger527',{at:now,since054:now,version054:version})
   },
   basic:async()=>{now+=(size==='大'?1800:650)+(change?550:0);return {st,rows:[],fresh:true,complete:true,reused:true,started:begin,when:begin,mm:{usedBytes:200},stats:{neId:77,at510:begin,count:1,nodes:{A:1},downloadBytes:42,uploadBytes:10}}},
   auto:(...args)=>{
    trace.minimal=args[4];trace.before=args[2]-now
    return env.autoRefresh(...args)
   }
  })
  armed=true
  await env.frame(run,true,size==='大'?undefined:()=>{})
  trace.elapsed=now-begin
  trace.good=trace.dispatch.filter(i=>env.get('site'+i)?.ok).length;trace.cool=!!env.get('batch526');trace.note=env.get('work451')?.note
  return {trace,env,tunnel}
 }

 const traces=[]
 for(const size of ['大','竖屏']){
  for(const cold of [false,true])for(const room of [799,800,900,999,1000,1199,1200,1549,1550]){
   const {trace:t}=await check055(size,room,'',cold)
   traces.push(t)
  }
  for(const change of ['dns','ip','both','paid','reset','priority','lock','shortDNS','expiredDNS']){
   const {trace:t}=await check055(size,900,change)
   traces.push(t)
  }
 }
 const {env,tunnel}=await check055('大',799)
 const summaries=[]
 for(const list of [[undefined],['','维护',undefined,'桌面补测大']]){
  env.memo('skip518.batch',{runs051:list.map(source=>({at:now,version,tunnel,source,written:0,items:[]}))})
  summaries.push(env.recovery051Summary(tunnel).split('\n')[1])
 }
 const resetCases=[]
 for(const kind of ['legacy','prior','current'])for(const age of [10,30,40]){
  const at=now-89*minute
  env.memo('trigger527',kind==='legacy'?{at}:{at,since054:at,version054:kind==='current'?version:'8.4.'+String(Number(version.split('.')[2])-1)})
  env.memo('reset523',now-age*minute)
  resetCases.push({kind,age,late:env.maintenanceState523().includes('超过两个周期'),mask:env.debt054(tunnel,null)})
 }
 // Assertions
 for(const t of traces){
  assert.equal(t.before,t.change?2450:3000)
  assert.equal(t.minimal,!!t.change)
  assert(t.elapsed<=(t.size==='大'?4800:3650))
  if(t.change){
   assert(t.changed)
   assert.equal(t.cool,false)
   assert.equal(t.good,0)
   assert.equal(t.dispatch.length,0)
   assert.equal(t.dns,['dns','both','shortDNS'].includes(t.change)?2:0)
   assert.equal(t.ip,['ip','both'].includes(t.change)?1:0)
  }else{
   const expected=Number(t.room>=800&&(!t.cold||t.room<1200||t.room>=1550))
   assert.equal(t.dispatch.length,expected,JSON.stringify(t))
   assert.equal(t.good,expected)
   assert.equal(t.ip,Number(t.cold&&t.room>=1200))
   assert.equal(t.dns,0)
  }
 }
 console.log('PASS 055 actual large and portrait frame, route compression, nine boundaries and full IP priority')
 console.log('PASS 055 withdrawn jobs preserve DNS A/AAAA and light lookup, no cooldown or stale ownership')
 assert.match(summaries[0],/^维护 1 批/)
 assert.match(summaries[1],/^维护 3 批 · 桌面补测大 1 批/)
 console.log('PASS 055 absent, empty and mixed source counts')
 for(const t of resetCases){
  assert.equal(t.late,t.age>=30)
  assert.equal(t.mask,t.age>=30?3:0)
 }
 env.memo('manual451.baseline538',{at:now})
 assert.equal(env.debt054(tunnel,null),0)
 assert(!env.maintenanceState523().includes('超过两个周期'))
 env.memo('manual451.baseline538',null)
 env.memo('trigger527',{at:now-89*minute})
 assert.equal(env.debt054(now-minute,null),0)
 env.memo('trigger527',null)
 assert.equal(env.debt054(tunnel,null),0)
 console.log('PASS 055 legacy, prior and current reset grace, exact expiry and configuration baseline')
 }finally{now=saved}
}

// 058: execute the production index and paired-file checks without an iOS host.
// The view and atlas fallback are sentinels. No native renderer or disk writes.
{
 const src=readFileSync('radar.tsx','utf8')
 const slice=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b,src.indexOf(a)))
 const logic=slice('const stamp812=','function tileView058')+
   slice('function plate813','function region550').replace('export function map823','function map823')
     .replace(/const image=<Image filePath=\{tile.paths\}[^\n]+/,'const image=tile.paths')
 const profile={style:'map',region:false,skin:'auto'},ip={code:'HK',city:'HK Central'}
 const name='abc-10-fff',file='manual451.tiles823'
 const data=new Map([[file,[{name,l:'8@10',d:'8@10'}]]])
 let writes=0,missing=false,link=false,modified=false
 const fm={appGroupDocumentsDirectory:'mock',isFileSync:()=>true,isDirectorySync:()=>true,
   existsSync:p=>!(missing&&p.endsWith('-d.png')),isLinkSync:p=>link&&p.endsWith('-l.png'),
   statSync:()=>({size:8,modificationDate:modified?11:10}),readDirectorySync:()=>[],
   readAsBytesSync:assert.fail,writeAsBytesSync:assert.fail}
 const context={FileManager:fm,Path:{join:(...p)=>p.join('/')},radarLabel:'v'+version,get:k=>data.get(k),
   save812:(k,v)=>{writes++;data.set(k,v);return true},tileView058:(_,__,w,h,o,pin)=>pin,
   atlasEntry550:()=>({key:'HK'}),region550:()=> 'atlas'}
 const z=runInNewContext(stripTypeScriptTypes(logic)+';({plate813,hint058,map823})',context)
 const read=()=>z.map823(ip,profile)
 assert.equal(read(),'atlas')
 z.plate813(name,'auto',assert.fail,{key823:true,read823:false,hint058:z.hint058(ip,profile)})
 assert.equal(writes,1)
 assert.equal(read(),'#06B682')
 assert.equal(z.map823(ip,profile,false,160,true),'#E8932D')
 for(const change of [{code:'US'},{city:'HK South'}])assert.equal(z.map823({...ip,...change},profile),'atlas')
 assert.equal(z.map823(ip,{...profile,skin:'dark'}),'#06B682')
 assert.equal(z.map823(ip,{...profile,region:true}),'atlas')
 assert.equal(z.map823(ip,{...profile,style:'info'}),null)
 context.radarLabel='future';assert.equal(read(),'atlas');context.radarLabel='v'+version
 missing=true;assert.equal(read(),'atlas');missing=false
 modified=true;assert.equal(read(),'atlas');modified=false
 link=true;assert.equal(read(),'atlas');link=false
 const entry=data.get(file)[0]
 for(const change of [{name:'../bad'},{name:'abc-10-bbb'},{hint058:'broken'},{canonical835:'other'}]){
   data.set(file,[{...entry,...change}]);assert.equal(read(),'atlas')
 }
 assert.equal(writes,1)
 console.log('PASS 058 map warm hit, old index, paired files, links, scope, skin, version and read-only fallback')
}
{
 const src=readFileSync('client.ts','utf8')
 const part=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b,src.indexOf(a)))
 const logic=part('const areas:', 'const deepSlot')+part('function speedTarget','export function display500')+
   part('export function speedReading','let downloading=')
 let group='A',reads=0
 const api=runInNewContext(stripTypeScriptTypes(logic.replaceAll('export ',''))+
   ';({groupLabel,currentGroup,measurement,speedReading,speedTarget})',{vault:{get:k=>{
     if(k.endsWith('group.v1')){reads++;return group}
     return JSON.stringify({when:Date.now()-5000,node:'HK',group:'A',value:'99 ms',mbps:15})
   }}})
 const rows=[{name:'A',selected:'HK'},{name:'B',selected:'US'}]
 const current=api.currentGroup()
 group='B'
 assert.match(api.groupLabel(rows,current),/香港/)
 assert.equal(api.measurement(rows,current).value,'99 ms')
 assert.equal(api.speedReading(rows,current).ok,true)
 assert.equal(reads,1)
 assert.equal(api.speedTarget(rows).node,'US')
 assert.equal(api.speedReading(rows).reason,'线路不符')
 assert.equal(api.speedTarget([...rows,rows[0]],current),null)
 assert.equal(api.groupLabel(rows,''),'请选组')
 console.log('PASS 058 one display group per assembly, fresh probes and duplicate group rejection')
}
{
 const rows=Array.from({length:12},(_,i)=>({name:'N'+i,down:12-i,up:i}))
 const layout=(xs,room=300)=>api.flowLayout({rows:xs,total:144,down:78,up:66},340,room,true,true)
 const full=layout(rows)
 assert.deepEqual(Array.from(full.shown,r=>r.name),['N0','N1','N2','N3','N4','N5','其余 6 个节点'])
 for(const room of [110,211,220,221,237,238,300]){
   const xs=rows.map((r,i)=>i===0?{...r,name:'超长'.repeat(80)}:r)
   const x=layout([...xs,{kind:'residual',name:'未归属',down:0,up:0}],room)
   assert.equal(x.shown.reduce((s,r)=>s+r.down,0),78)
   assert.equal(x.shown.reduce((s,r)=>s+r.up,0),66)
   assert.equal(x.shown.at(-1).kind,'residual')
   assert(x.shown.length<=7)
   assert(!x.shown.some(r=>r.name===xs[0].name))
 }
 console.log('PASS 058 layout row caps, skipped long labels, stable ties and residual totals')
}

// 059: model actual directory contents, including failures at the capacity boundary.
{
 const src=readFileSync('radar.tsx','utf8')
 const part=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b,src.indexOf(a)))
 const code=part('const stamp812=','function tileView058')+part('function plate813','export function map823')
 const files=new Map(),db=new Map(),slot='manual451.tiles823'
 let failSave=false,failWrite=false,linked='',mutated='',removes=0
 const fm={appGroupDocumentsDirectory:'app',isFileSync:p=>files.has(p),isDirectorySync:()=>true,
   existsSync:p=>!p.endsWith('.png')||files.has(p),isLinkSync:p=>p===linked,
   statSync:p=>({size:files.get(p).length,modificationDate:p===mutated?20:10}),
   readDirectorySync:()=>[...files.keys()],readAsBytesSync:p=>files.get(p),
   writeAsBytesSync:(p,v)=>{if(failWrite&&p.endsWith('-d.png'))throw Error('write');files.set(p,v)},
   removeSync:p=>{removes++;files.delete(p)}}
 const api=runInNewContext(stripTypeScriptTypes(code)+';({plate813,hint058,binding058})',{
    FileManager:fm,Path:{join:(...p)=>p.join('/')},get:k=>db.get(k),radarLabel:version,
    save812:(k,v)=>{if(failSave&&k===slot)return false;db.set(k,JSON.parse(JSON.stringify(v)));return true}})
 const name=i=>'abc-10-'+i.toString(16)
 const run=(i,read=false,hint='a',skin='auto')=>api.plate813(name(i),'auto',
    ()=>({light:new Uint8Array([1]),dark:new Uint8Array([2])}),
    {key823:true,read823:read,hint058:hint,selected059:skin})
 for(let i=1;i<=6;i++)assert(run(i))
 assert.equal(files.size,12)
 const first=run(1,true).paths.light,initial=[...files.keys()]
 linked=first;assert.equal(run(7),undefined);linked=''
 mutated=first;assert.equal(run(7),undefined);mutated=''
 assert.equal(run(7,true),undefined)
 assert.equal(removes,0)
 assert(run(1));assert(run(1,false,'b'))
 assert(db.get(slot)[0].alias059.includes(api.binding058('a',name(1),name(1))))
 failWrite=true;assert.equal(run(8),undefined);failWrite=false
 failSave=true;assert.equal(run(9),undefined);failSave=false
 assert.deepEqual([...files.keys()],initial)
 assert(run(10));assert(run(1,true));assert.equal(run(2,true),undefined)
 for(let i=11;i<=30;i++){
   assert(run(i));assert.equal(files.size,12);assert.equal(db.get(slot).length,6)
   for(const skin of ['light','dark']){
     const path=run(i,true,'a',skin).paths
     assert.equal(files.get(path)[0],skin==='light'?1:2)
   }
 }
 assert.equal(run(1,true),undefined)
 console.log('PASS 059 capacity rotation, recency, symlink and metadata guards, failed writes and index rollback')
 console.log('PASS 059 bounded aliases and shared light/dark files over twenty rotations')
}

{
 const widget=readFileSync('widget.tsx','utf8'),radar=readFileSync('radar.tsx','utf8')
 const classify=radar.slice(radar.indexOf('export const failedService830'),radar.indexOf('export function sectionStatus')).replaceAll('export ','')
 const tint=widget.slice(widget.indexOf('function serviceTint39'),widget.indexOf('// All download cells'))
 const success=readFileSync('probes.ts','utf8').match(/export const success=.+/)[0].slice(7)
 const test=runInNewContext(stripTypeScriptTypes([classify,tint,success,
  '(s,h=false)=>serviceTint39(s,h,pendingService830(s))'].join(';\n')),{T2:'neutral',RED:'failure',GREEN:'success',ORANGE:'check'})
 for(const state of ['解锁','可用','可达'])assert.equal(test(state),'success')
 for(const state of ['不可达','限流','失败','超时','拒绝'])assert.equal(test(state),'failure')
 for(const state of ['待登录','验证'])assert.equal(test(state),'check')
 for(const state of ['待核对','新会话','待补测','换线待测','已过期'])assert.equal(test(state),undefined)
 assert.equal(test('排队中').dark,'#A4C9F4')
 assert.equal(test('限时延后').dark,test('延后检测').dark)
 assert.equal(test('跳转').dark,'#F5B886')
 assert.equal(test('可达',true).dark,'#BBC4DC')
 assert.equal(test('失败',true).dark,test('可达',true).dark)
 assert(radar.includes("key823:JSON.stringify([2,entry.key")&&radar.includes("const prior=render('auto',{...track,read823:true"))
 assert(radar.includes("dark:'#83E8D1'")&&radar.includes("dark:'#164B48'"))
 console.log('PASS 060 service state precedence, historical results, live clock and legacy map fallback')
}

// 061: changes in-place, cross-frame changes and fresh guards must stay visible.
{
 const db=new Map(),reads=[]
 const vault={get(k){reads.push(k);return db.get(k)},set(k,v){db.set(k,v)}}
 const x=runInNewContext(code+'\n;({beginFrame740,selection,epoch525,readProjection061,put,get,hidden521,beforeReset,report,route,extended,compatibleHistory053})',
   {vault,Date:Clock,estimate:()=>'-',targets:Array(15).fill('url'),indices:i=>[i],sources:[]})
 const end=x.beginFrame740(),rows=Array.from({length:120},(_,i)=>({name:'n'+(120-i),selected:'HK'}))
 const original=x.selection(rows)
 assert.equal(x.selection(rows),original)
 rows[50].selected='SG'
 assert.notEqual(x.selection(rows),original)
 rows[50].selected='HK'
 rows.reverse()
 assert.equal(x.selection(rows),original)
 x.put('basic451',{rows,notes:'x'.repeat(20000)})
 const first=x.get('basic451')
 assert.equal(x.get('basic451'),first)
 x.put('basic451',{rows:[]})
 assert.notEqual(x.get('basic451'),first)
 x.readProjection061(()=>{
   reads.length=0
   assert.equal(x.epoch525(),x.epoch525())
   assert.equal(reads.length,1)
   x.put('requestChoice525',{epoch:'changed'})
   assert.equal(x.epoch525(),'changed')
   x.put('access521',{disabled:true})
   assert(x.hidden521(now))
   x.put('reset523',now)
   assert(x.beforeReset(now-1))
 })
 assert.throws(()=>x.readProjection061(()=>{x.epoch525();throw Error('scope')}),/scope/)
 reads.length=0;x.epoch525();x.epoch525();assert.equal(reads.length,2)
 end()
 x.put('basic451',{rows})
 assert.notEqual(x.get('basic451'),x.get('basic451'))
 assert(x.compatibleHistory053('8.4.11'));assert(x.compatibleHistory053('8.4.12'));assert(!x.compatibleHistory053('8.4.13'))
 console.log('PASS 061 projection boundaries, reset, revocation, large payload and mutable selection')
 const c={paths:Array(21).fill('HK'),scope:'test',tunnel:now-10000,extra:{}}
 for(let i=0;i<12;i++){
   const path=x.route(c,'site'+i)
   x.put('site'+i,{path,state:'可达',reason:'base',ok:true,when:now-100,next:now+60000})
   x.put('detail'+i,{base:now-100,when:now,reason:'extra',origin:'地区冲突'})
 }
 reads.length=0
 const v=x.report(c)
 assert.equal(v.entries.filter(Boolean).length,12)
 assert(!reads.some(k=>/detail\d+$|skip518\.batch$/.test(k)))
 for(const url of x.extended)c.extra[url]='HK'
 reads.length=0
 const enhanced=x.report(c)
 assert.deepEqual([...enhanced.entries].flatMap((e,i)=>e.reason.includes('extra')?[i]:[]),[0,4,6])
 assert.equal(reads.filter(k=>/detail\d+$/.test(k)).length,3)
 assert.equal(enhanced.entries[0].via,'地区或线路不一致')
 c.extra[x.extended[1]]='SG'
 assert.equal(x.report(c).entries[0].reason,'base')
 console.log('PASS 061 full report, optional evidence, mismatched routes and conflict handling')
}

// 062: two independent runtimes sharing only their Keychain. A delayed callback
// must update its rotated row, never the sibling's current trace.
{
 const db=new Map(),writes=[],reads=[]
 const vault={get(k){reads.push(k);return db.get(k)},set(k,v){writes.push(k);db.set(k,v)}}
 const boot=()=>runInNewContext(code+'\n;({beginFrame740,displaySite062,displaySites062,readSites548,displayEvidence062,report,route,backlog,retryTarget,due,put,stepV53,journalV53,rowV53})',
  {vault,Date:Clock,targets:Array(15).fill('test'),indices:i=>i===0?[0,12]:[i],estimate:()=>'-',sources:[]})
 const a=boot(),b=boot(),end=a.beginFrame740()
 const r={size:'竖屏',slot:'p1',tag:'A',begin:now-10,source:'常规'},other={...r,begin:now-5,tag:'B'}
 a.stepV53(r,'启动')
 const n=writes.length
 a.stepV53(r,'基础读取')
 a.stepV53(r,'实例读毕',{basic:99,sample:99})
 a.stepV53(r,'实例组装',{basic:99,sample:99,layout:'classic'})
 assert.equal(writes.length,n)
 b.stepV53(other,'启动')
 a.stepV53(r,'已提交',{card:true,tapBasic:99,preparedOnly:true})
 a.stepV53(r,'桥接调用',{terminal810:true,at:now})
 const [head,prior]=b.journalV53('竖屏.p1')
 assert.equal(head.id,'B');assert.equal(head.stage,'启动')
 assert.equal(prior.id,'A');assert.equal(prior.readAt,99)
 assert(prior.read&&prior.readEnd&&prior.build&&prior.post&&prior.bridge&&prior.terminal810&&!prior.end)
 b.stepV53(other,'实例读毕',{basic:100})
 b.stepV53(other,'执行异常')
 assert.equal(a.rowV53('竖屏.p1').readAt,100)
 assert(a.rowV53('竖屏.p1').failed)
 const s={...r,tag:'C',slot:'p2'}
 a.stepV53(s,'启动');a.stepV53(s,'已提交',{preparedOnly:true});a.stepV53(s,'桥接调用',{at:now});a.stepV53(s,'提交返回',{returned:now})
 assert.equal(a.rowV53('竖屏.p2').end,now)
 assert.equal(a.rowV53('竖屏.p1').id,'B')
 console.log('PASS 062 same-slot delayed callbacks, independent slots, exception flush and terminal bridge')
 const c={paths:Array(21).fill('HK'),extra:{},scope:'test',tunnel:now-5000}
 const sample={state:'可达',ok:true,path:a.route(c,'site0'),when:now-100,next:now+1000}
 b.put('site0',sample)
 const v=a.displaySite062(0)
 assert.equal(a.displaySite062(0),v)
 assert.notEqual(a.readSites548(c).frameSites548[0],v)
 assert.equal(a.report(a.displaySites062(c)).entries[0].state,'可达')
 b.put('site0',{...sample,state:'验证'})
 assert.equal(a.report(a.displaySites062(c)).entries[0].state,'验证')
 assert.equal(a.report(a.displaySites062({...c,tunnel:now-10})).entries[0],null)
 b.put('site0',null);assert.equal(a.displaySite062(0),null)
 db.set('loon.radar.share.470.site0','{')
 assert.equal(a.displaySite062(0),null)
 b.put('site0',{...sample,notes:'x'.repeat(2100)})
 assert.notEqual(a.displaySite062(0),a.displaySite062(0))
 b.put('site0',{...sample,ok:false,state:'超时'})
 const sparse={...c,paths:c.paths.map((p,i)=>[0,12,4].includes(i)?p:'')}
 const ref=a.readSites548(sparse)
 reads.length=0
 const compact=a.displaySites062(sparse,true)
 assert.equal(a.retryTarget(compact),now+1000)
 assert.deepEqual([...reads].filter(k=>/\.site\d+$/.test(k)).map(k=>k.split('.').pop()),['site0','site4'])
 assert.deepEqual(a.backlog(compact),a.backlog(ref))
 assert.equal(a.retryTarget(compact),a.retryTarget(ref))
 sparse.paths[12]=''
 assert.equal(a.retryTarget(a.displaySites062(sparse,true)),0)
 const pass=a.displayEvidence062()
 b.put('dns',{path:'test',when:now-20,next:now+4000,ok:true})
 assert(a.due(c,'dns',pass));assert(!a.due(c,'dns',a.displayEvidence062()))
 end()
 assert.notEqual(a.displaySite062(0),a.displaySite062(0))
 console.log('PASS 062 same-time replacement, invalidation, compact routes, TTL, retry and live evidence boundaries')
}
