import {palette056,appearance35,modeInk35,glacier38,scheme35} from './appearance'
import {Base532Intent} from './app_intents'


import { get, memo as save812, radarLabel, controls531, maintenanceOn, openTap, period523, tunnelBadge } from './storage'
import * as Runtime from 'scripting'
import { HStack,VStack,ZStack,Text,Spacer,Image,Button,Link,Capsule,RoundedRectangle,Path,Script } from 'scripting'
import { display500, relative491} from './client'

type Tone811={light:`#${string}`,dark:`#${string}`}
export const theme500:Record<keyof typeof glacier38|'canvas'|'tile'|'purple'|'lavender'|'down'|'up',Tone811>={
 ...glacier38,canvas:{light:'#D7E9F4',dark:'#102030'},tile:glacier38.soft,
 purple:{light:'#5659AC',dark:'#C0BFFF'},lavender:{light:'#E1E9FA',dark:'#303B58'},
 down:glacier38.green,up:glacier38.amber
} as const
export const ui542={brand:11.5,title:11,value:11.5,label:9.5,caption:8.5,radius:11,icon:18,gap:6}
const {purple,green,amber,ink,muted}=theme500
let blue=theme500.blue
export function loadWidgetPalette056(){
 const palette=palette056(appearance35(true))
 Object.assign(theme500,palette,{tile:palette.soft})
 blue=palette.blue
}
const flex={maxWidth:'infinity' as const,alignment:'leading' as const}
// StyledText.foregroundColor accepts Color only (not DynamicShapeStyle).
// Inherit theme500 dynamic ShapeStyle from parent <Text foregroundStyle>,
// and use adaptive semantic Color tokens for contrasting spans.
const styledInk813=ink
// Use the former header divider's slot for freshness, independent of VPN uptime.
export function freshnessDot47(tint:Tone811){
  return <Capsule frame={{width:5,height:5}} fill={tint}/>
}
const red=theme500.red
export const failedService830=(state:string)=>/不可达|未解锁|不支持|受限|不可用|拒绝|超时|失败|异常|限流|分流差异/.test(state)
export const pendingService830=(state:string)=>/^(未测|待测|待核对|待检测|待补测|新会话|换线待测|已过期|待复核|待重试|稍后补测|排队中|限时延后|延后检测)$/.test(state)
export function sectionStatus(results:string[],old:boolean[]|undefined,start:number){
  let done=0,failed=0
  for(let i=start;i<start+6;i++){
    const state=results[i]
    if(!state||pendingService830(state)||old?.[i])continue
    done++
    if(failedService830(state))failed++
  }
  return {done,failed}
}
export function cityLabel(city:string) {
  if(!/^[A-Z]{2}( |$)/.test(city))return city
  const code=city.slice(0,2)
  const flag=Array.from(code).map(c=>String.fromCodePoint(127397+c.charCodeAt(0))).join('')
  const names:Record<string,string>={HK:'香港',SG:'新加坡',TW:'台湾',JP:'日本',US:'美国',KR:'韩国',GB:'英国',DE:'德国',CN:'中国',CA:'加拿大',AU:'澳大利亚',FR:'法国',MO:'澳门'}
  const location=city.slice(3).trim().replace(/^Tokyo$/i,'东京').replace(/^Osaka$/i,'大阪').replace(/^Taipei$/i,'台北').replace(/^Los Angeles$/i,'洛杉矶')
  const label=names[code]||code
  return flag+' '+label+(location&&location!==label&&!/^(Hong Kong|Singapore|Macao)$/i.test(location)?' · '+location:'')
}
// Native shape styles do not require a background view. All foreground
// children, dynamic colors, spacing and hit rectangles are preserved.
export function plate814(style:Tone811=theme500.card){
 return {style,shape:{type:'rect' as const,style:'continuous' as const,cornerRadius:ui542.radius}}
}
export function pill814(style:Tone811){
 return {style,shape:'capsule' as const}
}
// One two-line label per value. Reserve the memory rail's baseline even
// in the other four columns, without transparent placeholder views.
export function statistics558(p:{aggregate:boolean,connected:boolean,download:string,upload:string,count?:number,active?:number,memory:string,memRatio?:number},
 width:number,vertical:number,lineSpacing:number){
 const narrow=width<355
 // Four equal gutters keep the five columns aligned without extra shape nodes.
 const cellWidth=Math.floor((width-24-10-16-2)/5)
 const ratio=p.memRatio!=null&&Number.isFinite(p.memRatio)?Math.min(1,Math.max(0,p.memRatio)):null
 const pct=ratio==null?null:Math.round(100*ratio)
 const tint=pct!=null&&pct>=75?red:pct!=null&&pct>=60?amber:blue
 const rail=(color:Tone811['light'],track:Tone811['light'])=>({
   startPoint:'leading' as const,endPoint:'trailing' as const,stops:[
    {location:0,color},{location:ratio??0,color},{location:ratio??0,color:track},{location:1,color:track}]})
 const digits=(x?:number)=>x==null?'—':String(x).replace(/\B(?=(\d{3})+(?!\d))/g,',')
 // Styled text accepts a single colour per run. In auto mode use
 // the system secondary label so the headings adapt without a redraw.
 const scheme=scheme35(appearance35())
 const metric=(name:string,value:string,memory=false,tone?:Tone811)=>{
   const parts=/^([\d.,]+)\s*([KMGT]?i?B)$/i.exec(value)
   const accent=parts?tone:undefined
   const tint=value==='—'?muted:scheme?undefined:accent
   // Reuse the two-line Text. A session total has no direction. Keep missing
   // values neutral and leave room for the percentage on narrow displays.
   const arrow=accent===theme500.down?'↓':accent===theme500.up?'↑':''
   const heading={content:name+'\n',foregroundColor:scheme?muted[scheme]:'secondaryLabel' as const}
   const label=arrow?{font:narrow?8.5:ui542.label,
     content:[{content:arrow+' ',font:cellWidth<55?7.5:8.5,
       foregroundColor:scheme?accent?.[scheme]:undefined},heading]}:
     {...heading,font:narrow?8.5:ui542.label}
   const number={content:parts?parts[1]:value,font:narrow?10.5:cellWidth>=63&&value.length<=8?12:ui542.value,
     fontWeight:'bold' as const,foregroundColor:scheme?accent?.[scheme]:undefined}
   return <Text foregroundStyle={tint} frame={{width:cellWidth}} {...(!memory&&ratio!=null?{padding:{bottom:4}}:{})}
     styledText={{content:parts?[label,number,{content:' '+parts[2],font:narrow?8:ui542.caption,foregroundColor:scheme?accent?.[scheme]:undefined}]:[label,number]}}/>
 }
 const mem=metric('内存'+(pct==null?'':' '+pct+'%'),p.memory,true)
 return <HStack frame={{minWidth:0,maxWidth:'infinity'}} spacing={4} lineLimit={2} minScaleFactor={.7}
    foregroundStyle={styledInk813} fontWeight="medium" monospacedDigit lineSpacing={lineSpacing} multilineTextAlignment="center"
    padding={{horizontal:5,vertical}} background={plate814(theme500.metrics)}>
   {metric(p.aggregate?'会话流量':'累计下载',p.download,false,p.aggregate?undefined:theme500.down)}
   {metric('累计上传',p.upload,false,theme500.up)}
   {metric(p.connected?'连接总数':'请求总数',digits(p.count))}
   {metric('活跃请求',digits(p.active))}
   {ratio==null?mem:<VStack frame={{width:cellWidth}} spacing={1}>{mem}<Capsule frame={{width:Math.round(cellWidth*.74),height:3}} fill={{
     light:rail(tint.light,theme500.track.light),dark:rail(tint.dark,theme500.track.dark)}}/></VStack>}
 </HStack>
}
export function purityTint558(score:number|null|undefined,old:boolean):Tone811{
  return old||score==null?muted:score<50?red:score<70?amber:score<90?{light:'#107383',dark:'#63CFDC'}:green
}
// Natural Earth vectors with optional precomputed ETOPO1 land and ocean tints.
// The ISO index and the filename come from the bundled atlas, never a user-supplied path.
declare const FileManager:any
const sheets590='AD3AEgAFgAGkAI8ALjAMjAO6AR9AS8ATfAUaAWeAX4AZ4BA8BB2BDhBE7BFaBG5BH4BIdBJgBLdBMfBNaBO5BRcBSiBTbBWeBYhBZlCA5CD6CFmCGhCHdCI9CK2CLaCMcCN2COeCReCUkCV9CWhCY2CZbDE3DJkDKmDM4DOfDZkECeEEdEGkEH7ERaESfEThFI7FJjFKlFMaFO4FR8GAiGB7GDfGE7GFfGGgGHdGIcGMkGNbGPgGQ5GRkGTgGUeGWhGYhHK8HMmHN4HRfHT9HUjIDdIElILaIM3IN4IOcIQmIR3ISiITcJE6JMmJO7JP1KE8KGeKHgKI4KMdKN7KP5KR6KW6KY1KZjLAgLB3LC3LIiLKcLR9LSdLTmLUbLVlLYlMAlMC6MD6MElMF9MGaMHhMKiML5MMiMN6MObMPdMQcMR4MS5MT7MUfMV7MWaMXgMYhMZmNAaNCeNEiNFgNGjNIjNL9NOlNP4NR6NUbNZjOM4PAbPE8PF8PG3PHmPKkPLePM6PR3PSjPTkPWjPYbQA6REhRO8RSiRUkRWjSAdSBaSClSDeSEiSG9SH9SIiSJ3SK9SLfSMbSN8SO1SR5SS5STgSVmSX2SYfSZ5TClTDmTFcTGcTHmTJhTL9TMfTNlTOiTRiTTkTWeTZcUAgUGcUS0UYmUZ2VA7VC1VEeVGfVIdVNbVUbWFkWS1XKdYE7YTjZAhZMlZW8'
let atlas590:{page:number,text:string}|undefined
function atlasEntry550(ip:any,region:boolean){
 const iso=String(ip?.code||'')
 if(!/^[A-Z]{2}$/.test(iso))return
 const i=sheets590.indexOf(iso)
 if(i<0||i%3!==0)return
 const page=parseInt(sheets590[i+2],36)
 if(atlas590?.page!==page){
  try{
   const fm=typeof FileManager==='undefined'?(Runtime as any).FileManager:FileManager
   const file=Path.join((Script as any).directoryPath??(Script as any).directory,'assets','geo'+page+'.txt')
   const text=fm?.readAsStringSync?.(file)
   if(typeof text!=='string'||text.length>41000||text[0]!=='|'||!text.endsWith('|'))return
   atlas590={page,text}
  }catch{return}
 }
 const raw=atlas590.text
 const part=!region&&typeof ip.city==='string'&&ip.city.startsWith(iso+' ')?ip.city.slice(3,63).trim():''
 const folded=part.normalize('NFD').toUpperCase().replace(/[^A-Z0-9]/g,'')
 const alias:Record<string,string>={東京:'TOKYO',东京:'TOKYO',東京都:'TOKYO',大阪:'OSAKA',台北:'TAIPEI',臺北:'TAIPEI',首尔:'SEOUL',서울:'SEOUL',伦敦:'LONDON',纽约:'NEWYORK',洛杉矶:'LOSANGELES',巴黎:'PARIS',法兰克福:'FRANKFURT',吉隆坡:'KUALALUMPUR',深圳:'SHENZHEN',北京:'BEIJING',广州:'GUANGZHOU',上海:'SHANGHAI',悉尼:'SYDNEY',曼谷:'BANGKOK',多伦多:'TORONTO',旧金山:'SANFRANCISCO'}
 const city=folded||alias[part.replace(/市$/,'')]||''
 const short=city.replace(/(?:CITY|AMMAIN|SHI)$/,'')
 for(const key of !city?[iso]:short&&short!==city?[iso+city,iso+short,iso]:[iso+city,iso]){
  const mark='|'+key+'~',idx=raw.indexOf(mark)
  if(idx<0)continue
  const j=idx+mark.length,end=raw.indexOf('|',j)
  if(end<=j||end-j>3800)continue
  const a=raw.slice(j,end).split('}')
  if((a.length!==10&&a.length!==8)||!a[0])continue
  const names=a.pop()!
  if(a.some((v,i)=>v&&v.split('{').some(s=>s.length%3||s.length<(i<3||i>6?12:6)||/[^!-\x60]/.test(s))))continue
  return {key,land:a[0],urban:a[1],lakes:a[2],water:a[3],roads:a[4],rail:a[5],divisions:a[6],relief:a[7]||'',depth:a[8]||'',names,level:key===iso?'地区示意':'城市示意'}
 }
}
// The two unmarked world overviews use simplified shoreline geometry.
// Same size and edge fade as the local crop, no drawing or atlas I/O here.
export function world836(profile:any,width:number,height=width*90/(110*1.13)){
 if(profile?.style!=='map')return null
 const root=(Script as any).directoryPath??(Script as any).directory
 if(!root)return null
 const file=(name:string)=>Path.join(root,'assets','world-'+name+'.png')
 const source=profile.skin==='light'||profile.skin==='dark'?file(profile.skin):{light:file('light'),dark:file('dark')}
 return <Image filePath={source} renderingMode="original" resizable aspectRatio={{contentMode:"fill"}} frame={{width,height}} clipped/>
}
export type Atlas061=NonNullable<ReturnType<typeof atlasEntry550>>
type Raster061=typeof import('./map_raster').raster061
// Static terrain only. No text, link, user data or interaction in these files.
// A failed load can be diagnosed without recording a system path or error text.
const stamp812=(s:string)=>{
   let a=2166136261,b=5381
   for(let i=0;i<s.length;i++){
     const n=s.charCodeAt(i)
     a=Math.imul(a^n,16777619);b=Math.imul(b,33)^n
   }
   return (a>>>0).toString(16)+'-'+s.length+'.svg:'+(b>>>0).toString(16)
 }
