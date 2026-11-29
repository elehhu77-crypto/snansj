/* عناصر الواجهة المشتركة: التنبيهات وشريط الرأس */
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

function renderChrome(){
  var u=me();
  var ad=u&&u.role==='admin';$('#tabs').hidden=!u||ad;document.querySelector('.actions').hidden=!u||ad;
  var mg=u&&(u.role==='merchant'||u.role==='admin');$('#adminTab').hidden=!mg;$('#apiTab').hidden=!mg;$('#platTab').hidden=!(u&&u.role==='admin');
  if(!u)return;
  var n=cartCount(),b=$('#cartN');b.textContent=n;b.hidden=!n;
  $('#walletChip').innerHTML='<span class="num">'+fmt(S.wallet)+'</span>';
}
