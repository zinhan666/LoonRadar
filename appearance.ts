// Display preferences are independent of the route, data and map settings.
import {get, memo} from './storage'
import type {Color, DynamicShapeStyle, LinearGradient} from 'scripting'

type Hex = `#${string}`
// Semantic fills are shared by all widget sizes and the settings views.
// Keep the existing preset identifier: saved background and mode colours win.
export const glacier38={
  exit:{light:'#E4F3FA',dark:'#173347'},
  metrics:{light:'#E4F0FC',dark:'#203D57'},
  track:{light:'#A7C1E1',dark:'#40597A'},
  card:{light:'#F2F7FB',dark:'#1A3043'},
  media:{light:'#E8F1FC',dark:'#192F49'},
  ai:{light:'#E3F5EF',dark:'#123A39'},
  chip:{light:'#CEE3F8',dark:'#254664'},
  positive:{light:'#D5EFEA',dark:'#194540'},
  soft:{light:'#D9E8FA',dark:'#294261'},
  line:{light:'#C6DAEA',dark:'#33516B'},
  ink:{light:'#182C43',dark:'#EDF5F8'},
  muted:{light:'#485E74',dark:'#BDCFDE'},
  blue:{light:'#315D9E',dark:'#A7C9FF'},
  green:{light:'#08665E',dark:'#69DCC2'},
  amber:{light:'#864719',dark:'#F0B47B'},
  red:{light:'#A6374A',dark:'#FF97A5'},
  selected:{light:'#3159A5',dark:'#325E96'}
} as const
export type Theme35 = {
  scheme:'auto'|'light'|'dark'
  widget:Hex
  widgetEnd:Hex|null
  linked:boolean
  page:Hex
  pageEnd:Hex|null
  direct:Hex
  rule:Hex
  proxy:Hex
}
const bay057='#08776C'
export const swatches35 = [
  ['冰川','#5964CC'], ['淡紫','#B39AEA'], ['暖橙','#F58B29'], ['天空蓝','#3585EA'],
  ['薄荷绿','#24B78A'], ['葡萄紫','#8652EE'], ['石墨灰','#777687'], ['暖瓷海湾',bay057]
] as const
export function backgroundName060(t:Theme35,page=false){
  if(page&&t.linked)return '跟随小组件'
  if(page?t.pageEnd:t.widgetEnd)return '自定义渐变'
  const base=page?t.page:t.widget
  return swatches35.find(([,color])=>color===base)?.[0]??'自定义纯色'
}
export const default35:Theme35 = {
  scheme:'auto',widget:'#5964CC',widgetEnd:null,linked:true,page:'#B39AEA',pageEnd:null,
  direct:'#2680EC',rule:'#4161AF',proxy:'#F23E66'
}
const appearanceKey='manual451.appearance35'
const hex=(channels:number[])=>('#'+channels.map(n=>Math.round(n).toString(16).padStart(2,'0')).join('').toUpperCase()) as Hex
export function picked35(value:Color|string|undefined):Hex|undefined{
  if(typeof value!=='string'||value.length>80)return
  const v=value.trim()
  if(/^#[\da-f]{6}([\da-f]{2})?$/i.test(v))return v.slice(0,7).toUpperCase() as Hex
  if(/^#[\da-f]{3}$/i.test(v))return ('#'+[...v.slice(1)].map(c=>c+c).join('')).toUpperCase() as Hex
  const m=/^rgba?\(\s*([.\d]+)\s*,\s*([.\d]+)\s*,\s*([.\d]+)\s*(?:,\s*[.\d]+\s*)?\)$/i.exec(v)
  if(m){
    const rgb=m.slice(1,4).map(Number)
    if(rgb.every(n=>n>=0&&n<=255))return hex(rgb)
  }
  const hsl=/^hsla?\(\s*([+-]?[\d.]+)(?:deg)?\s*,\s*([\d.]+)%\s*,\s*([\d.]+)%\s*(?:,\s*[\d.]+\s*)?\)$/i.exec(v)
  if(hsl){
    const [h,s,l]=hsl.slice(1,4).map(Number)
    if(!Number.isFinite(h)||!(s>=0&&s<=100&&l>=0&&l<=100))return
    const a=s/100*Math.min(l/100,1-l/100)
    return hex([0,8,4].map(n=>{
      const k=(n+(h%360)/30+12)%12
      return 255*(l/100-a*Math.max(-1,Math.min(k-3,9-k,1)))
    }))
  }
  const names:Record<string,Hex>={red:'#FF0000',green:'#00A851',blue:'#007AFF',purple:'#8652EE',pink:'#F23E66',orange:'#FF8000',yellow:'#FFDD00',black:'#000000',white:'#FFFFFF',gray:'#808080',teal:'#199E97',cyan:'#00FFFF',brown:'#A2845E',mint:'#24B78A',indigo:'#5856D6',magenta:'#FF00FF'}
  const key=v.replace(/^system/i,'').toLowerCase()
  if(Object.prototype.hasOwnProperty.call(names,key))return names[key]
}
export function readTheme35():Theme35{
  const raw=get(appearanceKey)
  if(!raw||typeof raw!=='object')return {...default35}
  const value={...default35}
  if(raw.scheme==='light'||raw.scheme==='dark')value.scheme=raw.scheme
  value.linked=raw.linked!==false
  for(const k of ['widget','page','direct','rule','proxy'] as const)value[k]=picked35(raw[k])||default35[k]
  for(const k of ['widgetEnd','pageEnd'] as const)value[k]=picked35(raw[k])||null
  return value
}
export function saveTheme35(next:Theme35){
  if(!memo(appearanceKey,next))return false
  const saved=readTheme35()
  if(!(Object.keys(default35) as (keyof Theme35)[]).every(k=>saved[k]===next[k]))return false
  current=saved
  return true
}
// Internal colours are validated six-digit RGB. Keep channels numeric until
// the final output, rounding each step exactly as the original blend did.
const rgb057=(color:Hex)=>parseInt(color.slice(1),16)
const css057=(rgb:number)=>('#'+rgb.toString(16).padStart(6,'0').toUpperCase()) as Hex
function blend057(base:number,accent:number,amount:number){
  const r=base>>16,g=(base>>8)&255,b=base&255
  return (Math.round(r+((accent>>16)-r)*amount)<<16)|
    (Math.round(g+(((accent>>8)&255)-g)*amount)<<8)|
    Math.round(b+((accent&255)-b)*amount)
}
function mix(base:Hex,accent:Hex,amount:number){
  return css057(blend057(rgb057(base),rgb057(accent),amount))
}
// Reuse existing colour keys. Explicit second colours keep custom gradients.
const coast057={
  ...glacier38,
  exit:{light:'#FFFBF5',dark:'#193039'},metrics:{light:'#E3F3F0',dark:'#1D3B42'},
  card:{light:'#F9FCFB',dark:'#182D38'},track:{light:'#A2CFC9',dark:'#446065'},
  media:{light:'#EAF4FF',dark:'#19354C'},ai:{light:'#E5F7F0',dark:'#153D39'},
  chip:{light:'#D9F1EA',dark:'#214740'},soft:{light:'#E0F2ED',dark:'#21423F'},
  line:{light:'#C7DFDC',dark:'#38565B'},blue:{light:'#07685F',dark:'#73E2CE'},
  selected:{light:bay057,dark:'#106B63'}
} as const

export function palette056(t:Theme35,page=false){
  const own=page&&!t.linked
  const first=own?t.page:t.widget,last=(own?t.pageEnd:t.widgetEnd)||first
  if(first===default35.widget&&first===last)return glacier38
  if(first===bay057&&!(own?t.pageEnd:t.widgetEnd))return coast057
  const mid=first===last?first:mix(first,last,.5)
  // Keep the custom canvas and light surfaces intact. Dark content
  // stays close to the base hue even with a complementary second colour.
  const night=first===last?first:mix(first,last,.14)
  const fill=(color:Hex,light:number,dark:number,shade=color)=>({
    light:mix('#FFFFFF',color,light),dark:mix('#101421',shade,dark)
  })
  const accent=modeInk35(first)
  return {...glacier38,exit:fill(first,.12,.17),metrics:fill(mid,.14,.19,night),
    card:fill(mid,.065,.115,night),media:{
      light:mix('#EAF4FF',first,.045),dark:mix('#172F49',first,.055)
    },ai:{
      light:mix('#E5F7F0',last,.045),dark:mix('#123737',night,.055)
    },
    chip:fill(first,.145,.21),soft:fill(mid,.135,.18,night),line:fill(mid,.25,.27,night),
    track:fill(mid,.32,.31,night),blue:accent,selected:{light:accent.light,dark:accent.light}}
}
export function canvas35(theme:Theme35,page=false,compact=false):DynamicShapeStyle|LinearGradient{
  const own=page&&!theme.linked, first=own?theme.page:theme.widget,last=(own?theme.pageEnd:theme.widgetEnd)||first
  const gradient=(...colors:Hex[]):Extract<LinearGradient,{colors:Color[]}>=>({colors,startPoint:{x:0,y:0},endPoint:{x:1,y:1}})
  // Fixed gradients need no colour conversion during a widget refresh.
  const preset=first===default35.widget&&last===first?
    {light:['#DCE8F8','#D7E9F4','#DDF2EF'],dark:['#102139','#102030','#103136']} as const:
    first===bay057&&!(own?theme.pageEnd:theme.widgetEnd)?
    {light:['#FFF8EE','#F5F9F5','#DDF3EF'],dark:['#20242B','#15272F','#102D32']} as const:null
  let light:ReturnType<typeof gradient>,dark:ReturnType<typeof gradient>
  if(preset){
    light=gradient(...preset.light)
    dark=gradient(...preset.dark)
  }else{
    const lightEnd=mix('#FBFBFF',last,.17)
    const darkStart=mix('#110E1B',first,compact ? .38 : .25)
    light=gradient(mix('#FFFFFF',first,.065),luminance(lightEnd)<.69?mix('#FBFBFF',last,.13):lightEnd)
    dark=gradient(luminance(darkStart)>.04?mix('#110E1B',first,.155):darkStart,mix('#0D0D13',last,compact ? .115 : .055))
  }
  // A widget host may render its background outside the content environment.
  return theme.scheme==='dark'?dark:theme.scheme==='light'?light:{light,dark}
}
export function scheme35(t:Theme35){return t.scheme==='auto'?undefined:t.scheme}
export function environment35(t:Theme35){
  return t.scheme==='auto'?undefined:{colorScheme:t.scheme}
}
// Bound the ink luminance, including custom white, black and saturated colors.
function linear057(x:number){
  return x<=10?x/3294.6:((x/255+.055)/1.055)**2.4
}
function brightness057(rgb:number){
  return .2126*linear057(rgb>>16)+.7152*linear057((rgb>>8)&255)+.0722*linear057(rgb&255)
}
function luminance(c:Hex){return brightness057(rgb057(c))}
// Choose the higher-contrast checkmark for an opaque preset swatch.
export function swatchInk39(color:Hex){
  return luminance(color)>.17913?'#000000' as const:'#FFFFFF' as const
}
export function modeInk35(hex:Hex){
  const original=rgb057(hex)
  let light=original,dark=original
  for(let n=0;n<12&&brightness057(light)>.112;n++)light=blend057(light,0x120E1C,.12)
  for(let n=0;n<12&&brightness057(dark)<.365;n++)dark=blend057(dark,0xFFFFFF,.16)
  return {light:light===original?hex:css057(light),dark:dark===original?hex:css057(dark)}
}
let current:Theme35|undefined
export function appearance35(refresh=false){if(refresh||!current)current=readTheme35();return current}