// Only the foreground populates the index. Bind its short hint to this
// build, exact input and both names. Do not persist IP or city strings.
function hint058(ip:any,profile:any){
 if(typeof ip?.code!=='string'||!/^[A-Z]{2}$/.test(ip.code)||
    typeof profile.region!=='boolean'||!['auto','dark','light'].includes(profile.skin))return ''
 const city=profile.region?'':ip.city??''
 if(typeof city!=='string'||city.length>96)return ''
 return stamp812(JSON.stringify([radarLabel,ip.code,city,profile.region]))
}
function binding058(hint:string,name:string,canonical:string){
 return stamp812(JSON.stringify([hint,name,canonical]))
}
function tileView058(image:any,track810:any,canvas:number,h:number,offset:{x:number,y:number},pin:Tone811['light'],halo:(a:number)=>`rgba(${number},${number},${number},${number})`){
   // Centre-crop the display only. Preserve the raster, pin projection and cache identity.
   const width=track810.displayWidth||canvas,scale=width/canvas,height=track810.displayHeight||h*scale
   const wash=(color:Tone811['light'])=>({startPoint:'leading' as const,endPoint:'trailing' as const,
     stops:[{location:0,color},{location:.21,color:'clear' as const}]})
   return image?<ZStack frame={{width,height}} clipped>
    {image}
    <RoundedRectangle cornerRadius={0} frame={{width,height}} fill={{light:wash(theme500.exit.light),dark:wash(theme500.exit.dark)}}/>
    <Capsule frame={{width:11,height:11}} offset={{x:offset.x*scale,y:offset.y*scale}} fill={{
      center:'center',startRadius:0,endRadius:5.5,stops:[{location:0,color:pin},{location:.59,color:pin},
      {location:.65,color:'#FFFFFF'},{location:.88,color:'#FFFFFF'},{location:1,color:halo(.35)}]}}/>
   </ZStack>:null
 }

