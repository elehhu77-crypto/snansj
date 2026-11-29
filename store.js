/* صفحة المتجر */
/* ---------- store ---------- */
function stBadge(n){return n<=0?'<span class="st out">نفدت الكمية</span>':n<10?'<span class="st low">كمية محدودة</span>':'<span class="st ok">متوفر</span>'}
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
