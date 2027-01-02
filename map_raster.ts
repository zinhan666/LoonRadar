import type {Atlas061} from './radar'
// Only the foreground entry point imports the rasterizer.
// One passive atlas layer. Decode exactly the same clipped paths as the native
// renderer. Palette indices are shared across both appearances. There are no
// labels, identifiers, user measurements or external images in this layer.
type Pen813={move:(p:Point813)=>void,addLine:(p:Point813)=>void,addQuadCurve:(p:Point813,c:Point813)=>void}
type Point813={x:number,y:number}
type Color813=string|{light:string,dark:string}
type Paint813=(path:(p:Pen813)=>void,fill:Color813,stroke:Color813,width:number)=>void
function tile813(w:number,h:number,dx:number,dy:number,sea:Color813,draw:(paint:Paint813)=>void){
  const width=Math.round(w*2),height=Math.round(h*2)
  if(!(width>=80&&height>=80&&width<=540&&height<=260&&width*height<=123000))return
  // 2x2 coverage at 2 pixels/point. Max 492000 bytes. A separate output has
  // only one byte per pixel. The atlas is never redrawn
  // on a cache hit. No asynchronous image renderer or JS timer is needed.
  const W=width*2,H=height*2,kx=W/w,ky=H/h,start=Date.now()
  const mask=new Uint8Array(W*H)
  const colors:Color813[]=[sea]
  const index=(c:Color813)=>{
    if(c==='clear')return -1
    let n=colors.indexOf(c)
    if(n<0)n=colors.push(c)-1
    if(n>=16)throw Error('色板')
    return n
  }
  let edges=0
  draw((path,fill,stroke,size)=>{
    if(Date.now()-start>100)throw Error('地形时间')
    const f=index(fill),s=index(stroke),r=size*(kx+ky)*.25
    // Use half-open scanline intersections and the nonzero winding rule.
    const bins:number[][]=[],lines:number[]=[]
    let x=0,y=0,ox=0,oy=0,open=false
    function line(u:number,v:number,close=false){
      if(++edges>12000)throw Error('地形容量')
      if(!close&&s>=0)lines.push(x,y,u,v)
      if(f>=0&&y!==v){
        const lo=Math.max(0,Math.ceil(Math.min(y,v)-.5)),hi=Math.min(H,Math.ceil(Math.max(y,v)-.5))
        const m=(u-x)/(v-y)
        for(let j=lo;j<hi;++j){
          const a=Math.min(W,Math.max(0,Math.ceil(x+(j+.5-y)*m-.5)))
          ;(bins[j]||(bins[j]=[])).push(2*a+(v>y?1:0))
        }
      }
      x=u;y=v
    }
    const end=()=>{if(open&&f>=0&&(x!==ox||y!==oy))line(ox,oy,true)}
    path({
      move(p){end();x=ox=kx*(p.x+dx);y=oy=ky*(p.y+dy);open=true},
      addLine(p){line(kx*(p.x+dx),ky*(p.y+dy))},
      addQuadCurve(p,c){
        const a=x,b=y,u=kx*(p.x+dx),v=ky*(p.y+dy)
        const cx=kx*(c.x+dx),cy=ky*(c.y+dy)
        const n=Math.min(32,Math.ceil(Math.sqrt(Math.max(Math.abs(a-2*cx+u),Math.abs(b-2*cy+v)))))
        for(let j=1;j<n;++j){
          const t=j/n,q=1-t
          line(q*q*a+2*q*t*cx+t*t*u,q*q*b+2*q*t*cy+t*t*v)
        }
        line(u,v)
      }
    })
    end()
    if(f>=0)bins.forEach((xs,j)=>{
      xs.sort((a,b)=>a-b)
      let winding=0,last=0
      for(const edge of xs){
        const i=edge>>1
        if(winding&&i>last)mask.fill(f,j*W+last,j*W+i)
        winding+=edge&1?1:-1
        last=i
      }
    })
    // Each segment is a capsule. The union gives round caps and joins.
    for(let i=0;i<lines.length;i+=4){
      const a=lines[i],b=lines[i+1],u=lines[i+2],v=lines[i+3]
      const lo=Math.max(0,Math.ceil(Math.min(a,u)-r-.5)),hi=Math.min(W-1,Math.floor(Math.max(a,u)+r-.5))
      const top=Math.max(0,Math.ceil(Math.min(b,v)-r-.5)),bottom=Math.min(H-1,Math.floor(Math.max(b,v)+r-.5))
      const vx=u-a,vy=v-b,R=r*r,d=vx*vx+vy*vy
      for(let j=top;j<=bottom;j++){
        const py=j+.5-b
        for(let m=lo;m<=hi;m++){
          const px=m+.5-a,t=d?Math.max(0,Math.min(1,(px*vx+py*vy)/d)):0
          const ex=px-t*vx,ey=py-t*vy
          if(ex*ex+ey*ey<=R)mask[j*W+m]=s
        }
      }
    }
  })
  if(colors.length<=1)return
  // The common solid colors stay at their own indices. Mix only boundary
  // pixels and reuse palette entries for all permutations of four samples.
  const codes:number[]=colors.map((_,i)=>i*0x1111)
  const blends=new Map<number,number>()
  // Reuse the coverage mask. Each result is stored after reading its four
  // source samples. The output index never exceeds the second source byte.
  const scan=mask.subarray(0,(width+1)*height)
  for(let j=0;j<height;j++){
    for(let i=0,p=j*W*2,o=j*(width+1)+1;i<width;i++,p+=2,o++){
      let a=mask[p],b=mask[p+1],c=mask[p+W],d=mask[p+W+1]
      if(a===b&&a===c&&a===d){scan[o]=a;continue}
      let t:number
      if(a>b){t=a;a=b;b=t}
      if(c>d){t=c;c=d;d=t}
      if(a>c){t=a;a=c;c=t}
      if(b>d){t=b;b=d;d=t}
      if(b>c){t=b;b=c;c=t}
      const key=(a<<12)|(b<<8)|(c<<4)|d
      let id=blends.get(key)
      if(id==null){
        if(codes.length===256)id=b===c||a===b?b:c
        else{ id=codes.push(key)-1;blends.set(key,id) }
      }
      scan[o]=id
    }
    // The first filter byte overlaps the top-left source sample.
    scan[j*(width+1)]=0
  }
  const palette=(dark:boolean)=>{
    const rgb=colors.map(v=>parseInt((typeof v==='string'?v:dark?v.dark:v.light).slice(1),16))
    const out=new Uint8Array(3*codes.length)
    codes.forEach((q,i)=>{
      for(let j=0;j<3;j++){
        const ch=(k:number)=>(rgb[(q>>k)&15]>>((2-j)*8))&255
        out[i*3+j]=(ch(0)+ch(4)+ch(8)+ch(12)+2)>>2
      }
    })
    return out
  }
  return png813(width,height,scan,palette(false),palette(true),mask)
}
// An indexed PNG with at most two stored DEFLATE blocks. Bounded memory,
// no dependency on the host's compression wrapper. The second appearance
// differs only in PLTE. The pixel stream and all other chunks are identical.
function png813(w:number,h:number,scan:Uint8Array,light:Uint8Array,dark:Uint8Array,work:Uint8Array){
  const size=scan.length
  // Raw blocks use the disjoint tail of the same mask. Keep each final
  // PNG on its own exact-length buffer when crossing the native boundary.
  const limit=size*2+6+5*Math.ceil(size/65535)
  if(limit>work.length)throw Error('地形尺寸')
  const raw=work.subarray(size,limit)
  raw[0]=120;raw[1]=1
  let p=2,a=1,b=0
  for(let i=0;i<size;){
    const n=Math.min(size-i,65535)
    raw[p++]=i+n===size?1:0
    raw[p++]=n;raw[p++]=n>>8;raw[p++]=~n;raw[p++]=~n>>8
    raw.set(scan.subarray(i,i+n),p);p+=n
    for(const end=i+n;i<end;i++){
      a+=scan[i];if(a>=65521)a-=65521
      b+=a;if(b>=65521)b-=65521
    }
  }
  raw[p++]=b>>8;raw[p++]=b;raw[p++]=a>>8;raw[p++]=a
  const table=new Uint32Array(256)
  for(let i=0;i<256;i++){
    let c=i
    for(let j=0;j<8;j++)c=(c>>>1)^(c&1?0xedb88320:0)
    table[i]=c
  }
  let out=new Uint8Array(8+4*12+13+light.length+raw.length)
  out.set([137,80,78,71,13,10,26,10]);p=8
  const u32=(v:number)=>{out[p++]=v>>>24;out[p++]=v>>>16;out[p++]=v>>>8;out[p++]=v}
  const chunk=(name:string,body:Uint8Array)=>{
    u32(body.length)
    const start=p
    for(let i=0;i<4;i++)out[p++]=name.charCodeAt(i)
    out.set(body,p);p+=body.length
    let c=-1
    for(let i=start;i<p;i++)c=(c>>>8)^table[(c^out[i])&255]
    u32(~c)
  }
  chunk('IHDR',new Uint8Array([0,0,w>>8,w,0,0,h>>8,h,8,3,0,0,0]))
  const pos=p
  chunk('PLTE',light);chunk('IDAT',raw);chunk('IEND',new Uint8Array(0))
  const first=out
  out=first.slice();p=pos;chunk('PLTE',dark)
  return {light:first,dark:out}
}

