/* السلة والدفع */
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
  closeAll();renderChrome();toast('تم الشراء. أكوادك جاهزة في صفحة طلباتي.');
  go('orders');
}