function plate813(key:string,skin:string,make:()=>ReturnType<Raster061>,note?:any){
  const retrySlot=note?.key823?'manual451.tileBackoff823':'manual451.tileBackoff813'
  let failed='',stage='接口'
  try{
    const fm=typeof FileManager==='undefined'?(Runtime as any).FileManager:FileManager
    const root=fm?.appGroupDocumentsDirectory
    const dataIO=!!(fm?.writeAsDataSync&&fm?.readAsDataSync&&typeof Data!=='undefined'&&Data.fromUint8Array)
    const byteIO=!!(fm?.writeAsBytesSync&&fm?.readAsBytesSync)
    if(!root||!fm.isLinkSync||!fm.isFileSync||!fm.readDirectorySync||!(dataIO||byteIO))return
    stage='目录'
    const dir=Path.join(root,note?.key823?'LoonRadar504-B1-Tiles823':'LoonRadar504-Tiles813')
    // Some runtimes cannot stat an object before it is created.
    if(!fm.existsSync(dir)){if(note?.read823)return;fm.createDirectorySync(dir,false)}
    if(fm.isLinkSync(dir)||!fm.isDirectorySync(dir))return
    stage='标识'
    const slot=note?.key823?'manual451.tiles823':'manual451.tiles813'
    const records=()=>{const a=get(slot);return Array.isArray(a)?a.slice(0,6):[]}
    stage='记录'
    const canonical=key.replace('.svg:','-')
    const entries:any[]=note?.entries058??records()
    let old=entries.find((x:any)=>x?.name===canonical)
    if(!old&&note?.key823){
      old=entries.find((x:any)=>x?.canonical835===canonical)
      if(!old&&note.priorKey835&&entries.length){
        const prior=note.priorKey835().replace('.svg:','-')
        old=entries.find((x:any)=>x?.name===prior)
      }
    }
    const name=old?.name||canonical
    if(typeof name!=='string'||!/^[a-f0-9]{1,8}-\d{1,5}-[a-f0-9]{1,8}$/.test(name))return
    const light=Path.join(dir,name+'-l.png'),dark=Path.join(dir,name+'-d.png')
    const selected=note?.selected059??skin
    const paths=selected==='light'?light:selected==='dark'?dark:{light,dark}
    const meta=(p:string)=>{
      if(!fm.existsSync(p)||fm.isLinkSync(p)||!fm.isFileSync(p))return
      if(!fm.statSync)return 'local'
      const x=fm.statSync(p)
      // isFileSync already checked the file kind. Do not compare native enum names.
      const size=Number(x.size),time=Number(x.modificationDate)
      if(Number.isInteger(size)&&size>0&&size<125000)return size+'@'+(Number.isFinite(time)?time:0)
    }
    stage='索引'
    if(old&&old.l&&old.d&&meta(light)===old.l&&meta(dark)===old.d){
      if(note?.key823&&!note.read823){
        const hint=note.hint058&&binding058(note.hint058,name,canonical)
        const hints=Array.isArray(old.alias059)?old.alias059.slice(0,3):[]
        if(old!==entries[0]||old.hint058!==hint||old.canonical835&&old.canonical835!==canonical){
          const alias059=[old.hint058,...hints].filter(x=>typeof x==='string'&&x.length<=32&&x!==hint).slice(0,3)
          save812(slot,[{...old,canonical835:canonical,hint058:hint,alias059},...entries.filter(v=>v!==old)])
        }
      }
      stage=''
      return {paths,warm:true}
    }
    if(note?.read823)return
    const retry=get(retrySlot)
    if(retry?.v===2&&retry.name===name&&retry.at<=Date.now()&&Date.now()-retry.at<1800000){
      stage='退避'+(['尺寸','地形','耗时','写入','复读','校验','索引','转换','存档'].includes(retry.step)?'·'+retry.step:'')
      return
    }
    stage='容量'
    const files=fm.readDirectorySync(dir,false)
    const missing=Number(!fm.existsSync(light))+Number(!fm.existsSync(dark))
    // Allow one staged pair only. Retire the oldest indexed pair after
    // the replacement and its index have both been verified.
    const victim=entries.length===6?entries[5]:undefined
    const rotate=note?.key823&&!old&&victim&&victim.name!==name&&
      typeof victim.name==='string'&&/^[a-f0-9]{1,8}-\d{1,5}-[a-f0-9]{1,8}$/.test(victim.name)&&
      fm.statSync&&fm.removeSync&&victim.l!=='local'&&victim.d!=='local'
    const retire=rotate?[Path.join(dir,victim.name+'-l.png'),Path.join(dir,victim.name+'-d.png')]:[]
    const safePair=()=>retire.length===2&&!fm.isLinkSync(dir)&&fm.isDirectorySync(dir)&&
      !!victim.l&&!!victim.d&&meta(retire[0])===victim.l&&meta(retire[1])===victim.d
    if(files.length+missing>12&&(!safePair()||files.length+missing>14))return
    // A warm read is cheap. Only defer building a *new* pair when the
    // extension reports very little headroom. Zero can mean unavailable.
    try{
      const room=Device.availableMemory
      if(Number.isSafeInteger(room)&&room>0&&room<2*1024*1024){
        stage='余量有限'
        return
      }
    }catch{}
    stage='地形'
    failed=name
    const pair=make()
    if(!pair){stage='尺寸';return}
    const staged=new Map<string,string>()
    function commit(path:string,bytes:Uint8Array){
      const creating=!fm.existsSync(path)
      stage='写入'
      if(creating){
        // Do not follow an unresolved directory entry or replace a cached widget asset.
        if(files.some((entry:string)=>entry===path||entry===path.slice(dir.length+1)))return
        let value:Data|null=null
        if(dataIO){
          stage='转换'
          try{value=Data.fromUint8Array(bytes)}catch{}
        }
        if(!value&&!byteIO)return
        stage='写入'
        if(value)fm.writeAsDataSync(path,value)
        else fm.writeAsBytesSync(path,bytes)
      }else if(!fm.statSync)return
      stage='索引'
      const m=meta(path)
      if(!m||m!=='local'&&Number(m.split('@')[0])!==bytes.length)return
      if(creating&&m!=='local')staged.set(path,m)
      stage='复读'
      const got=dataIO?fm.readAsDataSync(path).toUint8Array():fm.readAsBytesSync(path)
      stage='校验'
      if(!got||got.length!==bytes.length)return
      for(let i=0;i<got.length;i++)if(got[i]!==bytes[i])return
      return m
    }
    try{
      const l=commit(light,pair.light),d=l&&commit(dark,pair.dark)
      if(!l||!d)return
      stage='存档'
      const latest=records()
      if(JSON.stringify(latest)!==JSON.stringify(entries))return
      const next=[{name,l,d,hint058:note?.hint058?binding058(note.hint058,name,canonical):undefined},...latest.filter((x:any)=>x?.name!==name).slice(0,5)]
      if(save812(slot,next)===false||JSON.stringify(records())!==JSON.stringify(next))return
      failed=''
      stage=''
      if(rotate&&!next.some(x=>x.name===victim.name)&&safePair()){
        for(const path of retire)fm.removeSync(path)
      }
      return {paths,warm:false}
    }finally{
      // Roll back only our own unindexed writes when preparation fails.
      if(failed&&note?.key823&&fm.removeSync&&!fm.isLinkSync(dir)&&fm.isDirectorySync(dir)&&
         !records().some(row=>row?.name===name)){
        for(const [path,stamp] of staged)if(meta(path)===stamp)fm.removeSync(path)
      }
    }
  }catch(e){
    if(stage==='地形'&&e instanceof Error&&e.message==='地形时间')stage='耗时'
  }finally{
    if(note&&stage)note.stage813=stage
    if(failed)save812(retrySlot,{v:2,name:failed,at:Date.now(),step:stage})
  }
}