export function raster061(data:Atlas061,canvas:number,h:number,dw:number,offset:Point813){
 const dh=dw
 const ink=(light:string,dark:string)=>({light,dark})
 const land=ink('#D4E9D4','#28504D'),town=ink('#F4F1E9','#3B5365'),sea=ink('#ABD8F4','#102C40')
 const coast=ink('#78B4D1','#4A8297'),road=ink('#FFFFFF','#8FAFC0'),casing=ink('#BC945A','#172E41')
 // A run outside a common clip edge cannot affect the visible polygon or
 // winding. Keep its two end pairs intact for the neighbouring quadratics.
 const unit=dw/511
 const x0=((dw-canvas)/2-offset.x-3)/unit,x1=x0+(canvas+6)/unit
 const y0=((dh-h)/2-offset.y-3)/unit,y1=y0+(h+6)/unit
 const trim=(run:string)=>{
   let edge=0,first=0,copy=0,out=''
   for(let i=0;i<=run.length;i+=3){
     const a=run.charCodeAt(i)-33,b=run.charCodeAt(i+1)-33
     const x=(a<<3)|(b>>3),y=((b&7)<<6)|(run.charCodeAt(i+2)-33)
     const side=i===run.length?0:(x<x0?1:x>x1?2:0)|(y<y0?4:y>y1?8:0)
     if(edge&side){edge&=side;continue}
     if(edge){
       if(!first&&i===run.length)return ''
       if(i-first>12){out+=run.slice(copy,first+6);copy=i-6}
     }
     edge=side;first=i
   }
   return copy?out+run.slice(copy):run
 }
 return tile813(canvas,h,(canvas-dw)/2+offset.x,(h-dh)/2+offset.y,sea,paint813=>{
 const layer=(path:string,fill:any,stroke:any,lineWidth:number)=>{
  if(!path)return null
  const draw=(p:any)=>{
   const step=3,band=path===data.depth||path===data.relief
   const curves=typeof p.addQuadCurve==='function'
   // Replace only near-straight quadratic arcs in both native half-maps.
   // Keep endpoints and drawing order, including closed contours. A control
   // within 0.64 pt of the chord bounds the arc deviation to 0.32 pt.
   const slim=curves
   // Bound the precision of the native half-map command stream only.
   // Compute clipping and the quadratic/line decision on full precision.
   const emit=(v:{x:number,y:number})=>slim?
     {x:Math.round(v.x*1000)/1000,y:Math.round(v.y*1000)/1000}:v
   // Pair only neighbouring segments within a single contour. Control
   // points inside this strip bound both Béziers by the convex hull rule.
   let anchor:any,tail:any,control:any
   const flush809=()=>{
     if(!tail)return
     if(control)p.addQuadCurve(tail,control);else p.addLine(tail)
     anchor=tail;tail=control=undefined
   }
   const segment809=(to:any,c?:any)=>{
     if(!slim){if(c)p.addQuadCurve(to,c);else p.addLine(to);return}
     if(tail){
       const dx=to.x-anchor.x,dy=to.y-anchor.y,len=dx*dx+dy*dy
       let previous=0
       const inside=(q:any)=>{
         if(!q)return true
         const u=q.x-anchor.x,v=q.y-anchor.y,s=u*dx+v*dy,d=u*dy-v*dx
         if(s<previous||s>len||d*d>.1225*len)return false
         previous=s;return true
       }
       if(len>0&&inside(control)&&inside(tail)&&inside(c)){
         p.addLine(to);anchor=to;tail=control=undefined;return
       }
       flush809()
     }
     tail=to;control=c
   }
   let start:any
   for(const raw of path.split('{')){
    const run=trim(raw)
    let prev:any=null
    for(let j=0;j<run.length;j+=step){
    const a=run.charCodeAt(j)-33,b=run.charCodeAt(j+1)-33
    const x=((a<<3)|(b>>3))/511,y=(((b&7)<<6)|(run.charCodeAt(j+2)-33))/511
    const v={x:x*dw,y:y*dh}
    if(!prev){anchor=emit(v);p.move(anchor);start=v}
    else if(!curves)p.addLine(v)
    else {
      // One quadratic per vertex. Leave the clipped edges and long segments straight.
      const close=band||Math.abs(prev.x-v.x)+Math.abs(prev.y-v.y)<dw*.088
      const edge=prev.x===0||prev.x===dw||prev.y===0||prev.y===dh
      const t=j===step||edge||!close?0:band?.5:.44
      if(t){
        const end={x:prev.x+(v.x-prev.x)*t,y:prev.y+(v.y-prev.y)*t}
        let line=false
        if(slim){
          const dx=end.x-start.x,dy=end.y-start.y,vx=prev.x-start.x,vy=prev.y-start.y
          const len=dx*dx+dy*dy,cross=vx*dy-vy*dx,dot=vx*dx+vy*dy
          line=len>0&&dot>=0&&dot<=len&&cross*cross<=.4096*len
        }
        segment809(emit(end),line?undefined:emit(prev))
        start=end
      }else if(j>step){segment809(emit(prev));start=prev}
      if(j+step===run.length)segment809(emit(v))
    }
    prev=v
    }
    flush809()
   }
  }
  paint813(draw,fill,stroke,lineWidth)
 }
   layer(data.depth,ink('#99CEEE','#0A2035'),'clear',0)
   layer(data.land,land,coast,.58)
   layer(data.relief,ink('#B7DCBD','#36605A'),'clear',0)
   layer(data.urban,town,ink('#E2E4D6','#465F70'),.31)
   layer(data.lakes,sea,coast,.4)
   layer(data.water,'clear',ink('#79BFEB','#437D9E'),.9)
   layer(data.divisions,'clear',ink('#B2BEAE','#506667'),.45)
   layer(data.rail,'clear',ink('#ACA6A0','#62798E'),.51)
   layer(data.roads,'clear',casing,1.38)
   layer(data.roads,'clear',road,.74)
 })
}
