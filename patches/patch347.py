import sys
src,dst=sys.argv[1],sys.argv[2]
s=open(src).read()
JS=r'''
/*TMM-W347*/
// iPhone: Web Audio молчит при беззвучном режиме (без наушников). Переводим сессию в «воспроизведение» + тихий <audio> для старых iOS.
function vkSilentUrl(){if(vkSilentUrl.u)return vkSilentUrl.u;const n=4000,b=new ArrayBuffer(44+n),v=new DataView(b);const w=(o,s)=>{for(let i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i))};w(0,'RIFF');v.setUint32(4,36+n,true);w(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,8000,true);v.setUint32(28,8000,true);v.setUint16(32,1,true);v.setUint16(34,8,true);w(36,'data');v.setUint32(40,n,true);for(let i=0;i<n;i++)v.setUint8(44+i,128);return vkSilentUrl.u=URL.createObjectURL(new Blob([b],{type:'audio/wav'}))}
function vkUnmute(on){try{if(navigator.audioSession)navigator.audioSession.type=on?'playback':'auto'}catch(e){}try{let a=vkUnmute.a;if(on){if(!a){a=vkUnmute.a=document.createElement('audio');a.setAttribute('playsinline','');a.setAttribute('x-webkit-airplay','deny');a.loop=true;a.preload='auto';a.src=vkSilentUrl()}const p=a.play();if(p&&p.catch)p.catch(()=>{})}else if(a){a.pause()}}catch(e){}}
{const _p=vkPlay;vkPlay=function(){const was=!!VKP;if(!was)vkUnmute(1);const r=_p.apply(this,arguments);if(was||!r)vkUnmute(0);return r}}
{const _s=vkStop;vkStop=function(){const r=_s.apply(this,arguments);if(!VKPP)vkUnmute(0);return r}}
{const _pp=vkPvPlay;vkPvPlay=function(){const was=!!VKPP;if(!was)vkUnmute(1);const r=_pp.apply(this,arguments);if(!was&&VKPP)vkUnmute(1);return r}}
{const _ps=vkPvStop;vkPvStop=function(){const r=_ps.apply(this,arguments);if(!VKP)vkUnmute(0);return r}}
'''
a="\n</script><!--QA309b-->"
assert s.count(a)==1
s=s.replace(a,JS+a)
open(dst,'w').write(s)