// A fixed logical crop avoids a widget-side size write. Only the foreground prepares tiles.
export function map823(ip:any,profile:any,prepare=false,displayWidth=0,historical=false,displayHeight=0,raster?:Raster061){
 try{
   if(!ip||profile?.style!=='map')return null
   const hint=hint058(ip,profile)
   let entries:any[]|undefined
   if(!prepare&&hint){
     const saved=get('manual451.tiles823')
     entries=Array.isArray(saved)?saved.slice(0,6):[]
     for(const row of entries){
       if(!row?.hint058||typeof row.name!=='string'||row.name.length>23)continue
       const canonical=row.canonical835??row.name
       if(typeof canonical!=='string'||canonical.length>23)continue
       const expected=binding058(hint,row.name,canonical)
       if(row.hint058!==expected&&!(Array.isArray(row.alias059)&&row.alias059.slice(0,3).includes(expected)))continue
       // Reuse all directory, symlink, metadata and paired file checks.
       const tile=plate813(row.name,profile.skin,()=>undefined,{key823:true,read823:true,entries058:[row]})
       if(!tile)break
       const canvas=110*1.13,h=90,width=displayWidth||canvas
       const image=<Image filePath={tile.paths} renderingMode="original" resizable frame={{width,height:displayWidth?width*h/canvas:h}}/>
       if(image)return tileView058(image,{displayWidth,displayHeight},canvas,h,{x:110*.0765,y:h*.048},
         historical?'#E8932D':'#06B682',a=>historical?`rgba(232,147,45,${a})`:`rgba(22,202,148,${a})`)
       break
     }
   }
   const entry=atlasEntry550(ip,profile.region)
   if(!entry)return null
   // The matched atlas sheet determines the pixels. Spelling variations in
   // a city label must not invalidate an identical projection.
   const track={displayWidth,displayHeight,hint058:hint,entries058:entries,key823:JSON.stringify([1,entry.key,ip.code,'',profile.region]),
     legacy835:!profile.region&&ip.city?JSON.stringify([1,entry.key,ip.code,ip.city,profile.region]):'',read823:!prepare}
   const render=(skin:string,options:any)=>region550(entry,skin,options,historical,raster)
   // Legacy forced skins may contain two identical images. Never promote
   // those pairs to automatic appearance, even when switching themes.
   // New palette needs a new PNG identity. Never promote a legacy
   // tile to the new identity. Older images remain a read-only fallback.
   const view=render('auto',{...track,key823:JSON.stringify([2,entry.key,ip.code,'',profile.region]),legacy835:'',selected059:profile.skin})
   if(view)return view
   const prior=render('auto',{...track,read823:true,selected059:profile.skin})
   if(prior||profile.skin==='auto')return prior
   return render(profile.skin,{...track,read823:true})
 }catch{return null}
}
function region550(data:Atlas061,skin:string,track810:any,historical:boolean,raster?:Raster061){
 const w=110,h=90,canvas=w*1.13
 let dw=Math.max(w*1.29,h*1.12)
 // A lone small island can lie outside the short axis of a wide crop.
 // Keep a coastline point in view and let the existing sea fill the sides.
 if(data.land&&data.land.length<=96&&!data.land.includes('{')&&!data.urban&&!data.lakes&&!data.water&&!data.divisions&&!data.rail&&!data.roads){
   const y=((data.land.charCodeAt(1)-33&7)<<6)|(data.land.charCodeAt(2)-33)
   dw=Math.min(dw,Math.max(h*1.12,h*.38/Math.abs(y/511-.5)))
 }
 const dh=dw
 const offset={x:w*.0765,y:h*.048}
 const crop=[1,canvas,h,dw,dh,offset.x,offset.y,true,
   data.land,data.urban,data.lakes,data.water,data.roads,data.rail,data.divisions,data.relief,data.depth]
 if(track810?.legacy835)track810.priorKey835=()=>stamp812(JSON.stringify([...crop,skin,track810.legacy835]))
 const tile=plate813(stamp812(JSON.stringify([...crop,skin,track810.key823])),skin,
   ()=>raster?.(data,canvas,h,dw,offset),track810)
 if(!tile)return null
 const image=<Image filePath={tile.paths} renderingMode="original" resizable frame={{width:track810?.displayWidth||canvas,height:track810?.displayWidth?track810.displayWidth*h/canvas:h}}/>
 return tileView058(image,track810,canvas,h,offset,
         historical?'#E8932D':'#06B682',a=>historical?`rgba(232,147,45,${a})`:`rgba(22,202,148,${a})`)
}

