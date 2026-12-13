/*TMM-W323 MP4*/
function vmMux(V,A){
 // V:{w,h,fps,desc:Uint8Array(avcC),s:[{d:Uint8Array,k:bool}]} A:{sr,ch,desc:Uint8Array(ASC),s:[Uint8Array]}|null
 const u32=n=>[(n>>>24)&255,(n>>>16)&255,(n>>>8)&255,n&255],u16=n=>[(n>>8)&255,n&255],str=s=>[...s].map(c=>c.charCodeAt(0));
 const box=(t,...p)=>{const b=[].concat(...p.map(x=>x instanceof Uint8Array?Array.from(x):x));return [...u32(8+b.length),...str(t),...b]};
 const full=(t,v,f,...p)=>box(t,[v,(f>>16)&255,(f>>8)&255,f&255],...p);
 const MAT=[0,1,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0, 0,1,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0, 64,0,0,0].slice(0,0);
 const matrix=[...u32(0x10000),...u32(0),...u32(0),...u32(0),...u32(0x10000),...u32(0),...u32(0),...u32(0),...u32(0x40000000)];
 const VT=90000,vd=Math.round(VT/V.fps),vdur=V.s.length*vd,vsec=vdur/VT;
 const asec=A?A.s.length*1024/A.sr:0,MT=1000,mdur=Math.round(Math.max(vsec,asec)*MT);
 const vsz=V.s.reduce((a,x)=>a+x.d.length,0),asz=A?A.s.reduce((a,x)=>a+x.length,0):0;
 const dinf=box('dinf',full('dref',0,0,u32(1),full('url ',0,1)));
 const stsc=full('stsc',0,0,u32(1),u32(1),u32(1),u32(1));
 const build=(vOff,aOff)=>{
  let o=vOff;const vco=V.s.map(x=>{const r=o;o+=x.d.length;return r});o=aOff;const aco=A?A.s.map(x=>{const r=o;o+=x.length;return r}):[];
  const keys=V.s.map((x,i)=>x.k?i+1:0).filter(Boolean);
  const avc1=box('avc1',[0,0,0,0,0,0],u16(1),new Array(16).fill(0),u16(V.w),u16(V.h),u32(0x00480000),u32(0x00480000),u32(0),u16(1),new Array(32).fill(0),u16(0x18),u16(0xffff),box('avcC',V.desc));
  const vtrak=box('trak',full('tkhd',0,3,u32(0),u32(0),u32(1),u32(0),u32(Math.round(vsec*MT)),u32(0),u32(0),u16(0),u16(0),u16(0),u16(0),matrix,u32(V.w<<16),u32(V.h<<16)),
   box('mdia',full('mdhd',0,0,u32(0),u32(0),u32(VT),u32(vdur),u16(0x55c4),u16(0)),full('hdlr',0,0,u32(0),str('vide'),u32(0),u32(0),u32(0),str('VideoHandler'),[0]),
    box('minf',full('vmhd',0,1,u16(0),u16(0),u16(0),u16(0)),dinf,box('stbl',full('stsd',0,0,u32(1),avc1),full('stts',0,0,u32(1),u32(V.s.length),u32(vd)),full('stss',0,0,u32(keys.length),...keys.map(u32)),stsc,full('stsz',0,0,u32(0),u32(V.s.length),...V.s.map(x=>u32(x.d.length))),full('stco',0,0,u32(vco.length),...vco.map(u32))))));
  let atrak=[];if(A){const asc=Array.from(A.desc),dsi=[5,asc.length,...asc],dcd=[4,13+dsi.length,0x40,0x15,0,0,0,...u32(192000),...u32(192000),...dsi],esd=[3,3+dcd.length+3,0,1,0,...dcd,6,1,2];
   const mp4a=box('mp4a',[0,0,0,0,0,0],u16(1),u32(0),u32(0),u16(A.ch),u16(16),u16(0),u16(0),u32(A.sr<<16>>>0),full('esds',0,0,esd));
   atrak=box('trak',full('tkhd',0,3,u32(0),u32(0),u32(2),u32(0),u32(Math.round(asec*MT)),u32(0),u32(0),u16(0),u16(0),u16(0x0100),u16(0),matrix,u32(0),u32(0)),
    box('mdia',full('mdhd',0,0,u32(0),u32(0),u32(A.sr),u32(A.s.length*1024),u16(0x55c4),u16(0)),full('hdlr',0,0,u32(0),str('soun'),u32(0),u32(0),u32(0),str('SoundHandler'),[0]),
     box('minf',full('smhd',0,0,u16(0),u16(0)),dinf,box('stbl',full('stsd',0,0,u32(1),mp4a),full('stts',0,0,u32(1),u32(A.s.length),u32(1024)),stsc,full('stsz',0,0,u32(0),u32(A.s.length),...A.s.map(x=>u32(x.length))),full('stco',0,0,u32(aco.length),...aco.map(u32))))))}
  return box('moov',full('mvhd',0,0,u32(0),u32(0),u32(MT),u32(mdur),u32(0x10000),u16(0x100),new Array(10).fill(0),matrix,new Array(24).fill(0),u32(A?3:2)),vtrak,atrak)};
 const ftyp=box('ftyp',str('isom'),u32(512),str('isom'),str('iso2'),str('avc1'),str('mp41'));
 const msz=build(0,0).length,base=ftyp.length+msz+8,moov=build(base,base+vsz);
 const out=new Uint8Array(ftyp.length+moov.length+8+vsz+asz);let p=0;out.set(ftyp,p);p+=ftyp.length;out.set(moov,p);p+=moov.length;out.set([...u32(8+vsz+asz),...str('mdat')],p);p+=8;
 V.s.forEach(x=>{out.set(x.d,p);p+=x.d.length});if(A)A.s.forEach(x=>{out.set(x,p);p+=x.length});return out}
