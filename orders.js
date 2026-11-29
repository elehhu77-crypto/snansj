/* صفحة الطلبات وشحن المحفظة */
/* ---------- orders ---------- */
function maskCode(c){return '••••-••••-••••-'+c.slice(-4)}

function topupDlg(){
  var opt=function(v,t,d,c){return '<label style="display:flex;gap:10px;align-items:flex-start;padding:10px 12px;border:1px solid var(--line);border-radius:12px;margin-top:8px"><input type="radio" name="tm" value="'+v+'"'+(c?' checked':'')+' style="margin-top:5px"><span><b>'+t+'</b><br><small class="from">'+d+'</small></span></label>'};
  ask('شحن المحفظة','المبلغ (د.ل)','<input id="askv" type="number" inputmode="decimal" min="5" step="1" placeholder="مثال: 50" '+IN+'><div style="margin-top:14px"><span class="lbl">وسيلة الدفع</span>'+opt('card','بطاقة مصرفية','فيزا أو ماستركارد',1)+opt('bank','تحويل مصرفي','من حسابك المصرفي إلى المنصة')+opt('ewallet','محفظة إلكترونية','الدفع من محفظتك الإلكترونية')+'</div><small class="from" style="display:block;margin-top:10px">نسخة تجريبية: لا يتم خصم أي مبلغ حقيقي.</small>',function(v,c){
    var n=parseFloat(v),m=(c.querySelector('input[name=tm]:checked')||{}).value||'card';
    if(isNaN(n)||n<5||n>5000){toast('أدخل مبلغاً بين 5 و5000 د.ل');return}
    n=Math.round(n*100)/100;S.wallet=Math.round((S.wallet+n)*100)/100;
    var u=me();u.tx=[{ts:Date.now(),amt:n,m:m}].concat(u.tx||[]).slice(0,20);
    save();renderChrome();viewOrders();toast('تم شحن المحفظة بمبلغ '+fmt(n));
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
