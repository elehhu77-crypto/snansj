/* التنقل بين الصفحات */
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
  renderChrome();
}
window.addEventListener('hashchange',function(){navV=null;closeAll();route();window.scrollTo(0,0)});
