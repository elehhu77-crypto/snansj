(function(){
document.documentElement.lang='ar';document.documentElement.dir='rtl';

var CATS={tel:'اتصالات',game:'ألعاب',store:'متاجر التطبيقات',fun:'ترفيه'};
var P=[
 {id:'libyana',n:'ليبيانا',sub:'رصيد شحن',c:'tel',g:['#5B1E8C','#8E3DC4'],stock:80,d:[{l:'5 دينار',p:5},{l:'10 دنانير',p:10},{l:'20 دينار',p:20},{l:'50 دينار',p:50}]},
 {id:'almadar',n:'المدار',sub:'رصيد شحن',c:'tel',g:['#0E7C66','#17A98B'],stock:80,d:[{l:'5 دينار',p:5},{l:'10 دنانير',p:10},{l:'20 دينار',p:20},{l:'50 دينار',p:50}]},
 {id:'googleplay',n:'Google Play',sub:'بطاقة هدية',c:'store',g:['#1B6B4A','#2FA36F'],stock:40,d:[{l:'$5',p:34},{l:'$10',p:66},{l:'$25',p:162},{l:'$50',p:320}]},
 {id:'apple',n:'Apple Gift Card',sub:'App Store · iTunes',c:'store',g:['#2B2F3A','#5A6275'],stock:30,d:[{l:'$10',p:68},{l:'$25',p:166},{l:'$50',p:328},{l:'$100',p:650}]},
 {id:'pubg',n:'PUBG Mobile',sub:'شدات UC',c:'game',g:['#8A5A00','#D18B0A'],stock:60,d:[{l:'60 UC',p:7},{l:'325 UC',p:35},{l:'660 UC',p:70},{l:'1800 UC',p:178}]},
 {id:'freefire',n:'Free Fire',sub:'جواهر',c:'game',g:['#B3341F','#E8573B'],stock:60,d:[{l:'110 جوهرة',p:8},{l:'341 جوهرة',p:24},{l:'570 جوهرة',p:40},{l:'1166 جوهرة',p:80}]},
 {id:'playstation',n:'PlayStation',sub:'بطاقة رصيد PSN',c:'game',g:['#12307F','#2F63D6'],stock:25,d:[{l:'$10',p:68},{l:'$20',p:134},{l:'$50',p:330}]},
 {id:'xbox',n:'Xbox',sub:'بطاقة هدية',c:'game',g:['#14631F','#2E9E3F'],stock:6,d:[{l:'$10',p:68},{l:'$25',p:166},{l:'$50',p:328}]},
 {id:'steam',n:'Steam',sub:'محفظة Steam',c:'game',g:['#1B2A41','#3A5577'],stock:20,d:[{l:'$10',p:67},{l:'$20',p:132},{l:'$50',p:325}]},
 {id:'netflix',n:'Netflix',sub:'اشتراك',c:'fun',g:['#7A0F18','#C1272D'],stock:15,d:[{l:'شهر واحد',p:45},{l:'3 أشهر',p:130}]},
 {id:'spotify',n:'Spotify',sub:'Premium',c:'fun',g:['#136B3A','#1FA85A'],stock:0,d:[{l:'شهر واحد',p:30},{l:'3 أشهر',p:85}]},
 {id:'shahid',n:'شاهد VIP',sub:'اشتراك',c:'fun',g:['#0F6B73','#1C9AA6'],stock:12,d:[{l:'شهر واحد',p:25},{l:'3 أشهر',p:70}]}
];
function byId(id){for(var i=0;i<P.length;i++)if(P[i].id===id)return P[i];return null}
var fmt=function(n){return (Math.round(n*100)/100).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})+' د.ل'};
var esc=function(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
function genCode(){var a=new Uint8Array(16);try{crypto.getRandomValues(a)}catch(e){for(var i=0;i<16;i++)a[i]=Math.random()*256}
  return Array.prototype.map.call(a,function(x){return x%10}).join('').replace(/(\d{4})(?=\d)/g,'$1-')}
var KEY='karoti-db-v2';

function seed(){
  var stock={};P.forEach(function(p){stock[p.id]=p.stock});
  var now=Date.now(),H=36e5;
  function mk(seq,ago,contact,method,items){
    var its=items.map(function(t){stock[t[0]]=Math.max(0,stock[t[0]]-t[2]);var codes=[];for(var i=0;i<t[2];i++)codes.push(genCode());return{pid:t[0],di:t[1],qty:t[2],codes:codes}});
    var total=its.reduce(function(s,i){return s+byId(i.pid).d[i.di].p*i.qty},0);
    return{id:'K-'+seq,ts:now-ago*H,contact:contact,method:method,items:its,total:total,demo:true,uid:'demo'};
  }
  return{v:2,users:[],session:null,seq:1004,stock:stock,orders:[
    mk(1003,2,'0910000000','wallet',[['libyana',2,2]]),
    mk(1002,26,'0920000000','card',[['googleplay',1,1],['pubg',0,1]]),
    mk(1001,50,'example@email.com','bank',[['netflix',0,1]])]};
}
function load(){try{var s=JSON.parse(localStorage.getItem(KEY));if(s&&s.v===2&&s.orders&&s.stock&&s.users)return s}catch(e){}return seed()}
var DB=load();
if(DB.prods){P.length=0;DB.prods.forEach(function(p){P.push(p)})}
P.forEach(function(p){if(p.sub==='App Store و iTunes')p.sub='App Store · iTunes';if(p.sub==='PSN بطاقة رصيد')p.sub='بطاقة رصيد PSN'});
function applyAnn(){var a=document.querySelector('.annc');if(a&&DB.ann)a.textContent=DB.ann}applyAnn();
/* حساب مدير المنصة: يُنشأ تلقائياً، وكلمة مروره محفوظة كبصمة PBKDF2 فقط */
function ensureAdmin(){var A={id:'admin',name:'مدير المنصة',contact:'admin',role:'admin',salt:'7ef989e2bd11a4b99328d3d0',hash:'36649f48a6c2dc9ebb0dc598c4c1e5d753f05339aa0dc023fca623f48360b4b8',hashW:'x301173435',wallet:0,cart:[]};var u=DB.users.filter(function(x){return x.id==='admin'})[0];if(!u){DB.users=DB.users.filter(function(x){return x.contact!=='admin'});DB.users.push(A)}else if(u.salt==='d1bb0750f63c54d633615bba'){u.contact=A.contact;u.salt=A.salt;u.hash=A.hash;u.hashW=A.hashW}else return;try{localStorage.setItem(KEY,JSON.stringify(DB))}catch(e){}}
ensureAdmin();
function save(){try{localStorage.setItem(KEY,JSON.stringify(DB))}catch(e){}}
function me(){for(var i=0;i<DB.users.length;i++)if(DB.users[i].id===DB.session)return DB.users[i];return null}
/* S exposes the signed-in user's cart and wallet plus the shared stock and orders */
var S={};
Object.defineProperties(S,{
  cart:{get:function(){return me().cart},set:function(v){me().cart=v}},
  wallet:{get:function(){return me().wallet},set:function(v){me().wallet=v}},
  stock:{get:function(){return DB.stock}},
  orders:{get:function(){return DB.orders}},
  seq:{get:function(){return DB.seq},set:function(v){DB.seq=v}}
});

var ui={cat:'all',q:'',sheet:null,method:'wallet',contact:'',err:'',payErr:'',revealed:{}};
var $=function(s){return document.querySelector(s)};
var app=$('#app'),sheet=$('#sheet'),sheetCard=$('#sheetCard'),drawer=$('#drawer'),drawerCard=$('#drawerCard');
var TM={card:'بطاقة مصرفية',bank:'تحويل مصرفي',ewallet:'محفظة إلكترونية'};
var METHODS={wallet:['رصيد محفظة كروتي','يُخصم من رصيدك مباشرة'],card:['بطاقة مصرفية','فيزا أو ماستركارد'],bank:['تحويل مصرفي أو محفظة إلكترونية','تأكيد فوري في النسخة التجريبية']};
var ICO={eye:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
 copy:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>',
 x:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'};

function grad(p){return 'linear-gradient(135deg,'+p.g[0]+','+p.g[1]+')'}
function stockInCart(pid){return S.cart.reduce(function(s,i){return i.pid===pid?s+i.qty:s},0)}
function cartCount(){return S.cart.reduce(function(s,i){return s+i.qty},0)}
function cartTotal(){return S.cart.reduce(function(s,i){return s+byId(i.pid).d[i.di].p*i.qty},0)}
var tt;function toast(m){var t=$('#toast');t.innerHTML='<span>'+esc(m)+'</span>';clearTimeout(tt);tt=setTimeout(function(){t.innerHTML=''},2600)}

function chrome(){
  var u=me();
  var ad=u&&u.role==='admin';$('#tabs').hidden=!u||ad;document.querySelector('.actions').hidden=!u||ad;
  var mg=u&&(u.role==='merchant'||u.role==='admin');$('#adminTab').hidden=!mg;$('#apiTab').hidden=!mg;$('#platTab').hidden=!(u&&u.role==='admin');
  if(!u)return;
  var n=cartCount(),b=$('#cartN');b.textContent=n;b.hidden=!n;
  $('#walletChip').innerHTML='<span class="num">'+fmt(S.wallet)+'</span>';
}

/* ---------- store ---------- */
function stBadge(n){return n<=0?'<span class="st out">نفدت الكمية</span>':n<10?'<span class="st low">كمية محدودة</span>':'<span class="st ok">متوفر</span>'}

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
function viewStore(){
  app.innerHTML='<section class="wrap sec" id="grid-sec">'+adsHtml()+'<div class="sechead"><h2>تصفّح البطاقات</h2></div><label class="search"><span class="sicon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.500-3.500"/></svg></span><span class="vh">ابحث عن بطاقة</span><input id="q" type="search" placeholder="ابحث عن شركة أو بطاقة، مثل: ليبيانا" autocomplete="off" value="'+esc(ui.q)+'"></label>'+
   '<div class="chips" id="chips"></div><div class="grid" id="grid"></div></section>';
  drawChips();drawGrid();adsInit();
}
function drawChips(){
  var h='<button class="cat" type="button" data-act="cat" data-v="all" aria-pressed="'+(ui.cat==='all')+'">الكل</button>';
  Object.keys(CATS).forEach(function(k){h+='<button class="cat" type="button" data-act="cat" data-v="'+k+'" aria-pressed="'+(ui.cat===k)+'">'+CATS[k]+'</button>'});
  $('#chips').innerHTML=h;
}
function drawGrid(){
  var q=ui.q.trim().toLowerCase();
  var list=P.filter(function(p){return !p.off&&(ui.cat==='all'||p.c===ui.cat)&&(!q||(p.n+' '+p.sub).toLowerCase().indexOf(q)>-1)});
  $('#grid').innerHTML=list.length?list.map(function(p){
    var n=S.stock[p.id];
    return '<button class="p" type="button" data-act="open" data-id="'+p.id+'"'+(n<=0?' disabled':'')+'><div class="pimg" style="background:'+grad(p)+'"><span class="pmark" aria-hidden="true">'+esc(p.n.charAt(0))+'</span><strong>'+esc(p.n)+'</strong><small>'+esc(p.sub)+'</small></div>'+
     '<div class="pb"><span class="from">تبدأ من <b class="num">'+fmt(p.d[0].p)+'</b></span>'+stBadge(n)+'</div></button>';
  }).join(''):'<div class="empty">لا توجد بطاقة بهذا الاسم. جرّب كلمة أخرى أو اختر تصنيف "الكل".</div>';
}

/* ---------- product sheet ---------- */
function openSheet(id){var p=byId(id);if(!p||S.stock[id]<=0)return;ui.sheet={pid:id,di:0,qty:1};drawSheet();sheet.hidden=false;lock(true);var b=sheetCard.querySelector('[data-act=close]');if(b)b.focus()}
function maxQty(){var s=ui.sheet;return Math.max(0,Math.min(10,S.stock[s.pid]-stockInCart(s.pid)))}
function drawSheet(){
  var s=ui.sheet,p=byId(s.pid),m=maxQty();if(s.qty>m)s.qty=Math.max(1,m);
  var price=p.d[s.di].p;
  sheetCard.innerHTML='<div class="sh-top" style="background:'+grad(p)+'"><div><h2 id="sTitle">'+esc(p.n)+'</h2><p>'+esc(p.sub)+'</p></div><button class="iconbtn" type="button" data-act="close" aria-label="إغلاق">'+ICO.x+'</button></div>'+
  '<div class="sh-body"><div><span class="lbl" id="dl">اختر الفئة</span><div class="dgrid" role="radiogroup" aria-labelledby="dl">'+
  p.d.map(function(d,i){return '<button class="d" type="button" role="radio" aria-checked="'+(i===s.di)+'" data-act="dsel" data-i="'+i+'"><b>'+esc(d.l)+'</b><span class="num">'+fmt(d.p)+'</span></button>'}).join('')+'</div></div>'+
  '<div class="row"><div><span class="lbl">الكمية</span><div class="stepper"><button type="button" data-act="sq" data-d="-1" aria-label="أنقص">−</button><output class="num">'+s.qty+'</output><button type="button" data-act="sq" data-d="1" aria-label="زِد">+</button></div></div>'+
  '<div><span class="lbl">الإجمالي</span><div class="total num">'+fmt(price*s.qty)+'</div></div></div>'+
  (m<=0?'<div class="note">كل الكمية المتاحة من هذه البطاقة موجودة في سلتك.</div>':'')+
  '<button class="btn gold block" type="button" data-act="add"'+(m<=0?' disabled':'')+'>أضف إلى السلة</button></div>';
}
function closeMenu(){var m=document.getElementById('menu'),b=document.getElementById('menuBtn'),sc=document.getElementById('menuScrim');if(m)m.hidden=true;if(sc)sc.hidden=true;if(b)b.setAttribute('aria-expanded','false')}
var MICO={store:'<path d="M3 9l1.5-5h15L21 9"/><path d="M4 9v11h16V9"/><path d="M9 20v-6h6v6"/>',orders:'<path d="M6 2h12v20l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',admin:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',integration:'<path d="M8 6l-6 6 6 6M16 6l6 6-6 6"/>',platform:'<path d="M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6z"/>'};
function mico(d){return '<span class="mi"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg></span>'}
var TCOL={store:['#12307F','#2F63D6'],orders:['#0E7C66','#17A98B'],admin:['#5B1E8C','#8E3DC4'],integration:['#8A5A00','#D18B0A'],platform:['#B3341F','#E8573B'],cart:['#2B2F3A','#5A6275']};
function toggleMenu(){var m=document.getElementById('menu'),b=document.getElementById('menuBtn');if(!m.hidden){closeMenu();return}
  var u=me()||{name:'',role:'customer',wallet:0},roles={admin:'مدير المنصة',merchant:'حساب تاجر',customer:'حساب عميل'};
  var cur=document.querySelector('#tabs a[aria-current=page]'),cv=cur?cur.dataset.v:'',cn=cartCount(),h='';
  var br=document.querySelector('.top .brand'),X='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
  h+='<div class="pgtop"><div><span class="brand">'+(br?br.innerHTML:'')+'</span><button type="button" class="pgx" aria-label="إغلاق" data-act="close">✕</button></div></div><div class="pg">';
  h+='<div class="pc"><div class="pu"><div class="mav">'+esc((u.name||'ك').trim().charAt(0).toUpperCase())+'</div><div><div class="mn">'+esc(u.name)+'</div><span class="mr">'+roles[u.role]+'</span></div></div><div class="pw"><div><small>رصيد المحفظة</small><b class="num">'+fmt(u.wallet)+'</b></div><button type="button" class="mtop-up" data-act="topup"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>شحن</button></div></div>';
  h+='<div class="sh">الأقسام</div><div class="lst">';
  document.querySelectorAll('#tabs a').forEach(function(a){if(a.hidden)return;var v=a.dataset.v;h+='<a class="rw" role="menuitem" href="#'+v+'"'+(v===cv?' aria-current="page"':'')+'><span class="ri">'+X+(MICO[v]||'<circle cx="12" cy="12" r="9"/>')+'</svg></span><span class="t">'+a.textContent+'</span></a>'});
  h+='<button type="button" class="rw" role="menuitem" data-act="cartopen"><span class="ri">'+X+'<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.700 11.600a2 2 0 0 0 2 1.400h7.600a2 2 0 0 0 2-1.500L21 7H6"/></svg></span><span class="t">السلة</span>'+(cn?'<span class="mb">'+cn+'</span>':'')+'</button></div>';
  h+='<div class="lst" style="margin-top:12px"><button type="button" class="rw lo" role="menuitem" data-act="logout"><span class="ri">'+X+'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg></span><span class="t">تسجيل الخروج</span></button></div><div class="mbr">KAROTI</div></div>';
  m.innerHTML=h;m.scrollTop=0;m.hidden=false;b.setAttribute('aria-expanded','true')}
function closeAll(){sheet.hidden=true;drawer.hidden=true;lock(false);closeMenu()}
function lock(on){document.body.style.overflow=on?'hidden':''}

/* ---------- cart + checkout ---------- */
function openCart(){if(!ui.contact&&me())ui.contact=me().contact;drawCart();drawer.hidden=false;lock(true);var b=drawerCard.querySelector('[data-act=close]');if(b)b.focus()}
function drawCart(){
  var empty=!S.cart.length;
  var items=S.cart.map(function(it,i){var p=byId(it.pid),d=p.d[it.di];
    return '<div class="item"><div class="dot" style="background:'+grad(p)+'"></div><div><b>'+esc(p.n)+'</b><small>'+esc(d.l)+' · <span class="num">'+fmt(d.p)+'</span></small></div>'+
    '<div class="stepper"><button type="button" data-act="cq" data-i="'+i+'" data-d="-1" aria-label="أنقص">−</button><output class="num">'+it.qty+'</output><button type="button" data-act="cq" data-i="'+i+'" data-d="1" aria-label="زِد">+</button></div></div>'}).join('');
  var total=cartTotal();
  var pay=['wallet'].map(function(k){return '<label><input type="radio" name="pm" value="'+k+'" data-act="pm"'+(ui.method===k?' checked':'')+'><span>'+METHODS[k][0]+'<small>'+(k==='wallet'?'الرصيد الحالي: <span class="num">'+fmt(S.wallet)+'</span>':METHODS[k][1])+'</small></span></label>'}).join('');
  drawerCard.innerHTML='<div class="drawer-head"><h2 id="cTitle">سلتي</h2><button class="iconbtn" type="button" data-act="close" aria-label="إغلاق">'+ICO.x+'</button></div>'+
  (empty?'<div class="drawer-body"><div class="empty" style="grid-column:auto">سلتك فارغة. اختر بطاقة من المتجر لتبدأ.</div></div>':
  '<div class="drawer-body">'+items+
  '<div class="field"><label class="lbl" for="contact">رقم الهاتف أو البريد لاستلام الأكواد</label><input id="contact" type="text" inputmode="email" autocomplete="off" value="'+esc(ui.contact)+'" placeholder="مثال: 0910000000" aria-invalid="'+(!!ui.err)+'"'+(ui.err?' aria-describedby="cerr"':'')+'>'+(ui.err?'<span class="err" id="cerr">'+esc(ui.err)+'</span>':'')+'</div>'+
  '<div><span class="lbl">وسيلة الدفع</span><div class="pay">'+pay+'</div>'+(S.wallet<total?'<button class="btn ghost sm" type="button" data-act="gotopup" style="margin-top:10px">اشحن المحفظة</button>':'')+(ui.payErr?'<span class="err" style="display:block;margin-top:8px">'+esc(ui.payErr)+'</span>':'')+'</div>'+
  '<div class="note">'+AI.lock+'<span>نسخة تجريبية: لا يتم خصم أي مبلغ حقيقي، والأكواد المولّدة أمثلة فقط.</div></div>'+
  '<div class="drawer-foot"><div class="row"><span class="lbl" style="margin:0">الإجمالي</span><span class="total num">'+fmt(total)+'</span></div><button class="btn gold block" type="button" data-act="checkout">إتمام الشراء</button></div>');
}
function validContact(v){var t=v.replace(/[\s-]/g,'');return /^\+?\d{9,15}$/.test(t)||/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)}
function checkout(){
  if(!S.cart.length)return;
  ui.err='';ui.payErr='';ui.method='wallet';
  var c=ui.contact.trim();
  if(!validContact(c)){ui.err='أدخل رقم هاتف صحيحاً أو بريداً إلكترونياً حتى نرسل الأكواد إليه.';drawCart();var f=$('#contact');if(f)f.focus();return}
  for(var i=0;i<S.cart.length;i++){var it=S.cart[i];if(S.stock[it.pid]<it.qty){var p=byId(it.pid);ui.payErr='الكمية المتاحة من '+p.n+' أقل مما في سلتك. عدّل الكمية وحاول مرة أخرى.';drawCart();return}}
  var total=cartTotal();
  if(S.wallet<total){ui.payErr='رصيد المحفظة لا يكفي لإتمام الشراء. اشحن المحفظة أولاً.';drawCart();return}
  S.wallet=Math.round((S.wallet-total)*100)/100;
  var its=S.cart.map(function(it){S.stock[it.pid]-=it.qty;var codes=[];for(var k=0;k<it.qty;k++)codes.push(genCode());return{pid:it.pid,di:it.di,qty:it.qty,codes:codes}});
  var order={id:'K-'+(S.seq++),ts:Date.now(),contact:c,method:ui.method,items:its,total:total,uid:me().id};
  S.orders.unshift(order);S.cart=[];ui.revealed[order.id+'-0-0']=true;save();
  closeAll();chrome();toast('تم الشراء. أكوادك جاهزة في صفحة طلباتي.');
  go('orders');
}

/* ---------- orders ---------- */
function maskCode(c){return '••••-••••-••••-'+c.slice(-4)}

function topupDlg(){
  var opt=function(v,t,d,c){return '<label style="display:flex;gap:10px;align-items:flex-start;padding:10px 12px;border:1px solid var(--line);border-radius:12px;margin-top:8px"><input type="radio" name="tm" value="'+v+'"'+(c?' checked':'')+' style="margin-top:5px"><span><b>'+t+'</b><br><small class="from">'+d+'</small></span></label>'};
  ask('شحن المحفظة','المبلغ (د.ل)','<input id="askv" type="number" inputmode="decimal" min="5" step="1" placeholder="مثال: 50" '+IN+'><div style="margin-top:14px"><span class="lbl">وسيلة الدفع</span>'+opt('card','بطاقة مصرفية','فيزا أو ماستركارد',1)+opt('bank','تحويل مصرفي','من حسابك المصرفي إلى المنصة')+opt('ewallet','محفظة إلكترونية','الدفع من محفظتك الإلكترونية')+'</div><small class="from" style="display:block;margin-top:10px">نسخة تجريبية: لا يتم خصم أي مبلغ حقيقي.</small>',function(v,c){
    var n=parseFloat(v),m=(c.querySelector('input[name=tm]:checked')||{}).value||'card';
    if(isNaN(n)||n<5||n>5000){toast('أدخل مبلغاً بين 5 و5000 د.ل');return}
    n=Math.round(n*100)/100;S.wallet=Math.round((S.wallet+n)*100)/100;
    var u=me();u.tx=[{ts:Date.now(),amt:n,m:m}].concat(u.tx||[]).slice(0,20);
    save();chrome();viewOrders();toast('تم شحن المحفظة بمبلغ '+fmt(n));
  });
}
function viewOrders(){
  var u=me(),mine=S.orders.filter(function(o){return o.uid===u.id});
  var h='<section class="wrap sec"><div class="pagehead"><h2>طلباتي</h2><a class="btn ghost sm" href="#store">تسوّق المزيد</a></div>'+
  '<div class="stack"><div class="card row"><div><b>'+esc(u.name)+'</b><div class="from"><span class="num">'+esc(u.contact)+'</span> · '+(u.role==='admin'?'مدير المنصة':u.role==='merchant'?'حساب تاجر':'حساب عميل')+'</div></div><button class="btn ghost sm" type="button" data-act="logout">تسجيل الخروج</button></div>'+
  '<div class="card wallet"><div><small>رصيد محفظة كروتي (تجريبي)</small><div class="big num">'+fmt(S.wallet)+'</div></div>'+
  '<div class="row"><button class="btn gold sm" type="button" data-act="topup">+ شحن المحفظة</button></div></div>';
  if(u.tx&&u.tx.length)h+='<div class="card"><b>آخر عمليات الشحن</b>'+u.tx.slice(0,5).map(function(x){return '<div class="oline"><div>'+TM[x.m]+' <span class="from num">'+new Date(x.ts).toLocaleString('en-GB',{dateStyle:'short',timeStyle:'short'})+'</span></div><b class="num">+'+fmt(x.amt)+'</b></div>'}).join('')+'</div>';
  if(!mine.length)h+='<div class="empty" style="grid-column:auto">لا توجد طلبات بعد. أول طلب تتمّه سيظهر هنا مع أكواده.</div>';
  mine.forEach(function(o){
    h+='<article class="card"><div class="ohead"><div><b>طلب <span class="num">'+esc(o.id)+'</span></b> '+(o.demo?'<span class="tag">مثال</span>':'')+'<div class="from num">'+new Date(o.ts).toLocaleString('en-GB',{dateStyle:'short',timeStyle:'short'})+'</div></div><div class="total num">'+fmt(o.total)+'</div></div>'+
    '<div class="from">أُرسلت إلى <span class="num">'+esc(o.contact)+'</span> · '+METHODS[o.method][0]+'</div>';
    o.items.forEach(function(it,ii){var p=byId(it.pid),d=p.d[it.di];
      h+='<div class="oline"><div><b>'+esc(p.n)+'</b> · '+esc(d.l)+' × <span class="num">'+it.qty+'</span></div>';
      it.codes.forEach(function(c,ci){var k=o.id+'-'+ii+'-'+ci,shown=ui.revealed[k];
        h+='<div class="code"><code>'+(shown?c:maskCode(c))+'</code><button class="btn ghost sm" type="button" data-act="reveal" data-k="'+k+'" aria-label="'+(shown?'إخفاء الكود':'إظهار الكود')+'">'+ICO.eye+(shown?'إخفاء':'إظهار')+'</button><button class="btn ghost sm" type="button" data-act="copy" data-c="'+c+'" aria-label="نسخ الكود">'+ICO.copy+'نسخ</button></div>'});
      h+='</div>'});
    h+='</article>'});
  app.innerHTML=h+'</div></section>';
}

/* ---------- admin ---------- */
function viewAdmin(){
  var sales=0,cards=0,sold={};
  S.orders.forEach(function(o){sales+=o.total;o.items.forEach(function(i){cards+=i.qty;sold[i.pid]=(sold[i.pid]||0)+i.qty})});
  var low=P.filter(function(p){return S.stock[p.id]<10}).length;
  var h='<section class="wrap sec"><div class="pagehead"><h2>لوحة التاجر</h2><button class="btn ghost sm" type="button" data-act="reset">إعادة ضبط البيانات التجريبية</button></div>'+
  '<div class="stats"><div class="stat"><span>إجمالي المبيعات</span><b class="num">'+fmt(sales)+'</b></div><div class="stat"><span>عدد الطلبات</span><b class="num">'+S.orders.length+'</b></div><div class="stat"><span>بطاقات مباعة</span><b class="num">'+cards+'</b></div><div class="stat"><span>بطاقات مخزونها منخفض</span><b class="num">'+low+'</b></div></div>'+
  '<h3 style="margin-bottom:10px">المخزون</h3><div class="tbl"><table><thead><tr><th>البطاقة</th><th>التصنيف</th><th>الأسعار</th><th>المخزون</th><th>مبيعات</th><th></th></tr></thead><tbody>';
  P.forEach(function(p){var n=S.stock[p.id];
    h+='<tr><td><b>'+esc(p.n)+'</b> <small class="from">'+esc(p.sub)+'</small></td><td>'+CATS[p.c]+'</td><td class="num">'+p.d[0].p+' – '+p.d[p.d.length-1].p+' د.ل</td><td>'+stBadge(n).replace('<span','<span').replace('</span>',' · <span class="num">'+n+'</span></span>')+'</td><td class="num">'+(sold[p.id]||0)+'</td><td><button class="btn ghost sm" type="button" data-act="restock" data-id="'+p.id+'">+25 مخزون</button></td></tr>'});
  app.innerHTML=h+'</tbody></table></div></section>';
}

/* ---------- accounts ---------- */
function nc(v){v=String(v||'').trim();return v.indexOf('@')>-1?v.toLowerCase():v.replace(/[\s-]/g,'')}
function toHex(buf){return Array.prototype.map.call(new Uint8Array(buf),function(b){return ('0'+b.toString(16)).slice(-2)}).join('')}
function genSalt(){var a=new Uint8Array(12);try{crypto.getRandomValues(a)}catch(e){for(var i=0;i<12;i++)a[i]=Math.random()*256}return toHex(a)}
function hashPw(pw,salt){
  var weak=function(){var h=5381,s=salt+pw;for(var i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return 'x'+h};
  try{var enc=new TextEncoder();
    return crypto.subtle.importKey('raw',enc.encode(pw),'PBKDF2',false,['deriveBits'])
      .then(function(k){return crypto.subtle.deriveBits({name:'PBKDF2',salt:enc.encode(salt),iterations:100000,hash:'SHA-256'},k,256)})
      .then(toHex).catch(function(){return weak()});
  }catch(e){return Promise.resolve(weak())}
}
function go(v){navV=v;closeAll();route();window.scrollTo(0,0)}
function setErrs(f,map){
  f.querySelectorAll('[data-e]').forEach(function(s){var k=s.dataset.e,m=map[k];s.textContent=m||'';s.hidden=!m;var i=f.querySelector('[data-f="'+k+'"]');if(i)i.setAttribute('aria-invalid',m?'true':'false')});
  var first=Object.keys(map)[0];if(first){var el=f.querySelector('[data-f="'+first+'"]');if(el)el.focus()}
}
function fv(f,k){var el=f.querySelector('[data-f="'+k+'"]');return el?el.value:''}
async function doSignup(f){
  var name=fv(f,'name').trim(),contact=nc(fv(f,'contact')),pw=fv(f,'pass'),pw2=fv(f,'pass2');
  var role=(f.querySelector('input[name=role]:checked')||{}).value;role=role==='merchant'?'merchant':'customer';terms=f.querySelector('[data-f=terms]').checked,er={};
  if(name.length<3)er.name='اكتب اسمك الكامل (3 أحرف على الأقل).';
  if(!validContact(contact))er.contact='أدخل رقم هاتف صحيحاً (مثل 0910000000) أو بريداً إلكترونياً صحيحاً.';
  else if(DB.users.some(function(u){return u.contact===contact}))er.contact='هذا الرقم أو البريد مسجّل من قبل. سجّل الدخول بدلاً من إنشاء حساب جديد.';
  if(pw.length<8)er.pass='كلمة المرور 8 أحرف على الأقل.';
  if(pw2!==pw)er.pass2='كلمتا المرور غير متطابقتين.';
  if(!terms)er.terms='وافق على الشروط حتى تتمكن من إنشاء الحساب.';
  setErrs(f,er);if(Object.keys(er).length)return;
  var btn=f.querySelector('button[type=submit]');btn.disabled=true;btn.textContent='جارٍ إنشاء الحساب…';
  var salt=genSalt(),h=await hashPw(pw,salt);
  var u={id:'u'+Date.now().toString(36)+salt.slice(0,4),name:name,contact:contact,role:role,salt:salt,hash:h,wallet:0,cart:[]};
  DB.users.push(u);DB.session=u.id;save();ui.contact='';toast('أهلاً '+name+'، تم إنشاء حسابك');go('store');
}
async function doLogin(f){
  var contact=nc(fv(f,'contact')),pw=fv(f,'pass'),er={};
  if(!contact)er.contact='أدخل رقم الهاتف أو البريد الإلكتروني.';
  if(!pw)er.pass='أدخل كلمة المرور.';
  setErrs(f,er);if(Object.keys(er).length)return;
  var btn=f.querySelector('button[type=submit]');btn.disabled=true;var bh=btn.innerHTML;btn.textContent='جارٍ الدخول…';
  var u=DB.users.filter(function(x){return x.contact===contact})[0];
  var h=u?await hashPw(pw,u.salt):null;
  if(u&&pw!==pw.trim()&&!(h===u.hash||(u.hashW&&h===u.hashW)))h=await hashPw(pw.trim(),u.salt);
  btn.disabled=false;btn.innerHTML=bh;
  if(!u||!(h===u.hash||(u.hashW&&h===u.hashW))){setErrs(f,{pass:'بيانات الدخول غير صحيحة. راجع الرقم أو البريد وكلمة المرور.'});return}
  if(u.suspended){setErrs(f,{pass:'هذا الحساب موقوف. تواصل مع إدارة المنصة.'});return}
  DB.session=u.id;save();ui.contact='';toast('مرحباً بعودتك، '+u.name);go(u.role==='admin'?'platform':'store');
}
var AI={
 user:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
 mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg>',
 lock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="10" width="16" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
 shield:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.500 7-4.500 7-9V6z"/><path d="m9 12 2 2 4-4"/></svg>',
 bolt:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>',
 wallet:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="14" rx="3"/><path d="M16 13h2M3 10h18M6 6l9-3 1 3"/></svg>',
 list:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/></svg>',
 store:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9 5.500 4h13L20 9M4 9v11h16V9M4 9a3 3 0 0 0 5.300 2 3 3 0 0 0 5.400 0A3 3 0 0 0 20 9M10 20v-5h4v5"/></svg>',
 arrow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>'
};
var ICON_OF={name:'user',contact:'mail',pass:'lock',pass2:'lock'};
function pwField(id,key,label,ac){
  return '<div class="field"><label class="lbl" for="'+id+'" style="margin:0">'+label+'</label><div class="inp pw"><span class="ic" aria-hidden="true">'+AI.lock+'</span><input id="'+id+'" data-f="'+key+'" type="password" autocomplete="'+ac+'" aria-invalid="false"><button class="pwtog" type="button" data-act="pw" data-t="'+id+'" aria-label="إظهار كلمة المرور">إظهار</button></div><span class="err" data-e="'+key+'" hidden></span></div>';
}
function textField(id,key,label,ph,ac){
  return '<div class="field"><label class="lbl" for="'+id+'" style="margin:0">'+label+'</label><div class="inp"><span class="ic" aria-hidden="true">'+AI[ICON_OF[key]||'user']+'</span><input id="'+id+'" data-f="'+key+'" type="text" autocomplete="'+ac+'" placeholder="'+ph+'" aria-invalid="false"></div><span class="err" data-e="'+key+'" hidden></span></div>';
}
function pwMeter(v){
  var m=document.getElementById('pwm'),t=document.getElementById('pwt');if(!m)return;m.style.display=v?'grid':'none';
  var s=0;if(v.length>=8)s++;if(/[a-z]/i.test(v)&&/\d/.test(v))s++;if(/[A-Z]/.test(v)&&/[a-z]/.test(v)||/[^\w\s]/.test(v))s++;if(v.length>=12)s++;if(!v)s=0;
  var col=['var(--line)','var(--bad)','var(--gold)','var(--blue)','var(--good)'][s],lbl=['','ضعيفة','مقبولة','جيدة','قوية'][s];
  m.querySelectorAll('i').forEach(function(b,i){b.style.background=i<s?col:''});
  t.textContent=lbl?'قوة كلمة المرور: '+lbl:'';
}
function viewAuth(mode){
  var su=mode==='signup';
  var form=su?
   '<form id="fSignup" novalidate>'+textField('s_name','name','الاسم الكامل','مثال: أحمد محمد','name')+
   textField('s_contact','contact','رقم الهاتف أو البريد الإلكتروني','0910000000','username')+
   pwField('s_pass','pass','كلمة المرور (8 أحرف على الأقل)','new-password')+'<div class="meter" id="pwm" aria-hidden="true"><i></i><i></i><i></i><i></i></div><span class="mt" id="pwt" aria-live="polite"></span>'+
   pwField('s_pass2','pass2','تأكيد كلمة المرور','new-password')+
   '<div><span class="lbl">نوع الحساب</span><div class="roles"><label class="role"><input type="radio" name="role" value="customer" checked><span class="ri">'+AI.user+'</span><b>عميل</b><small>أشتري الكروت وأتابع أكوادي</small></label><label class="role"><input type="radio" name="role" value="merchant"><span class="ri">'+AI.store+'</span><b>تاجر</b><small>أدير المخزون والمبيعات (للتجربة)</small></label></div></div>'+
   '<div><label class="chk"><input type="checkbox" data-f="terms" aria-invalid="false"><span>أوافق على شروط الاستخدام وسياسة الخصوصية</span></label><span class="err" data-e="terms" hidden></span></div>'+
   '<button class="btn gold block lg" type="submit">إنشاء الحساب'+AI.arrow+'</button></form>':
   '<form id="fLogin" novalidate>'+textField('l_contact','contact','رقم الهاتف أو البريد الإلكتروني','0910000000','username')+
   pwField('l_pass','pass','كلمة المرور','current-password')+
   '<button class="btn gold block lg" type="submit">تسجيل الدخول'+AI.arrow+'</button></form>';
  app.innerHTML='<section class="auth"><div class="wrap auth-in">'+
   '<div class="auth-side"><div class="side-logo"><img alt="شعار كروتي" src="assets/img-2.jpg"></div><h2>كروتي، <em>كل الكروت</em><br>في حساب واحد</h2><p>اشترِ كروت الدفع المسبق، واحتفظ بأكوادك وطلباتك ومحفظتك في مكان واحد.</p><ul class="feats"><li><span class="fi">'+AI.bolt+'</span>أكوادك جاهزة فور إتمام الشراء</li><li><span class="fi">'+AI.wallet+'</span>محفظة لشحن رصيدك والدفع بسرعة</li><li><span class="fi">'+AI.list+'</span>سجل كامل لطلباتك وأكوادك</li></ul></div>'+
   '<div class="card auth-card"><div class="seg"><a href="#login"'+(su?'':' aria-current="page"')+'>تسجيل الدخول</a><a href="#signup"'+(su?' aria-current="page"':'')+'>إنشاء حساب</a></div>'+
   '<div class="auth-head"><span class="auth-badge" aria-hidden="true">'+(su?AI.user:AI.shield)+'</span><div><h1>'+(su?'إنشاء حساب جديد':'أهلاً بعودتك')+'</h1><p class="sub">'+(su?'حساب واحد لشراء الكروت ومتابعة أكوادك.':'سجّل الدخول للوصول إلى طلباتك ومحفظتك.')+'</p></div></div>'+form+
   '<p class="switch">'+(su?'لديك حساب بالفعل؟ <a href="#login">سجّل الدخول</a>':'ليس لديك حساب؟ <a href="#signup">أنشئ حساباً جديداً</a>')+'</p>'+
   '<div class="note">نسخة تجريبية: الحسابات تُحفظ في هذا المتصفح فقط، وكلمة المرور مشفّرة ولا تُخزَّن كما هي.</span></div></div></div></section>';
}


/* ---------- api (sandbox) ---------- */
var APIKEY='krt_test_sk_9f3a7c1e5b2d48a6';
var apiui={p:'libyana',di:0,show:false,busy:false,last:null,bal:2450,log:[
 {t:'09:12:04',m:'GET',path:'/v1/products',st:200,ms:142},
 {t:'09:12:31',m:'GET',path:'/v1/balance',st:200,ms:96},
 {t:'09:14:50',m:'POST',path:'/v1/orders',st:201,ms:318}]};
function jx(o){return esc(JSON.stringify(o,null,2)).replace(/&quot;([^&]+?)&quot;(?=:)/g,'<b>"$1"</b>')}
function nowT(){var d=new Date();return ('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2)+':'+('0'+d.getSeconds()).slice(-2)}
function viewApi(){
  var p=byId(apiui.p),d=p.d[apiui.di]||p.d[0];
  var key=apiui.show?APIKEY:APIKEY.slice(0,12)+'••••••••••'+APIKEY.slice(-4);
  var reqBody={product_id:p.id,denomination:d.l,quantity:1};
  var prodSample={data:P.slice(0,2).map(function(x){return {id:x.id,name:x.n,category:x.c,denominations:x.d.map(function(y){return {label:y.l,price:y.p}}),in_stock:S.stock[x.id]>0}}),currency:'LYD'};
  var ok=apiui.log.filter(function(l){return l.st<400}).length;
  var ps='';P.forEach(function(x){ps+='<option value="'+x.id+'"'+(x.id===apiui.p?' selected':'')+'>'+esc(x.n)+' · '+esc(x.sub)+'</option>'});
  var ds='';p.d.forEach(function(x,i){ds+='<option value="'+i+'"'+(i===apiui.di?' selected':'')+'>'+esc(x.l)+' — '+x.p+' د.ل</option>'});
  var h='<section class="wrap sec"><div class="pagehead"><div><h2>واجهة API</h2><span class="tag">بيانات تجريبية · Sandbox</span></div></div>'+
  '<div class="stats"><div class="stat"><span>حالة الاتصال</span><b style="color:var(--good)">متصل</b></div><div class="stat"><span>رصيد المورّد</span><b class="num">'+fmt(apiui.bal)+'</b></div><div class="stat"><span>طلبات اليوم</span><b class="num">'+apiui.log.length+'</b></div><div class="stat"><span>نسبة النجاح</span><b class="num">'+Math.round(ok/apiui.log.length*100)+'%</b></div></div>'+
  '<div class="apigrid">'+
  '<div class="apic"><h3>بيانات الاتصال</h3>'+
   '<div class="kv"><small>Base URL</small><code dir="ltr">https://api.sandbox.karoti.example/v1</code></div>'+
   '<div class="kv"><small>API Key</small><code dir="ltr">'+key+'</code></div>'+
   '<div class="row" style="gap:8px"><button class="btn ghost sm" type="button" data-act="apikey">'+(apiui.show?'إخفاء المفتاح':'إظهار المفتاح')+'</button><button class="btn ghost sm" type="button" data-act="copy" data-c="'+APIKEY+'">نسخ</button></div>'+
   '<div class="note">مفتاح تجريبي لا يعمل مع أي مورّد حقيقي. عند الربط الفعلي يُحفظ المفتاح في الخادم فقط.</div>'+
   '<h3 style="margin-top:6px">نقاط الوصول</h3><div class="tbl"><table style="min-width:0"><tbody>'+
   '<tr><td><span class="mth get">GET</span></td><td class="num">/products</td><td>قائمة البطاقات والأسعار</td></tr>'+
   '<tr><td><span class="mth get">GET</span></td><td class="num">/balance</td><td>رصيد حسابك لدى المورّد</td></tr>'+
   '<tr><td><span class="mth post">POST</span></td><td class="num">/orders</td><td>شراء كود جديد</td></tr>'+
   '<tr><td><span class="mth get">GET</span></td><td class="num">/orders/{id}</td><td>حالة طلب سابق</td></tr></tbody></table></div></div>'+
  '<div class="apic"><h3>جرّب طلب شراء</h3>'+
   '<div class="row2"><div><label class="lbl" for="apiP">البطاقة</label><select id="apiP">'+ps+'</select></div><div><label class="lbl" for="apiD">الفئة</label><select id="apiD">'+ds+'</select></div></div>'+
   '<span class="lbl" style="margin:0">الطلب · POST /v1/orders</span><pre class="json" dir="ltr">'+jx(reqBody)+'</pre>'+
   '<button class="btn gold block" type="button" data-act="apisend"'+(apiui.busy?' disabled':'')+'>'+(apiui.busy?'جارٍ الإرسال…':'إرسال الطلب')+'</button>'+
   '<span class="lbl" style="margin:0">الاستجابة</span><pre class="json" dir="ltr">'+(apiui.last?jx(apiui.last):'<span style="color:#8794BA">// اضغط إرسال لعرض الاستجابة</span>')+'</pre></div>'+
  '<div class="apic"><h3>مثال استجابة · GET /v1/products</h3><pre class="json" dir="ltr">'+jx(prodSample)+'</pre></div>'+
  '<div class="apic"><h3>ملفات للتحميل</h3><p style="margin:0;color:var(--muted)">ملفات جاهزة تشرح كيفية إرسال الطلبات إلى الـ API وتتضمن أمثلة تعمل بنسخها.</p>'+
   '<div class="dlrow"><span class="ext">.md</span><div><b>دليل الاستخدام</b><small>المصادقة والطلبات وأمثلة cURL وJavaScript وPython</small></div><button class="btn ghost sm" type="button" data-act="apidl" data-k="guide">تحميل</button></div>'+
   '<div class="dlrow"><span class="ext">.json</span><div><b>مجموعة الطلبات</b><small>تُستورد مباشرة في Postman</small></div><button class="btn ghost sm" type="button" data-act="apidl" data-k="coll">تحميل</button></div>'+
   '<div class="dlrow"><span class="ext">.csv</span><div><b>المنتجات والأسعار</b><small>جدول يفتح في Excel</small></div><button class="btn ghost sm" type="button" data-act="apidl" data-k="csv">تحميل</button></div>'+
   '<span class="lbl" style="margin:0">مثال سريع · cURL</span><pre class="json" dir="ltr">'+esc(curlEx(reqBody))+'</pre></div>'+
  '<div class="apic"><h3>سجل الطلبات</h3><div class="tbl"><table style="min-width:0"><thead><tr><th>الوقت</th><th>الطلب</th><th>الحالة</th><th>المدة</th></tr></thead><tbody>';
  apiui.log.slice().reverse().slice(0,8).forEach(function(l){h+='<tr><td class="num">'+l.t+'</td><td><span class="mth '+(l.m==='GET'?'get':'post')+'">'+l.m+'</span> <span class="num">'+l.path+'</span></td><td class="num">'+l.st+'</td><td class="num">'+l.ms+' ms</td></tr>'});
  app.innerHTML=h+'</tbody></table></div></div></div></section>';
}

var BASE='https://api.sandbox.karoti.example/v1';
function curlEx(b){return "curl -X POST "+BASE+"/orders \\\n  -H \"Authorization: Bearer "+APIKEY+"\" \\\n  -H \"Content-Type: application/json\" \\\n  -d '"+JSON.stringify(b)+"'"}
function apiFile(k){
  var BT='```',ex={product_id:'libyana',denomination:'10 دنانير',quantity:1};
  if(k==='guide'){
    return {n:'karoti-api-guide.md',c:[
     '# دليل واجهة كروتي (API) — نسخة تجريبية','',
     'هذه بيانات تجريبية (Sandbox) ولا ترتبط بأي مورّد حقيقي.','',
     '## الاتصال','',
     '- Base URL: `'+BASE+'`',
     '- المصادقة: أرسل المفتاح في الترويسة `Authorization: Bearer <API_KEY>`',
     '- المفتاح التجريبي: `'+APIKEY+'`',
     '- الصيغة: JSON بترميز UTF-8','',
     '> لا تضع المفتاح في تطبيق أو صفحة يراها الزوار. أرسل الطلبات من خادمك فقط.','',
     '## نقاط الوصول','',
     '| الطريقة | المسار | الوظيفة |','|---|---|---|',
     '| GET | /products | قائمة البطاقات والأسعار |',
     '| GET | /balance | رصيد حسابك لدى المورّد |',
     '| POST | /orders | شراء كود جديد |',
     '| GET | /orders/{id} | حالة طلب سابق |','',
     '## شراء كود (POST /orders)','',
     BT+'bash',curlEx(ex),BT,'',
     BT+'javascript',
     'const res = await fetch("'+BASE+'/orders", {',
     '  method: "POST",',
     '  headers: {',
     '    "Authorization": "Bearer " + process.env.KAROTI_API_KEY,',
     '    "Content-Type": "application/json"',
     '  },',
     '  body: JSON.stringify('+JSON.stringify(ex)+')',
     '});',
     'const order = await res.json();',
     'console.log(order.code);',BT,'',
     BT+'python',
     'import os, requests','',
     'r = requests.post(',
     '    "'+BASE+'/orders",',
     '    headers={"Authorization": "Bearer " + os.environ["KAROTI_API_KEY"]},',
     '    json='+JSON.stringify(ex)+',',
     '    timeout=15,',
     ')',
     'print(r.json()["code"])',BT,'',
     '## الاستجابة الناجحة (201)','',
     BT+'json',JSON.stringify({id:'ord_xxxxxxxx',status:'delivered',product_id:'libyana',denomination:'10 دنانير',price:10,currency:'LYD',code:'0000-0000-0000-0000',created_at:'2026-01-01T10:00:00.000Z'},null,2),BT,'',
     '## رموز الأخطاء','',
     '| الرمز | المعنى |','|---|---|',
     '| 400 | بيانات الطلب ناقصة أو غير صحيحة |',
     '| 401 | المفتاح مفقود أو غير صحيح |',
     '| 402 | رصيدك لدى المورّد غير كافٍ |',
     '| 404 | البطاقة أو الطلب غير موجود |',
     '| 429 | تجاوزت عدد الطلبات المسموح |',''].join('\n'),t:'text/markdown'};
  }
  if(k==='coll'){
    var hdr=[{key:'Authorization',value:'Bearer {{api_key}}'},{key:'Content-Type',value:'application/json'}];
    var rq=function(name,m,path,body){var r={name:name,request:{method:m,header:hdr,url:{raw:'{{base_url}}'+path,host:['{{base_url}}'],path:path.split('/').filter(Boolean)}}};if(body)r.request.body={mode:'raw',raw:JSON.stringify(body,null,2)};return r};
    return {n:'karoti-api.postman_collection.json',c:JSON.stringify({info:{name:'Karoti API (Sandbox)',schema:'https://schema.getpostman.com/json/collection/v2.1.0/collection.json'},variable:[{key:'base_url',value:BASE},{key:'api_key',value:APIKEY}],
      item:[rq('قائمة المنتجات','GET','/products'),rq('الرصيد','GET','/balance'),rq('شراء كود','POST','/orders',ex),rq('حالة طلب','GET','/orders/ord_xxxxxxxx')]},null,2),t:'application/json'};
  }
  var rows=['id,name,category,denomination,price_lyd,in_stock'];
  P.forEach(function(p){p.d.forEach(function(d){rows.push([p.id,'"'+p.n+'"',p.c,'"'+d.l+'"',d.p,S.stock[p.id]>0?'true':'false'].join(','))})});
  return {n:'karoti-products.csv',c:'\ufeff'+rows.join('\n'),t:'text/csv'};
}
async function apiDl(k){
  var f=apiFile(k),d=null;
  try{d=window.claude?await window.claude.use('downloads'):null}catch(e){d=null}
  if(d){try{await d.save({filename:f.n,data:f.c});toast('تم حفظ الملف')}catch(e){if(!e||e.code!=='declined')toast('تعذّر حفظ الملف')}return}
  try{var b=new Blob([f.c],{type:f.t+';charset=utf-8'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=f.n;document.body.appendChild(a);a.click();a.remove();toast('تم تنزيل الملف')}catch(e){toast('تعذّر تنزيل الملف')}
}
function apiSend(){
  if(apiui.busy)return;var p=byId(apiui.p),d=p.d[apiui.di]||p.d[0];apiui.busy=true;viewApi();
  var ms=120+Math.floor(Math.random()*280);
  setTimeout(function(){
    apiui.busy=false;
    if(apiui.bal<d.p){apiui.last={error:{code:'insufficient_balance',message:'رصيد المورّد غير كافٍ'}};apiui.log.push({t:nowT(),m:'POST',path:'/v1/orders',st:402,ms:ms})}
    else{apiui.bal=Math.round((apiui.bal-d.p)*100)/100;
      apiui.last={id:'ord_'+Date.now().toString(36),status:'delivered',product_id:p.id,denomination:d.l,price:d.p,currency:'LYD',code:genCode(),created_at:new Date().toISOString()};
      apiui.log.push({t:nowT(),m:'POST',path:'/v1/orders',st:201,ms:ms})}
    if(location.hash==='#integration'){var y=window.scrollY;viewApi();window.scrollTo(0,y)}
  },ms+250);
}

/* ---------- routing ---------- */
var navV=null;
function route(){
  var h=navV!==null?navV:location.hash.slice(1),u=me(),v;
  if(u&&u.suspended){DB.session=null;save();u=null}
  if(!u)v=h==='signup'?'signup':'login';
  else v=(h==='orders'||((h==='admin'||h==='integration')&&(u.role==='merchant'||u.role==='admin'))||(h==='platform'&&u.role==='admin'))?h:'store';
  if(u&&u.role==='admin')v='platform';
  if(navV!==null)navV=v;else if(h!==v){try{history.replaceState(null,'','#'+v)}catch(e){}}
  document.querySelectorAll('#tabs a').forEach(function(a){if(a.dataset.v===v)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  try{if(v==='login'||v==='signup')viewAuth(v);else ({store:viewStore,orders:viewOrders,admin:viewAdmin,integration:viewApi,platform:viewPlatform})[v]()}catch(err){app.innerHTML='<section class="wrap sec"><div class="note">تعذّر عرض هذه الصفحة: '+esc(String(err&&err.message||err))+'</div></section>'}
  chrome();
}
window.addEventListener('hashchange',function(){navV=null;closeAll();route();window.scrollTo(0,0)});


/* ---------- platform admin ---------- */
var ROLES={customer:'عميل',merchant:'تاجر',admin:'مدير المنصة'},askCb=null;
function PB(op,id,l){return '<button class="btn ghost sm" type="button" data-act="pa" data-op="'+op+'" data-id="'+esc(id)+'">'+l+'</button>'}
function ask(title,label,inp,cb){askCb=cb;sheetCard.innerHTML='<div class="sh-body"><h3 id="sTitle">'+title+'</h3>'+(label?'<label class="lbl" for="askv">'+label+'</label>':'')+inp+'<div class="row" style="gap:8px;margin-top:14px"><button class="btn gold" type="button" data-act="askok">تأكيد</button><button class="btn ghost" type="button" data-act="close">إلغاء</button></div></div>';sheet.hidden=false;lock(true);var e=document.getElementById('askv');if(e)e.focus()}
var IN='style="width:100%;padding:10px 12px;border:1px solid var(--line);border-radius:10px;background:var(--surface);color:var(--fg)"';
function viewPlatform(){
  var sales=0,wal=0;S.orders.forEach(function(o){sales+=o.total});DB.users.forEach(function(x){wal+=x.wallet});
  var h='<section class="wrap sec"><div class="pagehead"><h2>إدارة المنصة</h2><div class="row" style="gap:8px"><button class="btn ghost sm" type="button" data-act="reset">إعادة ضبط المخزون والطلبات</button><button class="btn ghost sm" type="button" data-act="logout">تسجيل الخروج</button></div></div><div class="stats">'+
  [['المستخدمون',DB.users.length],['إجمالي المبيعات',fmt(sales)],['عدد الطلبات',S.orders.length],['أرصدة المحافظ',fmt(wal)]].map(function(x){return '<div class="stat"><span>'+x[0]+'</span><b class="num">'+x[1]+'</b></div>'}).join('')+'</div>'+
  '<div class="row" style="gap:8px;flex-wrap:wrap;margin-bottom:18px">'+PB('addu','','+ إضافة مستخدم')+PB('addp','','+ إضافة بطاقة')+'</div><h3 style="margin-bottom:10px">المستخدمون</h3><div class="tbl"><table><thead><tr><th>الاسم</th><th>الحساب</th><th>الدور</th><th>المحفظة</th><th>إجراءات</th></tr></thead><tbody>';
  DB.users.forEach(function(x){var ad=x.role==='admin';
    h+='<tr><td><b>'+esc(x.name)+'</b>'+(x.suspended?' <span class="st out">موقوف</span>':'')+'</td><td class="num">'+esc(x.contact)+'</td><td>'+ROLES[x.role]+'</td><td class="num">'+fmt(x.wallet)+'</td><td><div class="row" style="gap:6px;flex-wrap:wrap">'+PB('pw',x.id,'كلمة المرور')+(ad?'':PB('role',x.id,'الدور')+PB('wal',x.id,'الرصيد')+PB('sus',x.id,x.suspended?'تفعيل':'إيقاف')+PB('del',x.id,'حذف'))+'</div></td></tr>'});
  h+='</tbody></table></div><h3 style="margin:22px 0 10px">البطاقات والمخزون</h3><div class="tbl"><table><thead><tr><th>البطاقة</th><th>التصنيف</th><th>الأسعار</th><th>المخزون</th><th></th></tr></thead><tbody>';
  P.forEach(function(p){h+='<tr><td><b>'+esc(p.n)+'</b> <small class="from">'+esc(p.sub)+'</small>'+(p.off?' <span class="st out">مخفية</span>':'')+'</td><td>'+(CATS[p.c]||'')+'</td><td class="num">'+p.d.map(function(d){return d.p}).join(' / ')+'</td><td class="num">'+S.stock[p.id]+'</td><td><div class="row" style="gap:6px;flex-wrap:wrap">'+PB('pedit',p.id,'تعديل')+PB('ptog',p.id,p.off?'إظهار':'إخفاء')+'</div></td></tr>'});
  h+='</tbody></table></div><h3 style="margin:22px 0 10px">كل الطلبات</h3><div class="tbl"><table><thead><tr><th>الطلب</th><th>الإرسال إلى</th><th>الإجمالي</th><th></th></tr></thead><tbody>';
  if(!S.orders.length)h+='<tr><td colspan="4">لا توجد طلبات.</td></tr>';
  S.orders.forEach(function(o){h+='<tr><td class="num">'+esc(o.id)+'</td><td class="num">'+esc(o.contact)+'</td><td class="num">'+fmt(o.total)+'</td><td>'+PB('ord',o.id,'حذف')+'</td></tr>'});
  app.innerHTML=h+'</tbody></table></div></section>';
}

function fld(id,l,v,tag){return '<div style="margin-top:10px"><label class="lbl" for="'+id+'">'+l+'</label>'+(tag==='ta'?'<textarea id="'+id+'" rows="4" '+IN+'>'+esc(v)+'</textarea>':'<input id="'+id+'" '+IN+' value="'+esc(v)+'">')+'</div>'}
function catSel(v){return '<div style="margin-top:10px"><label class="lbl" for="pc">التصنيف</label><select id="pc" '+IN+'>'+Object.keys(CATS).map(function(k){return '<option value="'+k+'"'+(k===v?' selected':'')+'>'+CATS[k]+'</option>'}).join('')+'</select></div>'}
function prodForm(p){
  ask(p?'تعديل البطاقة':'إضافة بطاقة','',fld('pn','الاسم',p?p.n:'')+fld('ps','الوصف (مثل: رصيد شحن)',p?p.sub:'')+catSel(p?p.c:'game')+fld('pd','الفئات والأسعار (سطر لكل فئة، بصيغة: الفئة=السعر)',p?p.d.map(function(d){return d.l+'='+d.p}).join('\n'):'10 دنانير=10\n20 دينار=20','ta')+fld('pk','المخزون',p?S.stock[p.id]:'50'),function(v,c){
    var g=function(i){return c.querySelector('#'+i).value.trim()},ds=[];
    g('pd')&&c.querySelector('#pd').value.split('\n').forEach(function(line){var m=line.split('='),pr=parseFloat(m[1]);if(m[0].trim()&&pr>0)ds.push({l:m[0].trim(),p:pr})});
    var n=parseInt(g('pk'),10);if(isNaN(n)||n<0)n=0;
    if(!g('pn')||!ds.length){toast('أدخل الاسم وفئة سعرية واحدة على الأقل بصيغة: الفئة=السعر');return}
    if(p){p.n=g('pn');p.sub=g('ps');p.c=g('pc');p.d=ds;S.stock[p.id]=n;done0('تم حفظ البطاقة')}
    else{var id='p'+Date.now().toString(36),pal=[['#5B1E8C','#8E3DC4'],['#0E7C66','#17A98B'],['#12307F','#2F63D6'],['#B3341F','#E8573B']][P.length%4];P.push({id:id,n:g('pn'),sub:g('ps'),c:g('pc'),g:pal,stock:n,d:ds});S.stock[id]=n;done0('تمت إضافة البطاقة')}
  });
}
function done0(m){DB.prods=P.slice();save();chrome();var y=window.scrollY;viewPlatform();window.scrollTo(0,y);toast(m)}
function userForm(){
  ask('إضافة مستخدم','',fld('un','الاسم الكامل','')+fld('uc','رقم الهاتف أو البريد','')+fld('up','كلمة المرور (8 أحرف على الأقل)','')+'<div style="margin-top:10px"><label class="lbl" for="ur">الدور</label><select id="ur" '+IN+'><option value="customer">عميل</option><option value="merchant">تاجر</option></select></div>',async function(v,c){
    var g=function(i){return c.querySelector('#'+i).value.trim()},name=g('un'),ct=nc(g('uc')),pw=c.querySelector('#up').value;
    if(name.length<3||!validContact(ct)||pw.length<8){toast('تحقق من الاسم ورقم الهاتف/البريد وكلمة المرور (8 أحرف)');return}
    if(DB.users.some(function(x){return x.contact===ct})){toast('هذا الحساب موجود مسبقاً');return}
    var salt=genSalt(),h=await hashPw(pw,salt);
    DB.users.push({id:'u'+Date.now().toString(36)+salt.slice(0,4),name:name,contact:ct,role:g('ur')==='merchant'?'merchant':'customer',salt:salt,hash:h,wallet:0,cart:[]});done0('تمت إضافة المستخدم');
  });
}
function padm(t){
  var me0=me();if(!me0||me0.role!=='admin')return;
  var op=t.dataset.op,id=t.dataset.id,u=DB.users.filter(function(x){return x.id===id})[0];
  var done=function(m){save();chrome();var y=window.scrollY;viewPlatform();window.scrollTo(0,y);toast(m)};
  if(op==='addu')userForm();
  else if(op==='addp')prodForm();
  else if(op==='pedit'&&byId(id))prodForm(byId(id));
  else if(op==='ptog'&&byId(id)){byId(id).off=!byId(id).off;done0(byId(id).off?'أُخفيت البطاقة من المتجر':'ظهرت البطاقة في المتجر')}
  else if(op==='pw'&&u)ask('تغيير كلمة المرور','كلمة مرور جديدة لـ '+esc(u.name),'<input id="askv" type="password" autocomplete="new-password" '+IN+'>',async function(v){if(v.length<8){toast('كلمة المرور 8 أحرف على الأقل');return}u.salt=genSalt();u.hash=await hashPw(v,u.salt);done('تم تغيير كلمة المرور')});
  else if(op==='role'&&u&&u.role!=='admin')ask('تغيير الدور','دور '+esc(u.name),'<select id="askv" '+IN+'><option value="customer"'+(u.role==='customer'?' selected':'')+'>عميل</option><option value="merchant"'+(u.role==='merchant'?' selected':'')+'>تاجر</option></select>',function(v){u.role=v==='merchant'?'merchant':'customer';done('تم تحديث الدور')});
  else if(op==='wal'&&u&&u.role!=='admin')ask('تعديل الرصيد','المبلغ (موجب للإضافة، سالب للخصم)','<input id="askv" type="number" step="0.01" '+IN+'>',function(v){var n=parseFloat(v);if(isNaN(n))return;u.wallet=Math.max(0,Math.round((u.wallet+n)*100)/100);done('تم تعديل الرصيد')});
  else if(op==='sus'&&u&&u.role!=='admin'){u.suspended=!u.suspended;done(u.suspended?'تم إيقاف الحساب':'تم تفعيل الحساب')}
  else if(op==='del'&&u&&u.role!=='admin')ask('حذف الحساب','','<p>سيُحذف حساب '+esc(u.name)+' نهائياً.</p>',function(){DB.users=DB.users.filter(function(x){return x.id!==id});done('تم حذف الحساب')});
  else if(op==='stock'&&byId(id))ask('تعديل المخزون','الكمية المتاحة من '+esc(byId(id).n),'<input id="askv" type="number" min="0" step="1" value="'+S.stock[id]+'" '+IN+'>',function(v){var n=parseInt(v,10);if(isNaN(n)||n<0)return;S.stock[id]=n;done('تم تحديث المخزون')});
  else if(op==='ord')ask('حذف الطلب','','<p>سيُحذف الطلب '+esc(id)+' من السجل.</p>',function(){DB.orders=DB.orders.filter(function(o){return o.id!==id});done('تم حذف الطلب')});
}

/* ---------- events ---------- */
document.addEventListener('click',function(e){
  if(e.target.closest('#menu'))setTimeout(closeMenu,0);else if(!e.target.closest('#menuBtn'))closeMenu();
  var gt=e.target.closest('[data-go]');
  if(gt){e.preventDefault();var te=document.getElementById(gt.dataset.go==='grid'?'grid-sec':gt.dataset.go);if(te)te.scrollIntoView({behavior:'smooth',block:'start'});return}
  var tab=e.target.closest('#tabs a[data-v]');
  if(tab){e.preventDefault();navV=tab.dataset.v;closeAll();route();window.scrollTo(0,0);return}
  var an=e.target.closest('a[href^="#"]');
  if(an&&/^#(store|orders|admin|integration|platform|login|signup)$/.test(an.getAttribute('href'))){e.preventDefault();go(an.getAttribute('href').slice(1));return}
  var t=e.target.closest('[data-act]');if(!t)return;var a=t.dataset.act;
  if(a==='open')openSheet(t.dataset.id);
  else if(a==='close')closeAll();
  else if(a==='adgo'){ui.cat=t.dataset.v;ui.q='';var qi=document.getElementById('q');if(qi)qi.value='';drawChips();drawGrid();var ge=document.getElementById('grid');if(ge)ge.scrollIntoView({behavior:'smooth',block:'start'})}
  else if(a==='cat'){ui.cat=t.dataset.v;drawChips();drawGrid()}
  else if(a==='dsel'){ui.sheet.di=+t.dataset.i;drawSheet();var b=sheetCard.querySelector('[aria-checked=true]');if(b)b.focus()}
  else if(a==='sq'){var s=ui.sheet,n=s.qty+ +t.dataset.d;s.qty=Math.max(1,Math.min(maxQty()||1,n));drawSheet()}
  else if(a==='add'){var s=ui.sheet,q=Math.min(s.qty,maxQty());if(q<1)return;var ex=S.cart.filter(function(i){return i.pid===s.pid&&i.di===s.di})[0];if(ex)ex.qty+=q;else S.cart.push({pid:s.pid,di:s.di,qty:q});save();chrome();closeAll();toast('أُضيفت إلى السلة')}
  else if(a==='cartopen')openCart();
  else if(a==='apikey'){apiui.show=!apiui.show;var y3=window.scrollY;viewApi();window.scrollTo(0,y3)}
  else if(a==='apisend')apiSend();
  else if(a==='apidl')apiDl(t.dataset.k);
  else if(a==='cq'){var it=S.cart[+t.dataset.i],n=it.qty+ +t.dataset.d;if(n<1)S.cart.splice(+t.dataset.i,1);else if(n<=Math.min(10,S.stock[it.pid]))it.qty=n;save();chrome();drawCart()}
  else if(a==='checkout')checkout();
  else if(a==='gotopup'){closeAll();go('orders')}
  else if(a==='topup')topupDlg();
  else if(a==='reveal'){var k=t.dataset.k;ui.revealed[k]=!ui.revealed[k];var y=window.scrollY;viewOrders();window.scrollTo(0,y)}
  else if(a==='copy'){var c=t.dataset.c;var ok=function(){toast('تم نسخ الكود')};var fail=function(){toast('تعذّر النسخ. اضغط على الكود وانسخه يدوياً.')};
    try{navigator.clipboard.writeText(c).then(ok,fail)}catch(err){fail()}}
  else if(a==='restock'){S.stock[t.dataset.id]+=25;save();var y2=window.scrollY;viewAdmin();window.scrollTo(0,y2);toast('أُضيف 25 إلى المخزون')}
  else if(a==='reset'){var f0=seed();DB.stock=f0.stock;DB.orders=f0.orders;DB.seq=f0.seq;save();ui.revealed={};chrome();viewAdmin();toast('أُعيدت بيانات المخزون والطلبات التجريبية')}
  else if(a==='pw'){var inp=document.getElementById(t.dataset.t);var show=inp.type==='password';inp.type=show?'text':'password';t.textContent=show?'إخفاء':'إظهار';t.setAttribute('aria-label',show?'إخفاء كلمة المرور':'إظهار كلمة المرور')}
  else if(a==='menu')toggleMenu();
  else if(a==='pa')padm(t);
  else if(a==='askok'){var el=document.getElementById('askv'),cb=askCb;closeAll();if(cb)cb(el?el.value:'',sheetCard)}
  else if(a==='logout'){ask('تسجيل الخروج','','<p style="margin:6px 0 0;color:var(--muted)">هل أنت متأكد أنك تريد تسجيل الخروج من حسابك؟</p>',function(){DB.session=null;save();ui.contact='';ui.revealed={};closeAll();go('login');toast('تم تسجيل الخروج')});var ob=sheetCard.querySelector('[data-act=askok]');if(ob){ob.textContent='نعم، تسجيل الخروج';ob.style.background='var(--bad)';ob.style.color='#fff';ob.style.borderColor='var(--bad)'}}
});
document.addEventListener('input',function(e){
  if(e.target.id==='q'){ui.q=e.target.value;drawGrid()}
  else if(e.target.id==='contact'){ui.contact=e.target.value}
  else if(e.target.id==='s_pass')pwMeter(e.target.value);
  else if(e.target.id==='apiP'){apiui.p=e.target.value;apiui.di=0;apiui.last=null;var y4=window.scrollY;viewApi();window.scrollTo(0,y4);var el=document.getElementById('apiP');if(el)el.focus()}
  else if(e.target.id==='apiD'){apiui.di=+e.target.value;apiui.last=null;var y5=window.scrollY;viewApi();window.scrollTo(0,y5);var el2=document.getElementById('apiD');if(el2)el2.focus()}
  else if(e.target.name==='pm'){ui.method=e.target.value;ui.payErr=''}
});
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeAll()});
document.addEventListener('submit',function(e){var f=e.target;if(f.id!=='fSignup'&&f.id!=='fLogin')return;e.preventDefault();if(f.id==='fSignup')doSignup(f);else doLogin(f)});

/* منع التقريب بالقرص والنقر المزدوج */
['gesturestart','gesturechange','gestureend'].forEach(function(n){document.addEventListener(n,function(e){e.preventDefault()})});
document.addEventListener('touchmove',function(e){if(e.touches&&e.touches.length>1)e.preventDefault()},{passive:false});

route();
})();