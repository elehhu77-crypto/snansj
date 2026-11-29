/* لوحة إدارة المنصة */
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
function done0(m){DB.prods=P.slice();save();renderChrome();var y=window.scrollY;viewPlatform();window.scrollTo(0,y);toast(m)}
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
  var done=function(m){save();renderChrome();var y=window.scrollY;viewPlatform();window.scrollTo(0,y);toast(m)};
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
