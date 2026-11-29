/* مستمعو الأحداث */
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
  else if(a==='add'){var s=ui.sheet,q=Math.min(s.qty,maxQty());if(q<1)return;var ex=S.cart.filter(function(i){return i.pid===s.pid&&i.di===s.di})[0];if(ex)ex.qty+=q;else S.cart.push({pid:s.pid,di:s.di,qty:q});save();renderChrome();closeAll();toast('أُضيفت إلى السلة')}
  else if(a==='cartopen')openCart();
  else if(a==='apikey'){apiui.show=!apiui.show;var y3=window.scrollY;viewApi();window.scrollTo(0,y3)}
  else if(a==='apisend')apiSend();
  else if(a==='apidl')apiDl(t.dataset.k);
  else if(a==='cq'){var it=S.cart[+t.dataset.i],n=it.qty+ +t.dataset.d;if(n<1)S.cart.splice(+t.dataset.i,1);else if(n<=Math.min(10,S.stock[it.pid]))it.qty=n;save();renderChrome();drawCart()}
  else if(a==='checkout')checkout();
  else if(a==='gotopup'){closeAll();go('orders')}
  else if(a==='topup')topupDlg();
  else if(a==='reveal'){var k=t.dataset.k;ui.revealed[k]=!ui.revealed[k];var y=window.scrollY;viewOrders();window.scrollTo(0,y)}
  else if(a==='copy'){var c=t.dataset.c;var ok=function(){toast('تم نسخ الكود')};var fail=function(){toast('تعذّر النسخ. اضغط على الكود وانسخه يدوياً.')};
    try{navigator.clipboard.writeText(c).then(ok,fail)}catch(err){fail()}}
  else if(a==='restock'){S.stock[t.dataset.id]+=25;save();var y2=window.scrollY;viewAdmin();window.scrollTo(0,y2);toast('أُضيف 25 إلى المخزون')}
  else if(a==='reset'){var f0=seed();DB.stock=f0.stock;DB.orders=f0.orders;DB.seq=f0.seq;save();ui.revealed={};renderChrome();viewAdmin();toast('أُعيدت بيانات المخزون والطلبات التجريبية')}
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
