/* لوحة التاجر */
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
