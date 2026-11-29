/* نافذة تفاصيل المنتج */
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