// Keep snapshot freshness separate from the independently confirmed tunnel clock.
function snapshotStyle556(stamp:number,health:number){
  const age=Date.now()-stamp
  const valid=Number.isFinite(stamp)&&stamp>0&&age>=0
  const extOn=typeof maintenanceOn==='function'&&maintenanceOn()
  const overdue=valid&&extOn&&age>=period523()*120000
  const stale=!valid||health>=2||age>=3600000||overdue
  const delayed=stale||health===1||age>=1200000
  const color=!valid?red:delayed?amber:blue
  const fill:Tone811=!valid?{light:'#FDE8EB',dark:'#48262E'}:delayed?{light:'#FFF3DE',dark:'#412F20'}:theme500.card
  return {valid,color,fill,warning:stale?(extOn?'待触发':'待刷新'):''}
}
export function modeTint556(mode:string){
  if(mode==='全局代理')return modeInk35(appearance35().proxy)
  if(mode==='全局直连')return modeInk35(appearance35().direct)
  if(mode==='自动分流')return modeInk35(appearance35().rule)
  if(/失败|授权|检查权限|检查端口/.test(mode))return red
  if(/缓存|部分|待刷新/.test(mode))return amber
  return mode==='已连接'?blue:muted
}

// The four widget families share a 22 pt header. Reserve space for both timers
// so a new digit or a switch to relative time cannot move the settings link.
function headerLayout556(small:boolean){
  const raw=Number((Runtime as any).Widget?.displaySize?.width)
  const w=Number.isFinite(raw)&&raw>0?raw:small?155:340
  const narrow=small||w<350,roomy=!small&&w>=371,wide=!small&&w>=460
  const tiny=small?w<155:w<310,micro=small&&w<139
  return {
    small,tiny,micro,narrow,roomy,wide,tight:small||w<334,
    wave:small?w>=135:w>=316,
    spacing:w<381?2:wide?6:3,
    title:tiny?52:wide?74:w>=324||small?65:60,
    version:tiny?22:wide?33:26,
    mode:small?micro?29:tiny?32:35:tiny?33:narrow?37:wide?45:roomy?40:39,
    timer:small?micro?37:tiny?39:42:tiny?39:narrow?42:wide?55:roomy?47:45
  }
}
function dateLabel770(){
  try{return (Runtime as any).DateLabel}catch{return undefined}
}
// Both moving clocks are native labels. The optional one-shot reference
// replaces exactly one label, never the header, hit targets or timeline.
function sampledClock813(start:number){
  const total=Math.max(0,Math.floor((Date.now()-start)/1000))
  const m=Math.floor(total/60),h=Math.floor(m/60)
  const two=(n:number)=>String(n).padStart(2,'0')
  return (h?h+':'+two(m%60):String(m))+':'+two(total%60)
}
export function TunnelClock(p:{inlineFont?:number,evidence813?:{leaf813?:number},clock813?:number,startedAt?:number,seconds?:number,stamp:number,health:number,compact?:boolean,layout?:ReturnType<typeof headerLayout556>}){
  const Timer=dateLabel770()
  const start=Number(p.startedAt)
  const valid=start>=1000000000000&&start<=p.stamp&&p.stamp<=Date.now()&&Number.isFinite(start)
  const {tone,label}=tunnelBadge(p.seconds??(valid?Math.floor((p.stamp-start)/1000):undefined),p.stamp,p.health)
  const consistent=p.seconds==null||Math.abs((p.stamp-start)/1000-p.seconds)<60
  const live=Timer&&valid&&consistent&&tone!=='muted'
  const color=live?{light:'#FFFFFF',dark:'#83E8D1'} as const:muted
  const s=p.layout||headerLayout556(!!p.compact)
  const font=p.inlineFont??(s.tiny?8:s.narrow?8.8:s.wide?11:s.roomy?9.8:9.3)
  const icon=p.inlineFont??(s.tiny?8:s.narrow?9:s.roomy?11:10)
  let Interval:any
  if(live&&p.clock813===2)try{Interval=(Runtime as any).TimerIntervalLabel}catch{}
  // Record the leaf that was actually assembled, even when an older
  // runtime falls back or a stale tunnel suppresses live time.
  if(p.evidence813)p.evidence813.leaf813=!live?3:p.clock813===1?1:Interval?2:0
  // Apply the fill before the expanding frame so it hugs the clock.
  const inset=s.small?s.tiny?1:2:s.tight?2:s.spacing===2?3:5
  return <HStack spacing={s.narrow?1:2} padding={{horizontal:inset,vertical:s.small?1:3}}
    background={pill814(live?{light:'#08776C',dark:'#164B48'}:theme500.soft)}
    frame={p.inlineFont?{maxWidth:"infinity",alignment:"trailing"}:undefined}>
    <Image systemName={live?'clock':'clock.badge.exclamationmark'} font={icon} frame={{width:icon,height:12}} foregroundStyle={color}/>
    {live&&p.clock813===1?<Text font={font} fontWeight="semibold" monospacedDigit foregroundStyle={color} lineLimit={1} minScaleFactor={0.7} frame={{width:s.timer}}>{sampledClock813(start)}</Text>:
     live&&Interval?<Interval from={new Date(start)} to={new Date(Math.max(Date.now()+7*86400000,start+365*86400000))} countsDown={false} showsHours font={font} fontWeight="semibold" monospacedDigit foregroundStyle={color} lineLimit={1} minScaleFactor={0.7} frame={{width:s.timer}}/>:
     live?<Timer date={new Date(start)} style="timer" font={font} fontWeight="semibold" monospacedDigit foregroundStyle={color} lineLimit={1} minScaleFactor={0.7} frame={{width:s.timer}}/>:
      <Text font={font} fontWeight="semibold" monospacedDigit foregroundStyle={color} lineLimit={1} minScaleFactor={0.75} frame={{width:s.timer}}>{label}</Text>}
  </HStack>
}
export function Fresh491(p:any){
  const opt=p.options||display500()
  const s=p.layout||headerLayout556(!!p.small)
  const state=p.state||snapshotStyle556(p.stamp,p.health||0)
  const {valid,color,fill}=state
  const mini=s.small,button=p.action!=null,readOnly=p.action===3
  const showTime=opt.clock&&(!button||!mini)
  if(!button&&!opt.dot&&!showTime)return null
  const Relative=showTime&&valid&&dateLabel770()
  const moving=Relative&&relative491()
  const date=new Date(p.stamp)
  const time=valid?[date.getHours(),date.getMinutes()].map(x=>String(x).padStart(2,'0')).join(':'):'无数据'
  const font=s.tiny?8:s.narrow?9:s.wide?11:s.roomy?10:9.5
  const icon=mini?12:s.narrow?10:s.roomy?12:11
  const dot=mini&&!button
  const glyph=button?(p.action===2?'arrow.up.right':'arrow.clockwise'):dot?'circle.fill':'clock.arrow.circlepath'
  const symbolSize=button?icon:dot?4:8
  const showIcon=!readOnly&&(button?opt.dot||!showTime||p.action===2:opt.dot)
  const caption=showTime&&valid&&!!p.source&&!s.narrow&&(!moving||s.roomy)&&!readOnly
  const pad=s.narrow||moving?2:s.roomy?4:3
  const status=color===blue?green:color
  const timerWidth=mini?s.tiny?30:33:s.tight?34:s.narrow?36:s.roomy?38:37
  return <HStack spacing={dot?1:s.narrow||caption&&moving?2:3} frame={button?(showTime?{height:22}:{width:22,height:22}):undefined} padding={button&&showTime?{horizontal:pad}:undefined} background={button&&!readOnly&&(!showTime||color!==blue)?pill814(fill):undefined}>
    {button&&!mini&&showTime&&opt.dot?freshnessDot47(status):null}
    {readOnly?<Text font={8} lineLimit={1} foregroundStyle={muted}>只读</Text>:null}
    {caption?<Text font={moving?8:8.5} fontWeight="medium" foregroundStyle={color} lineLimit={1} minScaleFactor={.75}>{p.source}</Text>:null}
    {showIcon?<Image systemName={glyph} font={symbolSize} foregroundStyle={dot?status:color} frame={{width:symbolSize,height:button?14:10}}/>:null}
    {!showTime?null:moving?<Relative date={date} style="timer" monospacedDigit font={font} fontWeight="semibold" foregroundStyle={color} lineLimit={1} minScaleFactor={0.65} frame={{width:timerWidth}}/>:
      <Text font={font} fontWeight="semibold" monospacedDigit foregroundStyle={color} lineLimit={1} minScaleFactor={0.72}>{time}</Text>}
    {moving&&!s.tight?<Text font={8} foregroundStyle={color} lineLimit={1}>前</Text>:null}
  </HStack>
}
export function PanelHeader(p:any){
  const mode531=controlMode(),mini=!!p.small,health=p.health||0
  // Header time describes the counters. Intent receipts always identify the original frame.
  const counters=!mini&&p.counterAt680!=null
  const shown=counters&&p.counterAt680||p.stamp
  const s=headerLayout556(mini),options=display500(),state=snapshotStyle556(shown,health)
  const version=options.version?<Text font={s.tiny?6.5:s.wide?9:7.5} fontWeight="medium" lineLimit={1} minScaleFactor={0.76} frame={{width:s.version}} foregroundStyle={ink}>{radarLabel}</Text>:null
  const nameFont=s.tiny?9.5:s.wide?13:s.title===60?10.5:ui542.brand
  const markSize=s.tiny?10:s.narrow?11:s.wide?15:13
  const brand=<HStack spacing={s.narrow?2:3}>
    {s.wave?<Image systemName="waveform.path.ecg" font={markSize-1} frame={{width:markSize,height:16}} foregroundStyle={blue}/>:null}
    <Text font={nameFont} fontWeight="bold" foregroundStyle={ink} lineLimit={1} frame={{width:s.title}} minScaleFactor={p.mark?0.6:0.78}>{p.instanceCode||(p.mark?'Loon Radar '+p.mark.slice(0,2):'Loon Radar')}</Text>
    {version&&state.warning?<VStack spacing={0} frame={{width:s.version,height:22}}>
      {version}
      <Text font={s.tiny?6.5:7.5} fontWeight="semibold" lineLimit={1} minScaleFactor={.76} foregroundStyle={state.color}>{state.warning}</Text>
    </VStack>:version}
  </HStack>
  const refresh=()=><Fresh491 action={mode531} layout={s} options={options} state={state} health={health} stamp={shown} source={counters?(p.counterAt680?'统计':'快照'):''}/>
  const snapshot=tapControl('base',()=><Button intent={Base532Intent({family:String((Runtime as any).Widget?.family||'systemLarge'),slot:p.slot||'默认',stamp:Number(p.stamp)||0,frame:Number(p.frame532)||0})} buttonStyle="plain">{refresh()}</Button>,refresh)
  const clock=p.preparedClock813??<TunnelClock clock813={p.clock813} layout={s} startedAt={p.startedAt} seconds={p.uptime} stamp={p.tunnelStamp??p.stamp} health={p.tunnelHealth??health}/>
  const modeColor=modeTint556(p.mode)
  const label=<Text font={s.micro?7.2:s.tiny?8:mini?8.6:s.narrow?9:s.wide?11:9.6} fontWeight="medium" foregroundStyle={modeColor} lineLimit={1} minScaleFactor={0.75} frame={{width:s.mode}}>{p.mode}</Text>
  if(mini){
    const show=options.clock||options.dot
    return <VStack spacing={s.tiny?3:5}>
      <HStack spacing={2}>{brand}<Spacer minLength={0}/>{snapshot}</HStack>
      <HStack spacing={1}>
        {label}<Spacer minLength={0}/>{clock}
        {show?<Spacer minLength={0}/>:null}
        {show?<Fresh491 layout={s} options={options} state={state} health={health} stamp={p.stamp}/>:null}
      </HStack>
    </VStack>
  }
  return <HStack spacing={counters&&!s.wide?Math.min(s.spacing,3):s.spacing}>
    {brand}{snapshot}<Spacer minLength={0}/>
    {clock}
    {p.locked815||mode531===3?label:<Link url="loon://"><HStack spacing={2} frame={{height:22}}>
      {label}<Image systemName="chevron.right" font={s.narrow?7:8} foregroundStyle={modeColor} frame={{width:s.narrow?5:6,height:10}}/>
    </HStack></Link>}
    {mode531!==3?<Link url={p.setupURL}><Image systemName="gearshape" font={s.narrow?12:13} foregroundStyle={muted} frame={{width:s.roomy?22:20,height:22}}/></Link>:null}
  </HStack>
}
// Root policy shared with the p1 data card. Preserve the native modifier
// order and direct child list of each layout, including the live clock.
export function portraitColumn814(canvas:JSX.Element,spacing:number,inset:number,standard?:{instant:boolean}){
  const frame={maxWidth:'infinity' as const,maxHeight:'infinity' as const}
  if(!standard)return {spacing,padding:inset,frame,background:canvas}
  return {...(standard.instant?{contentTransition:'identity' as const}:{}),
    spacing,padding:{horizontal:12,vertical:inset},background:canvas,frame:{...frame,alignment:'center' as const}}
}


let selected531:number|undefined
export function resetControls531(mode?:number){selected531=mode}
export function controlMode(){
 if(selected531!==undefined)return selected531
 return selected531=readControls531()
}
function readControls531(){
 const w=(Runtime as any).Widget
 if(w?.family!=='systemExtraLargePortrait')return openTap()?1:0
 return controls531()||0
}
export function tapControl(key:string,native:()=>any,content:()=>any){
 const mode=controlMode()
 if(mode===3)return content()
 if(!mode||mode===1&&(key==='base'||key==='board'))return native()
 const name=(Script as any).name||(Script as any).metadata?.name||'Loon Radar Share 504'
 const url=Script.createRunURLScheme(name,{view:'tap',task:key})
 return <Link url={url}>{content()}</Link>
}
