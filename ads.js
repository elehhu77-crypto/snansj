/* الإعلانات المتحركة */
/* ---------- إعلانات متحركة (عدّل النصوص من هنا) ---------- */
var ADS=[
 {t:'اشحن رصيد ليبيانا والمدار فوراً',s:'أكواد جاهزة خلال ثوانٍ، بدون انتظار',b:'اشحن الآن',cat:'tel',e:'📱',g:['#5B1E8C','#8E3DC4']},
 {t:'شدات ببجي وجواهر فري فاير بأسعار مميزة',s:'جهّز حسابك للمعركة القادمة',b:'تصفّح الألعاب',cat:'game',e:'🎮',g:['#B3341F','#E8573B']},
 {t:'بطاقات قوقل بلاي وآبل',s:'للتطبيقات والألعاب والاشتراكات',b:'شاهد البطاقات',cat:'store',e:'🎁',g:['#12307F','#2F63D6']},
 {t:'ترفيه بلا حدود',s:'اشتراكات ومنصات ترفيه بكود فوري',b:'اكتشف المزيد',cat:'fun',e:'🍿',g:['#0E7C66','#17A98B']}
];
var adTimer=null,adIdx=0;
function adsHtml(){
  var h='<div class="ads" id="ads" role="region" aria-label="إعلانات"><div class="ads-track" id="adsTrack">';
  ADS.forEach(function(a,i){h+='<button type="button" class="ad" data-act="adgo" data-v="'+a.cat+'" style="background:linear-gradient(135deg,'+a.g[0]+','+a.g[1]+')"><em aria-hidden="true">'+a.e+'</em><b>'+esc(a.t)+'</b><span>'+esc(a.s)+'</span><i>'+esc(a.b)+'</i></button>'});
  h+='</div><div class="ads-dots" id="adsDots">';
  ADS.forEach(function(a,i){h+='<button type="button" data-i="'+i+'" aria-label="إعلان '+(i+1)+'" aria-current="'+(i===0)+'"></button>'});
  return h+'</div></div>';
}
function adsGo(i){
  var tr=document.getElementById('adsTrack');if(!tr)return;
  var n=ADS.length;i=(i+n)%n;adIdx=i;
  var first=tr.children[0],el=tr.children[i];
  tr.scrollTo({left:el.offsetLeft-first.offsetLeft,behavior:'smooth'});
}
function adsMark(){
  var tr=document.getElementById('adsTrack'),d=document.getElementById('adsDots');if(!tr||!d)return;
  var step=tr.children[1]?Math.abs(tr.children[1].offsetLeft-tr.children[0].offsetLeft):tr.clientWidth;
  var i=Math.max(0,Math.min(ADS.length-1,Math.round(Math.abs(tr.scrollLeft)/(step||1))));
  adIdx=i;[].forEach.call(d.children,function(b,k){b.setAttribute('aria-current',k===i)});
}
function adsStart(){
  clearInterval(adTimer);
  var tr=document.getElementById('adsTrack');if(!tr)return;
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  adTimer=setInterval(function(){if(!document.getElementById('adsTrack')){clearInterval(adTimer);return}if(document.hidden)return;adsGo(adIdx+1)},4000);
}
function adsInit(){
  var tr=document.getElementById('adsTrack');if(!tr)return;adIdx=0;
  tr.addEventListener('scroll',adsMark,{passive:true});
  tr.addEventListener('pointerdown',function(){clearInterval(adTimer)});
  tr.addEventListener('touchstart',function(){clearInterval(adTimer)},{passive:true});
  tr.addEventListener('pointerup',function(){setTimeout(adsStart,6000)});
  tr.addEventListener('touchend',function(){setTimeout(adsStart,6000)},{passive:true});
  document.getElementById('adsDots').addEventListener('click',function(e){var b=e.target.closest('button[data-i]');if(b){clearInterval(adTimer);adsGo(+b.dataset.i);setTimeout(adsStart,6000)}});
  adsStart();
}
