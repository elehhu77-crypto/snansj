/* صفحة واجهة API التجريبية */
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
